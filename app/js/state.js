/* ==========================================================================
   Study State & Persistence Engine (localStorage + JSON Export/Import + SRS)
   ========================================================================== */

(function (global) {
  'use strict';

  const STORAGE_KEY = 'dast_67109_study_kit_v1';

  function defaultState() {
    return {
      theme: 'dark',
      startedAt: new Date().toISOString().slice(0, 10),
      lastActiveDate: new Date().toISOString().slice(0, 10),
      streakDays: 1,
      completedModules: {},      // { modId: true }
      readSections: {},          // { 'modId:secIdx': true }
      quizAnswers: {},           // { qId: { selected, correct, attempts, lastTs } }
      workshopNotes: {},         // { wId: string }
      workshopRubrics: {},       // { wId: { itemIdx: true } }
      workshopMastery: {},       // { wId: 'mastered' | 'review' | 'todo' }
      roadmapDone: {},           // { dayNum: true }
      srsCards: {},              // { cardId: { interval, ease, reps, dueDate } }
      examAttempts: {},          // { examId: { selectedA:[], selectedB:[], notes:{}, rubrics:{}, elapsedSec:0, finished:false, score:null } }
      weakSpots: {}              // { id: { id, type, title, moduleId, linkView, linkParam, wrongCount, resolved } }
    };
  }

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (e) {
      return defaultState();
    }
  }

  function save() {
    try {
      const today = new Date().toISOString().slice(0, 10);
      if (state.lastActiveDate !== today) {
        const prev = new Date(state.lastActiveDate);
        const cur = new Date(today);
        const diff = Math.round((cur - prev) / 86400000);
        if (diff === 1) state.streakDays = (state.streakDays || 1) + 1;
        else if (diff > 1) state.streakDays = 1;
        state.lastActiveDate = today;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Could not save state:', e);
    }
    if (global.App && global.App.updateSidebarStats) {
      global.App.updateSidebarStats();
    }
  }

  function recordQuizAnswer(qId, selected, isCorrect, meta) {
    const prev = state.quizAnswers[qId] || { attempts: 0 };
    state.quizAnswers[qId] = {
      selected: selected,
      correct: isCorrect,
      attempts: prev.attempts + 1,
      lastTs: Date.now()
    };
    if (!isCorrect && meta) {
      const existing = state.weakSpots[qId] || { wrongCount: 0 };
      state.weakSpots[qId] = {
        id: qId,
        type: meta.type || 'שאלת בוחן',
        title: meta.title || qId,
        moduleId: meta.moduleId || null,
        linkView: meta.linkView || 'module',
        linkParam: meta.linkParam || meta.moduleId,
        wrongCount: existing.wrongCount + 1,
        resolved: false
      };
    } else if (isCorrect && state.weakSpots[qId]) {
      state.weakSpots[qId].resolved = true;
    }
    save();
  }

  function addWeakSpot(id, info) {
    const existing = state.weakSpots[id] || { wrongCount: 0 };
    state.weakSpots[id] = Object.assign({}, existing, info, {
      id: id,
      wrongCount: existing.wrongCount + 1,
      resolved: false
    });
    save();
  }

  function resolveWeakSpot(id) {
    if (state.weakSpots[id]) {
      state.weakSpots[id].resolved = true;
      save();
    }
  }

  // SM-2 Spaced Repetition rating: quality = 1 (Again), 2 (Hard), 3 (Good), 4 (Easy)
  function rateFlashcard(cardId, quality) {
    const today = new Date();
    const cur = state.srsCards[cardId] || { interval: 0, ease: 2.5, reps: 0 };
    let { interval, ease, reps } = cur;

    if (quality === 1) {
      reps = 0;
      interval = 0; // Due again today
      ease = Math.max(1.3, ease - 0.2);
    } else {
      reps += 1;
      if (reps === 1) interval = quality === 4 ? 3 : 1;
      else if (reps === 2) interval = quality === 2 ? 3 : quality === 4 ? 7 : 5;
      else {
        const mult = quality === 2 ? 1.2 : quality === 4 ? ease * 1.3 : ease;
        interval = Math.max(1, Math.round(interval * mult));
      }
      if (quality === 2) ease = Math.max(1.3, ease - 0.12);
      if (quality === 4) ease = Math.min(3.0, ease + 0.15);
    }

    const due = new Date(today.getTime() + interval * 86400000).toISOString().slice(0, 10);
    state.srsCards[cardId] = { interval, ease, reps, dueDate: due, lastQuality: quality };
    save();
  }

  function getDueFlashcardsCount(allCards) {
    const today = new Date().toISOString().slice(0, 10);
    let count = 0;
    for (const c of allCards) {
      const rec = state.srsCards[c.id];
      if (!rec || rec.dueDate <= today) count++;
    }
    return count;
  }

  function computeReadiness(modules, exams) {
    const modCount = modules.length || 12;
    let modPts = 0;
    modules.forEach(m => {
      if (state.completedModules[m.id]) modPts += 1;
      else {
        // partial credit from quiz accuracy
        const qs = m.quizzes || [];
        const right = qs.filter(q => state.quizAnswers[q.id] && state.quizAnswers[q.id].correct).length;
        if (qs.length) modPts += 0.6 * (right / qs.length);
      }
    });
    const modScore = (modPts / modCount) * 55;

    const totalDays = 35;
    const daysDone = Object.values(state.roadmapDone).filter(Boolean).length;
    const roadScore = Math.min(1, daysDone / totalDays) * 20;

    const examCount = (exams || []).length || 5;
    let examsDone = 0;
    (exams || []).forEach(ex => {
      const att = state.examAttempts[ex.id];
      if (att && att.finished) examsDone += 1;
      else if (att && (Object.keys(att.notes || {}).length > 0 || Object.keys(att.rubrics || {}).length > 0)) examsDone += 0.35;
    });
    const examScore = Math.min(1, examsDone / examCount) * 25;

    return Math.min(100, Math.round(modScore + roadScore + examScore));
  }

  function exportJSON() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dast-67109-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    if (global.App) global.App.toast('קובץ הגיבוי הורד בהצלחה!');
  }

  function importJSON(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const parsed = JSON.parse(e.target.result);
        state = Object.assign(defaultState(), parsed);
        save();
        if (global.App) {
          global.App.applyTheme(state.theme);
          global.App.toast('ההתקדמות שוחזרה בהצלחה!');
          global.App.closeModal('backup-modal');
          global.App.renderCurrentView();
        }
      } catch (err) {
        alert('קובץ JSON לא תקין: ' + err.message);
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  }

  function resetAll() {
    state = defaultState();
    save();
  }

  global.StudyState = {
    get: () => state,
    save,
    recordQuizAnswer,
    addWeakSpot,
    resolveWeakSpot,
    rateFlashcard,
    getDueFlashcardsCount,
    computeReadiness,
    exportJSON,
    importJSON,
    resetAll
  };
})(window);
