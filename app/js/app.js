/* ==========================================================================
   DAST 67109 — Main SPA Controller (Dashboard, Modules, Quizzes, Proofs,
   Workshops, Roadmap, Flashcards SRS, Weak Spots, Search & Print View)
   ========================================================================== */

(function (global) {
  'use strict';

  let currentView = 'dashboard';
  let currentParam = null;
  let currentModuleTab = 'lesson'; // lesson | quiz | proof | workshop
  let orderQuizState = {};         // { qId: [pickedIndices] }
  let proofBuilderState = {};      // { pbId: { stepIdx: chosenIdx } }
  let workshopHintState = {};      // { wId: count }
  let workshopSolOpen = {};        // { wId: bool }

  // Flashcards SRS state
  let fcFilter = 'due';            // 'due' | 'all' | 'm1'..'m12'
  let fcQueue = [];
  let fcIndex = 0;
  let fcFlipped = false;

  function safeMathExcerpt(raw, maxLen = 95) {
    const clean = (raw || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (clean.length <= maxLen) return clean;
    let inMath = false;
    let cut = maxLen;
    for (let i = 0; i < clean.length; i++) {
      if (clean[i] === '$' && clean[i - 1] !== '\\') inMath = !inMath;
      if (i >= maxLen && !inMath) { cut = i + 1; break; }
    }
    if (inMath) {
      const lastOpen = clean.lastIndexOf('$', maxLen);
      cut = lastOpen > 10 ? lastOpen : maxLen;
    }
    return clean.slice(0, cut).trim() + (cut < clean.length ? '…' : '');
  }

  function renderCurrentViewKeepScroll() {
    const y = window.scrollY || 0;
    renderCurrentView();
    if (window.scrollTo) window.scrollTo({ top: y, behavior: 'instant' });
  }

  function init() {
    const st = StudyState.get();
    applyTheme(st.theme || 'dark');
    bindTopbar();
    buildSidebarModules();
    renderFormulaModalBody();
    updateSidebarStats();
    // On iPad portrait / mobile, start with sidebar drawer collapsed
    if (window.innerWidth && window.innerWidth <= 960) {
      const sb = document.getElementById('sidebar');
      if (sb) sb.classList.add('collapsed');
    }
    const hash = (window.location && window.location.hash || '').replace(/^#/, '');
    if (hash) {
      const parts = hash.split('/');
      navigate(parts[0], parts[1] || null, parts[2] || null);
    } else {
      navigate('dashboard');
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const btn = document.getElementById('btn-theme');
    if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  function bindTopbar() {
    document.getElementById('sidebar-toggle').addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('collapsed');
    });
    document.getElementById('btn-theme').addEventListener('click', () => {
      const st = StudyState.get();
      st.theme = st.theme === 'dark' ? 'light' : 'dark';
      applyTheme(st.theme);
      StudyState.save();
    });
    document.getElementById('btn-formula-modal').addEventListener('click', () => openModal('formula-modal'));
    document.getElementById('btn-backup').addEventListener('click', () => openModal('backup-modal'));

    document.querySelectorAll('.nav-item[data-view]').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.getAttribute('data-view')));
    });

    // Global Search
    const searchInput = document.getElementById('global-search');
    const resultsBox = document.getElementById('search-results');
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      if (q.length < 2) { resultsBox.classList.add('hidden'); return; }
      const hits = runGlobalSearch(q);
      if (!hits.length) {
        resultsBox.innerHTML = '<div class="search-result-item muted small">לא נמצאו תוצאות. נסו מונח אחר (למשל AVL, קרוסקל, גיבוב, מרקוב).</div>';
      } else {
        resultsBox.innerHTML = MathRender.render(hits.slice(0, 14).map(h => `
          <div class="search-result-item" onclick="App.jumpSearch('${h.view}','${h.param || ''}')">
            <span class="search-result-type">${h.type}</span>
            <strong>${h.title}</strong>
            <span class="muted small">${h.sub}</span>
          </div>
        `).join(''));
      }
      resultsBox.classList.remove('hidden');
    });
    document.addEventListener('click', e => {
      if (!e.target.closest('.global-search-wrap')) resultsBox.classList.add('hidden');
    });

    // Keyboard shortcut: Space flips flashcard when on flashcards view
    document.addEventListener('keydown', e => {
      if (currentView === 'flashcards' && e.code === 'Space' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        flipFlashcard();
      }
    });
  }

  function runGlobalSearch(q) {
    const hits = [];
    (window.DAST_MODULES || []).forEach(m => {
      if (m.title.toLowerCase().includes(q) || m.subtitle.toLowerCase().includes(q)) {
        hits.push({ type: `יחידה ${m.num}`, title: m.title, sub: m.subtitle, view: 'module', param: m.id });
      }
      m.sections.forEach(s => {
        if (s.title.toLowerCase().includes(q) || s.html.toLowerCase().includes(q)) {
          hits.push({ type: `פרק ביחידה ${m.num}`, title: s.title, sub: m.title, view: 'module', param: m.id });
        }
      });
    });
    (window.DAST_EXAMS || []).forEach(ex => {
      [...ex.partA, ...ex.partB].forEach(eq => {
        if (eq.topic.toLowerCase().includes(q) || eq.promptHtml.toLowerCase().includes(q)) {
          hits.push({ type: 'שאלת מבחן', title: `${ex.title} — ${eq.num}`, sub: eq.topic, view: 'exams', param: ex.id });
        }
      });
    });
    (window.DAST_FLASHCARDS || []).forEach(fc => {
      if (fc.front.toLowerCase().includes(q) || fc.back.toLowerCase().includes(q)) {
        hits.push({ type: 'כרטיסיית SRS', title: safeMathExcerpt(fc.front, 80), sub: 'לחזרה מרווחת', view: 'flashcards', param: fc.moduleId });
      }
    });
    return hits;
  }

  function buildSidebarModules() {
    const list = document.getElementById('sidebar-modules-list');
    const st = StudyState.get();
    list.innerHTML = (window.DAST_MODULES || []).map(m => {
      const done = !!st.completedModules[m.id];
      const started = !done && m.quizzes.some(q => st.quizAnswers[q.id]);
      const cls = done ? 'done' : (started ? 'started' : '');
      const active = currentView === 'module' && currentParam === m.id ? 'active' : '';
      return `
        <button class="mod-nav-btn ${active}" onclick="App.navigate('module','${m.id}')">
          <span class="mod-nav-left">
            <span class="mod-dot ${cls}"></span>
            <span class="mod-nav-title">${m.num}. ${m.title}</span>
          </span>
        </button>
      `;
    }).join('');
  }

  function updateSidebarStats() {
    const st = StudyState.get();
    const pct = StudyState.computeReadiness(window.DAST_MODULES || [], window.DAST_EXAMS || []);
    const pctEl = document.getElementById('sidebar-readiness-pct');
    const barEl = document.getElementById('sidebar-readiness-bar');
    const strEl = document.getElementById('sidebar-streak');
    const dueEl = document.getElementById('sidebar-due-srs');
    if (pctEl) pctEl.textContent = pct + '%';
    if (barEl) barEl.style.width = pct + '%';
    if (strEl) strEl.textContent = `🔥 רצף: ${st.streakDays || 1} ימים`;
    if (dueEl) dueEl.textContent = `🧠 ${StudyState.getDueFlashcardsCount(window.DAST_FLASHCARDS || [])} לחזרה`;
    buildSidebarModules();
  }

  function renderFormulaModalBody() {
    const body = document.getElementById('formula-modal-body');
    if (body) body.innerHTML = MathRender.render(window.DAST_FORMULA_SHEET_HTML || '');
  }

  function navigate(view, param = null, subTab = null) {
    if (window.Visualizers) Visualizers.stopAnimations();
    if (window.ExamEngine) ExamEngine.stopTimer();
    currentView = view;
    currentParam = param;
    if (view === 'module') currentModuleTab = subTab || 'lesson';

    document.querySelectorAll('.nav-item[data-view]').forEach(el => {
      el.classList.toggle('active', el.getAttribute('data-view') === view);
    });
    buildSidebarModules();
    if (window.innerWidth && window.innerWidth <= 960) {
      const sb = document.getElementById('sidebar');
      if (sb) sb.classList.add('collapsed');
    }
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderCurrentView() {
    const mc = document.getElementById('main-content');
    if (!mc) return;
    if (currentView === 'dashboard') renderDashboard(mc);
    else if (currentView === 'roadmap') renderRoadmap(mc);
    else if (currentView === 'module') renderModule(mc, currentParam);
    else if (currentView === 'labs') Visualizers.renderLabsHub(mc, currentParam);
    else if (currentView === 'exams') {
      if (currentParam) ExamEngine.openExam(currentParam);
      else ExamEngine.renderExamsList(mc);
    }
    else if (currentView === 'flashcards') renderFlashcards(mc, currentParam);
    else if (currentView === 'weakspots') renderWeakSpots(mc);
    else if (currentView === 'cheatsheet') renderCheatSheet(mc);
  }

  /* ========================================================================
     VIEW 1: DASHBOARD
     ======================================================================== */
  function renderDashboard(mc) {
    const st = StudyState.get();
    const mods = window.DAST_MODULES || [];
    const exams = window.DAST_EXAMS || [];
    const cards = window.DAST_FLASHCARDS || [];
    const readiness = StudyState.computeReadiness(mods, exams);
    const doneMods = mods.filter(m => st.completedModules[m.id]).length;
    const dueCards = StudyState.getDueFlashcardsCount(cards);
    const openWeak = Object.values(st.weakSpots).filter(w => !w.resolved).length;
    const daysDone = Object.values(st.roadmapDone).filter(Boolean).length;

    // Find next roadmap day
    let nextDay = null;
    for (const w of (window.DAST_ROADMAP || [])) {
      for (const d of w.days) {
        if (!st.roadmapDone[d.day]) { nextDay = d; break; }
      }
      if (nextDay) break;
    }

    mc.innerHTML = MathRender.render(`
      <div class="page-header">
        <div>
          <h1>🎯 לוח הבקרה — מסלול 95+ במבני נתונים (67109)</h1>
          <p>כיסוי 100% של כל 58 עמודי הסיכום + כל השלמות המבחנים + 6 מעבדות אינטראקטיביות + 5 מבחנים מלאים (3 מתשפ״ה + 2 דמה)</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn primary" onclick="App.navigate('roadmap')">📅 תוכנית 35 יום</button>
          <button class="btn secondary" onclick="App.navigate('exams')">📝 לסימולטור המבחנים</button>
        </div>
      </div>

      <div class="grid-4" style="margin-bottom:20px">
        <div class="stat-card">
          <span class="stat-label">מד מוכנות משוקלל</span>
          <span class="stat-value" style="color:var(--teal)">${readiness}%</span>
          <div class="progress-bar"><div class="progress-fill" style="width:${readiness}%"></div></div>
        </div>
        <div class="stat-card">
          <span class="stat-label">יחידות שהושלמו</span>
          <span class="stat-value" style="color:var(--accent)">${doneMods} / ${mods.length}</span>
          <span class="stat-sub">ימי תוכנית: ${daysDone} / 35</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">כרטיסיות SRS לחזרה היום</span>
          <span class="stat-value" style="color:var(--purple)">${dueCards}</span>
          <span class="stat-sub">מתוך ${cards.length} כרטיסיות משפטים</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">נקודות חולשה פתוחות</span>
          <span class="stat-value" style="color:${openWeak > 0 ? 'var(--amber)' : 'var(--green)'}">${openWeak}</span>
          <span class="stat-sub">${openWeak > 0 ? 'מומלץ לסגור לפני מבחן' : 'אין טעויות פתוחות!'}</span>
        </div>
      </div>

      ${nextDay ? `
        <div class="card" style="border-color:var(--accent)">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
            <div>
              <span class="badge accent">המשימה הבאה בתוכנית ה-35 יום • יום ${nextDay.day} (${nextDay.hours})</span>
              <h2 style="margin:8px 0 4px">${nextDay.title}</h2>
              <p class="muted" style="margin:0">${nextDay.tasks}</p>
            </div>
            <button class="btn primary" onclick="App.navigate('${nextDay.link.view}','${nextDay.link.param || ''}')">🚀 התחל את יום ${nextDay.day}</button>
          </div>
        </div>
      ` : ''}

      <h2 style="margin:24px 0 12px">📚 מפת שליטה ב-12 יחידות הלימוד</h2>
      <div class="grid-3">
        ${mods.map(m => {
          const isDone = !!st.completedModules[m.id];
          const qs = m.quizzes || [];
          const qRight = qs.filter(q => st.quizAnswers[q.id] && st.quizAnswers[q.id].correct).length;
          const qPct = qs.length ? Math.round((qRight / qs.length) * 100) : 0;
          return `
            <div class="card" style="cursor:pointer;margin-bottom:0" onclick="App.navigate('module','${m.id}')">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                <span class="badge ${isDone ? 'green' : 'accent'}">${isDone ? '✅ הושלם' : 'יחידה ' + m.num}</span>
                <span class="small muted">${m.summaryPages}</span>
              </div>
              <h3 style="margin:0 0 6px;font-size:1.05rem">${m.title}</h3>
              <p class="muted small" style="margin:0 0 12px">${m.subtitle}</p>
              <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:4px">
                <span>בוחן: ${qRight}/${qs.length}</span>
                <span class="muted">${m.examWeight}</span>
              </div>
              <div class="progress-bar"><div class="progress-fill" style="width:${isDone ? 100 : qPct}%"></div></div>
            </div>
          `;
        }).join('')}
      </div>
    `);
  }

  /* ========================================================================
     VIEW 2: 35-DAY ROADMAP
     ======================================================================== */
  function renderRoadmap(mc) {
    const st = StudyState.get();
    const doneCount = Object.values(st.roadmapDone).filter(Boolean).length;
    mc.innerHTML = MathRender.render(`
      <div class="page-header">
        <div>
          <h1>📅 תוכנית עבודה מלאה ל-35 יום (2–3 שעות ביום)</h1>
          <p>מסלול מדורג מאפס לרמת 95+ במבחן הסופי — סמנו כל יום שהשלמתם וקפצו ישירות ליחידה או למעבדה של אותו יום.</p>
        </div>
        <span class="badge teal" style="font-size:0.95rem;padding:6px 14px">הושלמו ${doneCount} / 35 ימים</span>
      </div>
      ${(window.DAST_ROADMAP || []).map(w => `
        <div class="roadmap-week">
          <h2 style="color:var(--accent)">${w.title}</h2>
          ${w.days.map(d => {
            const done = !!st.roadmapDone[d.day];
            return `
              <div class="day-card ${done ? 'done' : ''}">
                <input type="checkbox" ${done ? 'checked' : ''} style="width:20px;height:20px;margin-top:4px;accent-color:var(--green);cursor:pointer" onchange="App.toggleRoadmapDay(${d.day})" />
                <div class="day-num">יום ${d.day}<div class="muted" style="font-size:0.72rem;font-weight:500">${d.hours}</div></div>
                <div style="flex:1">
                  <strong>${d.title}</strong>
                  <div class="muted small">${d.tasks}</div>
                </div>
                <button class="btn sm secondary" onclick="App.navigate('${d.link.view}','${d.link.param || ''}')">פתח →</button>
              </div>
            `;
          }).join('')}
        </div>
      `).join('')}
    `);
  }

  /* ========================================================================
     VIEW 3: MODULE READER + QUIZZES + PROOF BUILDER + PART B WORKSHOPS
     ======================================================================== */
  function renderModule(mc, modId) {
    const mods = window.DAST_MODULES || [];
    const m = mods.find(x => x.id === modId) || mods[0];
    if (!m) return;
    currentParam = m.id;
    const st = StudyState.get();
    const isDone = !!st.completedModules[m.id];
    const idx = mods.findIndex(x => x.id === m.id);
    const prevMod = idx > 0 ? mods[idx - 1] : null;
    const nextMod = idx < mods.length - 1 ? mods[idx + 1] : null;

    let tabHtml = '';
    if (currentModuleTab === 'lesson') {
      tabHtml = `
        <div class="lesson-block">
          ${m.sections.map(s => `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                <h2 style="margin:0;border:none;padding:0">${s.title}</h2>
                ${s.badge ? `<span class="badge purple">${s.badge}</span>` : ''}
              </div>
              <div style="margin-top:12px">${s.html}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (currentModuleTab === 'quiz') {
      tabHtml = renderModuleQuizzes(m);
    } else if (currentModuleTab === 'proof') {
      tabHtml = renderProofBuilder(m);
    } else if (currentModuleTab === 'workshop') {
      tabHtml = renderWorkshops(m);
    }

    mc.innerHTML = MathRender.render(`
      <div class="page-header">
        <div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px">
            <span class="badge accent">יחידה ${m.num} מתוך ${mods.length}</span>
            <span class="badge">${m.summaryPages}</span>
            <span class="badge amber">${m.examWeight}</span>
          </div>
          <h1>${m.title}</h1>
          <p>${m.subtitle}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${m.labId ? `<button class="btn secondary" onclick="App.navigate('labs','${m.labId}')">🧪 למעבדה האינטראקטיבית</button>` : ''}
          <button class="btn ${isDone ? 'success' : 'primary'}" onclick="App.toggleModuleDone('${m.id}')">
            ${isDone ? '✅ היחידה הושלמה' : '☑️ סמן יחידה כהושלמה'}
          </button>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${currentModuleTab === 'lesson' ? 'active' : ''}" onclick="App.setModuleTab('lesson')">📖 תיאוריה והוכחות (${m.sections.length} פרקים)</button>
        <button class="tab-btn ${currentModuleTab === 'quiz' ? 'active' : ''}" onclick="App.setModuleTab('quiz')">✅ בוחן אוטומטי (${(m.quizzes || []).length} שאלות)</button>
        <button class="tab-btn ${currentModuleTab === 'proof' ? 'active' : ''}" onclick="App.setModuleTab('proof')">🧩 בונה הוכחה מודרך</button>
        <button class="tab-btn ${currentModuleTab === 'workshop' ? 'active' : ''}" onclick="App.setModuleTab('workshop')">🛠️ סדנת חלק ב׳ (${(m.workshops || []).length})</button>
      </div>

      ${tabHtml}

      <div style="display:flex;justify-content:space-between;margin-top:26px;padding-top:16px;border-top:1px solid var(--border)">
        ${prevMod ? `<button class="btn secondary" onclick="App.navigate('module','${prevMod.id}')">→ יחידה קודמת: ${prevMod.num}. ${prevMod.title}</button>` : '<span></span>'}
        ${nextMod ? `<button class="btn primary" onclick="App.navigate('module','${nextMod.id}')">יחידה הבאה: ${nextMod.num}. ${nextMod.title} ←</button>` : `<button class="btn success" onclick="App.navigate('exams')">📝 לסימולטור המבחנים ←</button>`}
      </div>
    `);
  }

  function renderModuleQuizzes(m) {
    const st = StudyState.get();
    const qs = m.quizzes || [];
    const rightCount = qs.filter(q => st.quizAnswers[q.id] && st.quizAnswers[q.id].correct).length;
    return `
      <div class="card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
        <div><strong>ציון בוחן היחידה:</strong> ${rightCount} / ${qs.length} נכונות</div>
        <span class="small muted">כל טעות מתווספת אוטומטית לתור נקודות החולשה עד לפתרון נכון!</span>
      </div>
      ${qs.map((q, qi) => {
        const rec = st.quizAnswers[q.id];
        if (q.type === 'order') return renderOrderQuizCard(m, q, qi, rec);
        return `
          <div class="quiz-card">
            <div class="quiz-q-header">
              <strong>שאלה ${qi + 1}</strong>
              <span class="badge ${q.difficulty === 'מבחן' ? 'red' : (q.difficulty === 'קשה' ? 'purple' : 'accent')}">${q.difficulty || 'תרגול'}</span>
            </div>
            <div>${q.question}</div>
            <div class="quiz-options">
              ${q.options.map((opt, oi) => {
                let cls = '';
                if (rec) {
                  if (oi === q.answer) cls = 'correct';
                  else if (oi === rec.selected && !rec.correct) cls = 'wrong';
                }
                return `
                  <button class="quiz-option ${cls}" onclick="App.answerMCQ('${m.id}','${q.id}',${oi})">
                    <span class="badge">${['א', 'ב', 'ג', 'ד'][oi] || (oi + 1)}</span>
                    <span>${opt}</span>
                  </button>`;
              }).join('')}
            </div>
            ${rec ? `
              <div class="quiz-feedback ${rec.correct ? 'correct' : 'wrong'}">
                <strong>${rec.correct ? '✅ תשובה נכונה!' : '❌ לא מדויק — שווה לקרוא את ההסבר ולחזור על זה:'}</strong>
                <div style="margin-top:6px">${q.explanation}</div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}
    `;
  }

  function renderOrderQuizCard(m, q, qi, rec) {
    if (!orderQuizState[q.id]) {
      // deterministic shuffled copy so it doesn't reshuffle on click
      const idxs = q.items.map((_, i) => i);
      for (let i = idxs.length - 1; i > 0; i--) {
        const j = (i * 5 + 3) % (i + 1);
        [idxs[i], idxs[j]] = [idxs[j], idxs[i]];
      }
      orderQuizState[q.id] = { shuffled: idxs, picked: [] };
    }
    const oSt = orderQuizState[q.id];
    return `
      <div class="quiz-card">
        <div class="quiz-q-header">
          <strong>שאלה ${qi + 1} (סידור אסימפטוטי אינטראקטיבי)</strong>
          <span class="badge red">${q.difficulty || 'מבחן'}</span>
        </div>
        <div>${q.question}</div>
        <p class="small muted">לחצו על הפונקציות לפי הסדר <strong>מהאיטית ביותר למהירה ביותר</strong> (שמאל ← ימין):</p>
        <div class="order-chips ltr">
          ${oSt.shuffled.map(origIdx => {
            const isPicked = oSt.picked.includes(origIdx);
            return `<button class="order-chip ${isPicked ? 'picked' : ''}" ${isPicked ? 'disabled' : ''} onclick="App.pickOrderChip('${q.id}',${origIdx})">${q.items[origIdx]}</button>`;
          }).join('')}
        </div>
        <div class="order-answer-box">
          ${oSt.picked.length ? oSt.picked.map((origIdx, pos) => `<button class="badge accent" style="cursor:pointer" title="לחץ להסרה" onclick="App.unpickOrderChip('${q.id}',${origIdx})">${pos + 1}. ${q.items[origIdx]} ✕</button>`).join(' ≪ ') : '<span class="muted small">בחרו פונקציות מלמעלה...</span>'}
        </div>
        <div style="display:flex;gap:8px">
          <button class="btn sm primary" onclick="App.checkOrderQuiz('${m.id}','${q.id}')">בדוק סדר</button>
          <button class="btn sm secondary" onclick="App.resetOrderQuiz('${q.id}')">↺ נקה בחירה</button>
        </div>
        ${rec ? `
          <div class="quiz-feedback ${rec.correct ? 'correct' : 'wrong'}">
            <strong>${rec.correct ? '✅ סדר מדויק 100%!' : '❌ יש בלבול בסדר! הסדר הנכון הוא:'}</strong>
            ${!rec.correct ? `<div class="ltr" style="margin:6px 0">${q.items.join(' &nbsp;≪&nbsp; ')}</div>` : ''}
            <div style="margin-top:6px">${q.explanation}</div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderProofBuilder(m) {
    const pb = m.proofBuilder;
    if (!pb) return '<div class="card muted">אין בונה הוכחה ביחידה זו.</div>';
    const pSt = proofBuilderState[pb.id] || {};
    return `
      <div class="card">
        <span class="badge purple">🧩 אימון בבניית הוכחה פורמלית</span>
        <h2 style="margin:8px 0 6px">${pb.title}</h2>
        <p>${pb.prompt}</p>
        ${pb.steps.map((step, si) => {
          const chosen = pSt[si];
          const answered = chosen !== undefined;
          const ok = chosen === step.answer;
          return `
            <div class="quiz-card" style="background:var(--bg-card-2)">
              <strong>${step.label}</strong>
              <div class="quiz-options">
                ${step.options.map((opt, oi) => {
                  let cls = '';
                  if (answered) {
                    if (oi === step.answer) cls = 'correct';
                    else if (oi === chosen && !ok) cls = 'wrong';
                  }
                  return `<button class="quiz-option ${cls}" onclick="App.answerProofStep('${pb.id}',${si},${oi})">${opt}</button>`;
                }).join('')}
              </div>
              ${answered ? `<div class="quiz-feedback ${ok ? 'correct' : 'wrong'}"><strong>${ok ? '✅ שלב מדויק!' : '❌ לא מדויק:'}</strong> ${step.explanation}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderWorkshops(m) {
    const st = StudyState.get();
    return (m.workshops || []).map(w => {
      const note = st.workshopNotes[w.id] || '';
      const rmap = st.workshopRubrics[w.id] || {};
      const hintsOpen = workshopHintState[w.id] || 0;
      const solOpen = !!workshopSolOpen[w.id];
      const earned = w.rubric.reduce((s, r, i) => s + (rmap[i] ? r.pts : 0), 0);
      return `
        <div class="workshop-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
            <div>
              <span class="badge red">${w.points} נק׳</span>
              <span class="badge accent">${w.source}</span>
            </div>
            <button class="btn sm secondary" onclick="App.flagWorkshopWeak('${m.id}','${w.id}','${w.title.replace(/'/g, '')}')">🎯 הוסף לתור נקודות חולשה</button>
          </div>
          <h2 style="margin:6px 0 10px">${w.title}</h2>
          <div>${w.prompt}</div>

          <label class="small muted" style="display:block;margin-top:14px">📝 אזור טיוטה אישי (כתבו כאן מבנה נתונים / פסאודו-קוד / שלד הוכחה — נשמר מקומית):</label>
          <textarea class="scratchpad" placeholder="רשמו כאן את הפתרון שלכם לפני שפותחים רמזים..." oninput="App.saveWorkshopNote('${w.id}', this.value)">${note.replace(/</g, '&lt;')}</textarea>

          <div class="hint-row">
            ${w.hints.map((_, i) => `<button class="btn sm secondary" onclick="App.openWorkshopHint('${w.id}',${i + 1})">💡 רמז ${i + 1}</button>`).join('')}
            <button class="btn sm ${solOpen ? 'success' : 'primary'}" onclick="App.toggleWorkshopSol('${w.id}')">
              ${solOpen ? '🙈 הסתר פתרון ומחוון' : '✅ הצג פתרון פורמלי + מחוון ניקוד'}
            </button>
          </div>

          ${Array.from({ length: hintsOpen }, (_, i) => `<div class="hint-box"><strong>רמז ${i + 1}:</strong> ${w.hints[i]}</div>`).join('')}

          ${solOpen ? `
            <div class="solution-box">
              <h3 style="margin-top:0;color:var(--green)">✅ פתרון פורמלי מלא</h3>
              <div>${w.solutionHtml}</div>
              <hr class="divider" />
              <div style="display:flex;justify-content:space-between;align-items:center">
                <h4 style="margin:0">📋 מחוון ניקוד עצמי (בסגנון הבדיקה של 67109)</h4>
                <span class="badge teal">${earned} / ${w.points} נק׳</span>
              </div>
              <ul class="rubric-list">
                ${w.rubric.map((r, ri) => `
                  <li class="rubric-item" onclick="App.toggleWorkshopRubric('${w.id}',${ri})">
                    <input type="checkbox" ${rmap[ri] ? 'checked' : ''} onclick="event.stopPropagation(); App.toggleWorkshopRubric('${w.id}',${ri})" />
                    <span>${r.text}</span>
                    <span class="rubric-pts">+${r.pts} נק׳</span>
                  </li>
                `).join('')}
              </ul>
              ${w.pitfalls && w.pitfalls.length ? `
                <div class="callout warning" style="margin-top:12px">
                  <div class="callout-title">⚠️ טעויות נפוצות שמורידות נקודות בשאלה זו</div>
                  <ul style="margin:4px 0 0">${w.pitfalls.map(p => `<li>${p}</li>`).join('')}</ul>
                </div>
              ` : ''}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  }

  /* ========================================================================
     VIEW 4: SPACED REPETITION FLASHCARDS (SRS)
     ======================================================================== */
  function buildFlashcardQueue(filter) {
    const all = window.DAST_FLASHCARDS || [];
    const st = StudyState.get();
    const today = new Date().toISOString().slice(0, 10);
    if (filter === 'due') {
      return all.filter(c => !st.srsCards[c.id] || st.srsCards[c.id].dueDate <= today);
    }
    if (filter === 'all') return all.slice();
    return all.filter(c => c.moduleId === filter);
  }

  function renderFlashcards(mc, filterParam) {
    if (filterParam) fcFilter = filterParam;
    fcQueue = buildFlashcardQueue(fcFilter);
    if (fcIndex >= fcQueue.length) fcIndex = 0;
    const mods = window.DAST_MODULES || [];
    const card = fcQueue[fcIndex];
    const dueTotal = StudyState.getDueFlashcardsCount(window.DAST_FLASHCARDS || []);

    mc.innerHTML = MathRender.render(`
      <div class="page-header">
        <div>
          <h1>🃏 כרטיסיות חזרה מרווחת (SRS — אלגוריתם SM-2)</h1>
          <p>72 כרטיסיות חדות לשינון כל המשפטים, ההגדרות, הסיבוכיות וטריקי המבחן. לחצו על הכרטיסייה או על מקש <code>Space</code> כדי להפוך.</p>
        </div>
        <span class="badge purple" style="font-size:0.95rem;padding:6px 14px">לחזרה היום: ${dueTotal}</span>
      </div>

      <div class="lab-toolbar">
        <button class="btn sm ${fcFilter === 'due' ? 'primary' : 'secondary'}" onclick="App.setFCFilter('due')">🧠 לחזרה היום (${dueTotal})</button>
        <button class="btn sm ${fcFilter === 'all' ? 'primary' : 'secondary'}" onclick="App.setFCFilter('all')">📚 כל 72 הכרטיסיות</button>
        <select class="lab-input" onchange="App.setFCFilter(this.value)">
          <option value="due" ${fcFilter === 'due' ? 'selected' : ''}>סנן לפי יחידה...</option>
          ${mods.map(m => `<option value="${m.id}" ${fcFilter === m.id ? 'selected' : ''}>יחידה ${m.num}: ${m.title}</option>`).join('')}
        </select>
      </div>

      ${!card ? `
        <div class="card" style="text-align:center;padding:42px">
          <h2>🎉 כל הכבוד! סיימת את כל כרטיסיות החזרה להיום!</h2>
          <p class="muted">ניתן לעבור לכל הכרטיסיות או לסנן יחידה ספציפית לתרגול נוסף.</p>
          <button class="btn primary" onclick="App.setFCFilter('all')">עבור על כל הכרטיסיות</button>
        </div>
      ` : `
        <div class="flashcard-scene">
          <div style="display:flex;justify-content:space-between;margin-bottom:8px">
            <span class="badge accent">כרטיסייה ${fcIndex + 1} מתוך ${fcQueue.length}</span>
            <span class="badge">${(mods.find(m => m.id === card.moduleId) || {}).title || ''}</span>
          </div>
          <div class="flashcard-box" onclick="App.flipFlashcard()">
            <div>
              <div class="flashcard-face-label">${fcFlipped ? '💡 תשובה ומשפט מלא' : '❓ שאלה / מושג (לחצו להפוך)'}</div>
              <div class="flashcard-content">${fcFlipped ? card.back : card.front}</div>
            </div>
            <div class="muted small" style="text-align:center;border-top:1px solid var(--border);padding-top:10px">
              ${fcFlipped ? 'דרגו למטה כמה טוב זכרתם — האלגוריתם יתזמן את החזרה הבאה!' : 'לחצו כאן (או Space) כדי לחשוף את התשובה'}
            </div>
          </div>

          ${fcFlipped ? `
            <div class="srs-rating-row">
              <button class="btn danger-outline" onclick="App.rateFC('${card.id}',1)">🔁 שוב היום (שכחתי)</button>
              <button class="btn warning" onclick="App.rateFC('${card.id}',2)">😬 קשה (1–3 ימים)</button>
              <button class="btn primary" onclick="App.rateFC('${card.id}',3)">👍 טוב (3–5 ימים)</button>
              <button class="btn success" onclick="App.rateFC('${card.id}',4)">🚀 קל מאוד (שבוע+)</button>
            </div>
          ` : `
            <div style="display:flex;justify-content:center;gap:10px;margin-top:14px">
              <button class="btn secondary" onclick="App.stepFC(-1)">⏮️ קודמת</button>
              <button class="btn primary" onclick="App.flipFlashcard()">👁️ הצג תשובה</button>
              <button class="btn secondary" onclick="App.stepFC(1)">הבאה ⏭️</button>
            </div>
          `}
        </div>
      `}
    `);
  }

  function flipFlashcard() {
    fcFlipped = !fcFlipped;
    renderCurrentView();
  }

  /* ========================================================================
     VIEW 5: WEAK SPOTS QUEUE
     ======================================================================== */
  function renderWeakSpots(mc) {
    const spots = Object.values(StudyState.get().weakSpots || {});
    const open = spots.filter(s => !s.resolved).sort((a, b) => b.wrongCount - a.wrongCount);
    const resolved = spots.filter(s => s.resolved);

    mc.innerHTML = MathRender.render(`
      <div class="page-header">
        <div>
          <h1>🎯 תור נקודות חולשה וטעויות</h1>
          <p>כל שאלת בוחן שטעית בה וכל שאלת מבחן/סדנה שסימנת לחזרה מתרכזות כאן כדי לוודא שלא תאבד עליהן נקודות במבחן האמיתי.</p>
        </div>
        <span class="badge ${open.length ? 'amber' : 'green'}">${open.length} פתוחות לטיפול</span>
      </div>

      ${!open.length ? `
        <div class="card" style="text-align:center;padding:36px">
          <h3>✨ תור נקודות החולשה שלך נקי!</h3>
          <p class="muted">כשתפתור בחנים ומבחנים, כל נושא שדורש חיזוק יופיע כאן אוטומטית.</p>
        </div>
      ` : open.map(w => `
        <div class="card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
          <div>
            <span class="badge red">${w.type}</span>
            <span class="badge amber">טעויות/סימונים: ${w.wrongCount}</span>
            <div style="margin-top:6px"><strong>${w.title}</strong></div>
          </div>
          <div style="display:flex;gap:8px">
            <button class="btn sm primary" onclick="App.navigate('${w.linkView}','${w.linkParam || ''}','${w.linkTab || ''}')">חזור לשאלה →</button>
            <button class="btn sm success" onclick="App.resolveWeak('${w.id}')">✅ סמן כטופל</button>
          </div>
        </div>
      `).join('')}

      ${resolved.length ? `
        <h3 style="margin-top:26px" class="muted">✅ נקודות חולשה שכבר תוקנו (${resolved.length})</h3>
        <div class="card">
          <ul style="margin:0">${resolved.map(w => `<li class="muted small">${w.type}: ${w.title}</li>`).join('')}</ul>
        </div>
      ` : ''}
    `);
  }

  /* ========================================================================
     VIEW 6: PRINTABLE FORMULA SHEET & MASTER CHEAT SHEET
     ======================================================================== */
  function renderCheatSheet(mc) {
    mc.innerHTML = MathRender.render(`
      <div class="page-header">
        <div>
          <h1>🖨️ דף נוסחאות רשמי וסיכום-על להדפסה</h1>
          <p>מותאם להדפסה נקייה (או שמירה ל-PDF מתפריט ההדפסה) לשינון יומי וליום שלפני המבחן.</p>
        </div>
        <button class="btn primary no-print" onclick="window.print()">🖨️ הדפס / שמור PDF</button>
      </div>
      ${window.DAST_FORMULA_SHEET_HTML || ''}
      ${window.DAST_QUICK_CHEATSHEET_HTML || ''}
    `);
  }

  /* ========================================================================
     MODALS, TOASTS & ACTIONS
     ======================================================================== */
  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
  }
  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  }
  function toast(msg) {
    const wrap = document.getElementById('toast-container');
    if (!wrap) return;
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(() => t.remove(), 3400);
  }

  global.App = {
    init,
    navigate,
    renderCurrentView,
    applyTheme,
    updateSidebarStats,
    openModal,
    closeModal,
    toast,
    jumpSearch: (view, param) => {
      document.getElementById('search-results').classList.add('hidden');
      document.getElementById('global-search').value = '';
      navigate(view, param || null);
    },
    confirmReset: () => {
      if (confirm('האם אתה בטוח שברצונך למחוק את כל ההתקדמות ולהתחיל מאפס?')) {
        StudyState.resetAll();
        closeModal('backup-modal');
        toast('ההתקדמות אופסה.');
        navigate('dashboard');
      }
    },
    toggleRoadmapDay: day => {
      const st = StudyState.get();
      st.roadmapDone[day] = !st.roadmapDone[day];
      StudyState.save();
      renderCurrentView();
    },
    toggleModuleDone: modId => {
      const st = StudyState.get();
      st.completedModules[modId] = !st.completedModules[modId];
      StudyState.save();
      toast(st.completedModules[modId] ? '✅ היחידה סומנה כהושלמה!' : 'הסימון הוסר.');
      renderCurrentView();
    },
    setModuleTab: tab => {
      currentModuleTab = tab;
      renderCurrentView();
    },
    answerMCQ: (modId, qId, optIdx) => {
      const m = (window.DAST_MODULES || []).find(x => x.id === modId);
      const q = m && m.quizzes.find(x => x.id === qId);
      if (!q) return;
      const ok = optIdx === q.answer;
      StudyState.recordQuizAnswer(qId, optIdx, ok, {
        type: `בוחן יחידה ${m.num}`,
        title: safeMathExcerpt(q.question, 90),
        moduleId: modId,
        linkView: 'module',
        linkParam: modId,
        linkTab: 'quiz'
      });
      renderCurrentViewKeepScroll();
    },
    pickOrderChip: (qId, origIdx) => {
      const o = orderQuizState[qId];
      if (!o || o.picked.includes(origIdx)) return;
      o.picked.push(origIdx);
      renderCurrentViewKeepScroll();
    },
    unpickOrderChip: (qId, origIdx) => {
      const o = orderQuizState[qId];
      if (!o) return;
      o.picked = o.picked.filter(x => x !== origIdx);
      renderCurrentViewKeepScroll();
    },
    resetOrderQuiz: qId => {
      if (orderQuizState[qId]) orderQuizState[qId].picked = [];
      renderCurrentViewKeepScroll();
    },
    checkOrderQuiz: (modId, qId) => {
      const m = (window.DAST_MODULES || []).find(x => x.id === modId);
      const q = m && m.quizzes.find(x => x.id === qId);
      const o = orderQuizState[qId];
      if (!q || !o) return;
      if (o.picked.length !== q.items.length) {
        toast('יש לבחור את כל הפונקציות לפני הבדיקה!');
        return;
      }
      const ok = o.picked.every((val, i) => val === i);
      StudyState.recordQuizAnswer(qId, o.picked.slice(), ok, {
        type: `סידור אסימפטוטי (יחידה ${m.num})`,
        title: safeMathExcerpt(q.question, 90),
        moduleId: modId,
        linkView: 'module',
        linkParam: modId,
        linkTab: 'quiz'
      });
      renderCurrentViewKeepScroll();
    },
    answerProofStep: (pbId, stepIdx, optIdx) => {
      if (!proofBuilderState[pbId]) proofBuilderState[pbId] = {};
      proofBuilderState[pbId][stepIdx] = optIdx;
      renderCurrentViewKeepScroll();
    },
    saveWorkshopNote: (wId, val) => {
      const st = StudyState.get();
      st.workshopNotes[wId] = val;
      StudyState.save();
    },
    openWorkshopHint: (wId, lvl) => {
      workshopHintState[wId] = Math.max(workshopHintState[wId] || 0, lvl);
      renderCurrentViewKeepScroll();
    },
    toggleWorkshopSol: wId => {
      workshopSolOpen[wId] = !workshopSolOpen[wId];
      renderCurrentViewKeepScroll();
    },
    toggleWorkshopRubric: (wId, idx) => {
      const st = StudyState.get();
      if (!st.workshopRubrics[wId]) st.workshopRubrics[wId] = {};
      st.workshopRubrics[wId][idx] = !st.workshopRubrics[wId][idx];
      StudyState.save();
      renderCurrentViewKeepScroll();
    },
    flagWorkshopWeak: (modId, wId, title) => {
      StudyState.addWeakSpot('ws-' + wId, {
        type: 'סדנת חלק ב׳',
        title: title,
        moduleId: modId,
        linkView: 'module',
        linkParam: modId,
        linkTab: 'workshop'
      });
      toast('השאלה נוספה לתור נקודות החולשה!');
    },
    setFCFilter: f => {
      fcFilter = f;
      fcIndex = 0;
      fcFlipped = false;
      currentParam = null;
      renderCurrentView();
    },
    flipFlashcard,
    stepFC: d => {
      if (!fcQueue.length) return;
      fcIndex = (fcIndex + d + fcQueue.length) % fcQueue.length;
      fcFlipped = false;
      renderCurrentView();
    },
    rateFC: (cardId, quality) => {
      StudyState.rateFlashcard(cardId, quality);
      fcFlipped = false;
      if (fcFilter === 'due') {
        fcQueue = buildFlashcardQueue('due');
        if (fcIndex >= fcQueue.length) fcIndex = 0;
      } else {
        fcIndex = (fcIndex + 1) % Math.max(1, fcQueue.length);
      }
      renderCurrentView();
    },
    resolveWeak: id => {
      StudyState.resolveWeakSpot(id);
      toast('✅ נקודת החולשה סומנה כטופלה!');
      renderCurrentView();
    }
  };

  document.addEventListener('DOMContentLoaded', init);
})(window);
