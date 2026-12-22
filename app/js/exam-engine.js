/* ==========================================================================
   DAST 67109 — Timed 3-Hour Exam Simulator & Rubric Self-Grader
   ========================================================================== */

(function (global) {
  'use strict';

  let activeExamId = null;
  let timerInterval = null;
  let timerRunning = false;

  function stopTimer() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    timerRunning = false;
  }

  function getAttempt(examId) {
    const st = StudyState.get();
    if (!st.examAttempts[examId]) {
      st.examAttempts[examId] = {
        selectedA: [],
        selectedB: [],
        notes: {},
        rubrics: {},
        revealedSol: {},
        revealedHints: {},
        elapsedSec: 0,
        finished: false,
        score: null
      };
      StudyState.save();
    }
    return st.examAttempts[examId];
  }

  function formatTime(secLeft) {
    const s = Math.max(0, secLeft);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    return [h, m, r].map(x => String(x).padStart(2, '0')).join(':');
  }

  function computeExamScore(exam, att) {
    let total = 0;
    const sumPart = (qs, selIds) => {
      const targetIds = selIds.length ? selIds : qs.map(q => q.id);
      let s = 0;
      qs.forEach(q => {
        if (!targetIds.includes(q.id)) return;
        const rmap = att.rubrics[q.id] || {};
        q.rubric.forEach((item, idx) => { if (rmap[idx]) s += item.pts; });
      });
      return s;
    };
    total += sumPart(exam.partA, att.selectedA);
    total += sumPart(exam.partB, att.selectedB);
    return total;
  }

  function renderExamsList(container) {
    stopTimer();
    activeExamId = null;
    const exams = window.DAST_EXAMS || [];
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1>📝 סימולטור מבחנים מלא — 67109</h1>
          <p>3 מבחני אמת מתשפ״ה + 2 מבחני דמה מקוריים. כל מבחן מדמה את תנאי האמת: 3 שעות, דף נוסחאות רשמי, בחירת 4/5 בחלק א׳ ו-2/3 בחלק ב׳ ומחוון ניקוד מלא.</p>
        </div>
      </div>
      <div class="callout tip">
        <div class="callout-title">🎯 איך להפיק מקסימום מהסימולטור בדרך ל-90+?</div>
        פתרו על דף ועט (כמו במבחן האמיתי!) עם הטיימר פועל ורק דף הנוסחאות פתוח. בסיום 3 השעות, פתחו את הפתרונות והמחוונים, נקדו את עצמכם בקשיחות כמו מתרגלי הקורס, וסמנו כל שאלה שבה ירדו נקודות להוספה לתור נקודות החולשה!
      </div>
      <div class="grid-2">
        ${exams.map(ex => {
          const att = StudyState.get().examAttempts[ex.id];
          const score = att ? computeExamScore(ex, att) : null;
          const badge = ex.type === 'past'
            ? '<span class="badge accent">מבחן עבר אמיתי תשפ״ה</span>'
            : '<span class="badge purple">מבחן דמה מקורי חדש</span>';
          const status = att && att.finished
            ? `<span class="badge green">הושלם • ציון עצמי: ${score}/100</span>`
            : (att && att.elapsedSec > 0 ? `<span class="badge amber">בתהליך (${Math.floor(att.elapsedSec / 60)} דק׳)</span>` : '<span class="badge">טרם התחיל</span>');
          return `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap">
                ${badge} ${status}
              </div>
              <h3 style="margin:6px 0">${ex.title}</h3>
              <p class="muted small" style="margin-bottom:14px">${ex.meta}</p>
              <button class="btn primary" onclick="ExamEngine.openExam('${ex.id}')">🚀 פתח סימולציית מבחן</button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderExamQuestion(exam, q, partKey, att) {
    const selArr = partKey === 'A' ? att.selectedA : att.selectedB;
    const isSelected = selArr.includes(q.id);
    const note = att.notes[q.id] || '';
    const revHints = att.revealedHints[q.id] || 0;
    const solOpen = !!att.revealedSol[q.id];
    const rmap = att.rubrics[q.id] || {};
    const qEarned = q.rubric.reduce((s, item, idx) => s + (rmap[idx] ? item.pts : 0), 0);

    return `
      <div class="exam-q-card ${isSelected ? 'selected-for-grading' : ''}" id="eq-${q.id}">
        <div class="exam-q-top">
          <div>
            <strong>${q.num}</strong>
            <span class="badge accent" style="margin-right:8px">${q.points} נק׳</span>
            <span class="badge" style="margin-right:4px">${q.topic}</span>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            <label class="pill-btn" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer">
              <input type="checkbox" ${isSelected ? 'checked' : ''} onchange="ExamEngine.toggleSelect('${exam.id}','${partKey}','${q.id}')" />
              סמן להגשה (טבלת עמוד 1)
            </label>
            <button class="btn sm secondary" onclick="ExamEngine.flagWeakSpot('${exam.id}','${q.id}','${q.num}: ${q.topic.replace(/'/g, '')}')">🎯 הוסף לנקודות חולשה</button>
          </div>
        </div>

        <div class="exam-q-prompt">${q.promptHtml}</div>

        <label class="small muted" style="display:block;margin-top:12px">📝 אזור טיוטה / ראשי פרקים / פסאודו-קוד (נשמר אוטומטית):</label>
        <textarea class="scratchpad" placeholder="כתבו כאן את הפתרון, ראשי הפרקים או סיכום התשובה שכתבתם על הדף..." oninput="ExamEngine.saveNote('${exam.id}','${q.id}', this.value)">${note.replace(/</g, '&lt;')}</textarea>

        <div class="hint-row">
          ${q.hints.map((_, i) => `
            <button class="btn sm secondary" onclick="ExamEngine.revealHint('${exam.id}','${q.id}',${i + 1})">
              ${revHints > i ? '💡 רמז ' + (i + 1) + ' (פתוח)' : '💡 פתח רמז ' + (i + 1)}
            </button>
          `).join('')}
          <button class="btn sm ${solOpen ? 'success' : 'primary'}" onclick="ExamEngine.toggleSolution('${exam.id}','${q.id}')">
            ${solOpen ? '🙈 הסתר פתרון ומחוון' : '✅ הצג פתרון מלא + מחוון ניקוד'}
          </button>
        </div>

        ${Array.from({ length: revHints }, (_, i) => `
          <div class="hint-box"><strong>רמז ${i + 1}:</strong> ${q.hints[i]}</div>
        `).join('')}

        ${solOpen ? `
          <div class="solution-box">
            <h4 style="margin-top:0;color:var(--green)">✅ פתרון מלא (רמת 100)</h4>
            <div>${q.solutionHtml}</div>
            <hr class="divider" />
            <div style="display:flex;justify-content:space-between;align-items:center">
              <h4 style="margin:0">📋 מחוון ניקוד עצמי (Rubric)</h4>
              <span class="badge teal">ניקוד לשאלה: ${qEarned} / ${q.points}</span>
            </div>
            <ul class="rubric-list">
              ${q.rubric.map((item, idx) => `
                <li class="rubric-item" onclick="ExamEngine.toggleRubric('${exam.id}','${q.id}',${idx})">
                  <input type="checkbox" ${rmap[idx] ? 'checked' : ''} onclick="event.stopPropagation(); ExamEngine.toggleRubric('${exam.id}','${q.id}',${idx})" />
                  <span>${item.text}</span>
                  <span class="rubric-pts">+${item.pts} נק׳</span>
                </li>
              `).join('')}
            </ul>
          </div>
        ` : ''}
      </div>
    `;
  }

  function openExam(examId, keepScroll = false) {
    const prevY = keepScroll ? window.scrollY : 0;
    const wasRunning = timerRunning && activeExamId === examId;
    if (!wasRunning) stopTimer();
    activeExamId = examId;
    const exam = (window.DAST_EXAMS || []).find(e => e.id === examId);
    if (!exam) return;
    const att = getAttempt(examId);
    const mc = document.getElementById('main-content');
    const secLeft = Math.max(0, exam.durationSec - (att.elapsedSec || 0));
    const score = computeExamScore(exam, att);
    const validPick = att.selectedA.length === exam.pickA && att.selectedB.length === exam.pickB;

    mc.innerHTML = MathRender.render(`
      <div class="page-header">
        <div>
          <button class="btn sm secondary" style="margin-bottom:8px" onclick="App.navigate('exams')">→ חזרה לרשימת המבחנים</button>
          <h1>${exam.title}</h1>
          <p>${exam.meta}</p>
        </div>
      </div>

      <div class="exam-sticky-bar no-print">
        <div style="display:flex;align-items:center;gap:12px">
          <span id="exam-timer-display" class="exam-timer ${secLeft < 900 ? 'urgent' : ''}">${formatTime(secLeft)}</span>
          <button id="exam-timer-btn" class="btn sm primary" onclick="ExamEngine.toggleTimer('${exam.id}')">${wasRunning ? '⏸️ השהה שעון' : '▶️ התחל שעון (3 שעות)'}</button>
          <button class="btn sm secondary" onclick="ExamEngine.resetTimer('${exam.id}')">↺ אפס שעון</button>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="badge ${att.selectedA.length === exam.pickA ? 'green' : 'amber'}">חלק א׳: ${att.selectedA.length}/${exam.pickA}</span>
          <span class="badge ${att.selectedB.length === exam.pickB ? 'green' : 'amber'}">חלק ב׳: ${att.selectedB.length}/${exam.pickB}</span>
          <span class="badge teal">ציון מחוון: ${score}/100</span>
          <button class="pill-btn accent-soft" onclick="App.openModal('formula-modal')">📐 דף נוסחאות</button>
          <button class="btn sm success" onclick="ExamEngine.finishExam('${exam.id}')">🏁 סיים ורשום ציון</button>
        </div>
      </div>

      ${!validPick ? `<div class="callout warning small"><strong>תזכורת הוראות 67109:</strong> סמנו בדיוק <strong>${exam.pickA} שאלות בחלק א׳</strong> ו-<strong>${exam.pickB} שאלות בחלק ב׳</strong> באמצעות "סמן להגשה" כדי שהציון הסופי יחושב מתוך 100 בדיוק כמו במבחן!</div>` : ''}

      <h2 style="color:var(--accent);margin-top:24px">חלק א׳ — שאלות קצרות (ענו על ${exam.pickA} מתוך ${exam.partA.length}, 10 נק׳ לכל שאלה)</h2>
      ${exam.partA.map(q => renderExamQuestion(exam, q, 'A', att)).join('')}

      <h2 style="color:var(--purple);margin-top:28px">חלק ב׳ — שאלות ארוכות (ענו על ${exam.pickB} מתוך ${exam.partB.length}, 30 נק׳ לכל שאלה)</h2>
      ${exam.partB.map(q => renderExamQuestion(exam, q, 'B', att)).join('')}
    `);
    if (keepScroll && window.scrollTo) window.scrollTo({ top: prevY, behavior: 'instant' });
  }

  function toggleTimer(examId) {
    const exam = (window.DAST_EXAMS || []).find(e => e.id === examId);
    const att = getAttempt(examId);
    const btn = document.getElementById('exam-timer-btn');
    if (timerRunning) {
      stopTimer();
      if (btn) btn.textContent = '▶️ המשך שעון';
      StudyState.save();
      return;
    }
    timerRunning = true;
    if (btn) btn.textContent = '⏸️ השהה שעון';
    timerInterval = setInterval(() => {
      att.elapsedSec = (att.elapsedSec || 0) + 1;
      const left = Math.max(0, exam.durationSec - att.elapsedSec);
      const disp = document.getElementById('exam-timer-display');
      if (disp) {
        disp.textContent = formatTime(left);
        if (left < 900) disp.classList.add('urgent');
      }
      if (att.elapsedSec % 10 === 0) StudyState.save();
      if (left === 0) {
        stopTimer();
        App.toast('⏰ הזמן הסתיים (3 שעות)! עברו לבדיקה במחוון.');
      }
    }, 1000);
  }

  global.ExamEngine = {
    renderExamsList,
    openExam,
    stopTimer,
    toggleTimer,
    resetTimer: examId => {
      stopTimer();
      const att = getAttempt(examId);
      att.elapsedSec = 0;
      StudyState.save();
      openExam(examId);
    },
    toggleSelect: (examId, partKey, qId) => {
      const exam = (window.DAST_EXAMS || []).find(e => e.id === examId);
      const att = getAttempt(examId);
      const arr = partKey === 'A' ? att.selectedA : att.selectedB;
      const limit = partKey === 'A' ? exam.pickA : exam.pickB;
      const idx = arr.indexOf(qId);
      if (idx >= 0) arr.splice(idx, 1);
      else {
        if (arr.length >= limit) {
          App.toast(`ניתן לבחור לכל היותר ${limit} שאלות בחלק ${partKey === 'A' ? 'א׳' : 'ב׳'} (בטל סימון שאלה אחרת קודם).`);
          openExam(examId);
          return;
        }
        arr.push(qId);
      }
      StudyState.save();
      openExam(examId, true);
    },
    saveNote: (examId, qId, val) => {
      const att = getAttempt(examId);
      att.notes[qId] = val;
      StudyState.save();
    },
    revealHint: (examId, qId, level) => {
      const att = getAttempt(examId);
      att.revealedHints[qId] = Math.max(att.revealedHints[qId] || 0, level);
      StudyState.save();
      openExam(examId, true);
    },
    toggleSolution: (examId, qId) => {
      const att = getAttempt(examId);
      att.revealedSol[qId] = !att.revealedSol[qId];
      StudyState.save();
      openExam(examId, true);
    },
    toggleRubric: (examId, qId, itemIdx) => {
      const att = getAttempt(examId);
      if (!att.rubrics[qId]) att.rubrics[qId] = {};
      att.rubrics[qId][itemIdx] = !att.rubrics[qId][itemIdx];
      StudyState.save();
      openExam(examId, true);
    },
    finishExam: examId => {
      stopTimer();
      const exam = (window.DAST_EXAMS || []).find(e => e.id === examId);
      const att = getAttempt(examId);
      att.finished = true;
      att.score = computeExamScore(exam, att);
      StudyState.save();
      App.toast(`🏁 המבחן נשמר! הציון העצמי שלך לפי המחוון: ${att.score}/100`);
      openExam(examId);
    },
    flagWeakSpot: (examId, qId, label) => {
      StudyState.addWeakSpot('exam-' + qId, {
        type: 'שאלת מבחן',
        title: label,
        linkView: 'exams',
        linkParam: examId
      });
      App.toast('השאלה נוספה לתור נקודות החולשה!');
    }
  };
})(window);
