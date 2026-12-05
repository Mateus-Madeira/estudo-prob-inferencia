(function () {
  var STORAGE_KEY = 'stat_study_hub_v1';

  var defaultState = {
    theme: 'dark',
    discipline: null, // null (home), 'prob', 'inf'
    activeTab: 'trail', // 'trail' | 'interpretations' | 'summaries'
    activeModuleByDisc: {
      prob: 'p1',
      inf: 'i1'
    },
    answers: {}, // questionId -> { selectedIndex, isCorrect, attempts, timestamp }
    hintsRevealed: {}, // questionId -> number (0..3)
    reviewMode: false
  };

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      var parsed = JSON.parse(raw);
      return {
        theme: parsed.theme === 'light' ? 'light' : 'dark',
        discipline: parsed.discipline === 'prob' || parsed.discipline === 'inf' ? parsed.discipline : null,
        activeTab: parsed.activeTab || 'trail',
        activeModuleByDisc: Object.assign({}, defaultState.activeModuleByDisc, parsed.activeModuleByDisc || {}),
        answers: parsed.answers || {},
        hintsRevealed: parsed.hintsRevealed || {},
        reviewMode: Boolean(parsed.reviewMode)
      };
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  var state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignora erro de cota em modo privado
    }
  }

  function getAllQuestionsForModule(mod) {
    var list = [];
    (mod.fixations || []).forEach(function (q) {
      list.push(Object.assign({}, q, { kind: 'fixation', moduleId: mod.id, moduleTitle: mod.title }));
    });
    (mod.complexes || []).forEach(function (cx) {
      (cx.checkpoints || []).forEach(function (cp, idx) {
        list.push(Object.assign({}, cp, {
          kind: 'checkpoint',
          complexTitle: cx.title,
          stepNumber: idx + 1,
          moduleId: mod.id,
          moduleTitle: mod.title
        }));
      });
    });
    return list;
  }

  function getAllQuestionsForDiscipline(discKey) {
    var data = (window.STAT_DATA && window.STAT_DATA[discKey]) || null;
    if (!data) return [];
    var all = [];
    (data.modules || []).forEach(function (mod) {
      all = all.concat(getAllQuestionsForModule(mod));
    });
    if (data.interpretations && data.interpretations.quiz) {
      data.interpretations.quiz.forEach(function (q) {
        all.push(Object.assign({}, q, { kind: 'interpretation', moduleId: 'interp', moduleTitle: 'Conceitos & Interpretações' }));
      });
    }
    return all;
  }

  function getModuleProgress(mod) {
    var qs = getAllQuestionsForModule(mod);
    var total = qs.length;
    var answered = 0;
    var correct = 0;
    qs.forEach(function (q) {
      var ans = state.answers[q.id];
      if (ans) {
        answered += 1;
        if (ans.isCorrect) correct += 1;
      }
    });
    return {
      total: total,
      answered: answered,
      correct: correct,
      percent: total > 0 ? Math.round((correct / total) * 100) : 0
    };
  }

  function getDisciplineProgress(discKey) {
    var qs = getAllQuestionsForDiscipline(discKey);
    var total = qs.length;
    var answered = 0;
    var correct = 0;
    qs.forEach(function (q) {
      var ans = state.answers[q.id];
      if (ans) {
        answered += 1;
        if (ans.isCorrect) correct += 1;
      }
    });
    return {
      total: total,
      answered: answered,
      correct: correct,
      percent: total > 0 ? Math.round((correct / total) * 100) : 0
    };
  }

  function getWrongQuestions(discKey) {
    var qs = getAllQuestionsForDiscipline(discKey);
    return qs.filter(function (q) {
      var ans = state.answers[q.id];
      return ans && !ans.isCorrect;
    });
  }

  window.StatStudy = {
    getState: function () {
      return state;
    },
    setTheme: function (theme) {
      state.theme = theme === 'light' ? 'light' : 'dark';
      saveState();
    },
    setDiscipline: function (disc) {
      state.discipline = disc;
      state.reviewMode = false;
      saveState();
    },
    setTab: function (tab) {
      state.activeTab = tab;
      state.reviewMode = false;
      saveState();
    },
    setActiveModule: function (disc, moduleId) {
      state.activeModuleByDisc[disc] = moduleId;
      state.reviewMode = false;
      saveState();
    },
    setReviewMode: function (flag) {
      state.reviewMode = Boolean(flag);
      saveState();
    },
    recordAnswer: function (questionId, selectedIndex, isCorrect) {
      var prev = state.answers[questionId];
      state.answers[questionId] = {
        selectedIndex: selectedIndex,
        isCorrect: Boolean(isCorrect),
        attempts: (prev ? prev.attempts : 0) + 1,
        timestamp: Date.now()
      };
      saveState();
    },
    revealHint: function (questionId, level) {
      var current = state.hintsRevealed[questionId] || 0;
      if (level > current) {
        state.hintsRevealed[questionId] = level;
        saveState();
      }
    },
    getHintsRevealed: function (questionId) {
      return state.hintsRevealed[questionId] || 0;
    },
    getModuleProgress: getModuleProgress,
    getDisciplineProgress: getDisciplineProgress,
    getWrongQuestions: getWrongQuestions,
    resetProgress: function () {
      state.answers = {};
      state.hintsRevealed = {};
      state.reviewMode = false;
      saveState();
    }
  };
})();
