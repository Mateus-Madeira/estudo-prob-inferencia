(function () {
  var STORAGE_KEY = 'stat_study_hub_v2';
  var LEGACY_KEY = 'stat_study_hub_v1';

  var defaultState = {
    theme: 'dark',
    discipline: null, // null (home), 'prob1', 'prob', 'inf', 'analise'
    activeTab: 'trail', // 'trail' | 'interpretations' | 'summaries'
    activeModuleByDisc: {
      prob1: 'p1_m1',
      prob: 'p1',
      inf: 'i1',
      analise: 'a1'
    },
    activeStepByModule: {}, // moduleId -> stepIdx (0..steps.length para Fase 2)
    activeExamBooklet: 'cad1',
    optionOrders: {}, // questionId -> [origIdx0, origIdx1, ...]
    answers: {}, // questionId -> { selectedIndex (orig), isCorrect, attempts, timestamp }
    hintsRevealed: {}, // questionId -> number (0..3)
    reviewMode: false
  };

  var VALID_DISCIPLINES = ['prob1', 'prob', 'inf', 'analise'];

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        var legacyRaw = localStorage.getItem(LEGACY_KEY);
        if (legacyRaw) {
          var leg = JSON.parse(legacyRaw);
          var migrated = JSON.parse(JSON.stringify(defaultState));
          migrated.theme = leg.theme === 'light' ? 'light' : 'dark';
          return migrated;
        }
        return JSON.parse(JSON.stringify(defaultState));
      }
      var parsed = JSON.parse(raw);
      return {
        theme: parsed.theme === 'light' ? 'light' : 'dark',
        discipline: VALID_DISCIPLINES.indexOf(parsed.discipline) >= 0 ? parsed.discipline : null,
        activeTab: parsed.activeTab || 'trail',
        activeModuleByDisc: Object.assign({}, defaultState.activeModuleByDisc, parsed.activeModuleByDisc || {}),
        activeStepByModule: parsed.activeStepByModule || {},
        activeExamBooklet: parsed.activeExamBooklet || 'cad1',
        optionOrders: parsed.optionOrders || {},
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
    if (mod.steps && mod.steps.length) {
      mod.steps.forEach(function (step) {
        (step.fixations || []).forEach(function (q) {
          list.push(Object.assign({}, q, {
            kind: 'fixation',
            stepTitle: step.shortTitle || step.title,
            moduleId: mod.id,
            moduleTitle: mod.title
          }));
        });
      });
    } else if (mod.fixations) {
      mod.fixations.forEach(function (q) {
        list.push(Object.assign({}, q, { kind: 'fixation', moduleId: mod.id, moduleTitle: mod.title }));
      });
    }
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

  function computeProgress(qs) {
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

  function getModuleProgress(mod) {
    return computeProgress(getAllQuestionsForModule(mod));
  }

  function getStepProgress(step) {
    return computeProgress((step && step.fixations) || []);
  }

  function getComplexesProgress(mod) {
    var list = [];
    (mod.complexes || []).forEach(function (cx) {
      (cx.checkpoints || []).forEach(function (cp) {
        list.push(cp);
      });
    });
    return computeProgress(list);
  }

  function getDisciplineProgress(discKey) {
    return computeProgress(getAllQuestionsForDiscipline(discKey));
  }

  function getWrongQuestions(discKey) {
    var qs = getAllQuestionsForDiscipline(discKey);
    return qs.filter(function (q) {
      var ans = state.answers[q.id];
      return ans && !ans.isCorrect;
    });
  }

  function getOptionOrder(questionId, numOptions) {
    var saved = state.optionOrders[questionId];
    if (Array.isArray(saved) && saved.length === numOptions) {
      return saved;
    }
    var arr = [];
    for (var i = 0; i < numOptions; i++) arr.push(i);
    return arr;
  }

  function retryAndShuffleQuestion(questionId, numOptions, correctOrigIdx) {
    var prevOrder = getOptionOrder(questionId, numOptions);
    var prevPos = prevOrder.indexOf(correctOrigIdx);
    var arr = [];
    for (var i = 0; i < numOptions; i++) arr.push(i);

    for (var attempt = 0; attempt < 6; attempt++) {
      for (var j = arr.length - 1; j > 0; j--) {
        var k = Math.floor(Math.random() * (j + 1));
        var tmp = arr[j];
        arr[j] = arr[k];
        arr[k] = tmp;
      }
      if (numOptions <= 1 || arr.indexOf(correctOrigIdx) !== prevPos) break;
    }

    state.optionOrders[questionId] = arr;
    delete state.answers[questionId];
    delete state.hintsRevealed[questionId];
    saveState();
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
    getActiveStep: function (moduleId) {
      var val = state.activeStepByModule[moduleId];
      return typeof val === 'number' ? val : 0;
    },
    setActiveStep: function (moduleId, stepIdx) {
      state.activeStepByModule[moduleId] = stepIdx;
      saveState();
    },
    setExamBooklet: function (bookletId) {
      state.activeExamBooklet = bookletId;
      saveState();
    },
    setReviewMode: function (flag) {
      state.reviewMode = Boolean(flag);
      saveState();
    },
    recordAnswer: function (questionId, selectedOrigIndex, isCorrect) {
      var prev = state.answers[questionId];
      state.answers[questionId] = {
        selectedIndex: selectedOrigIndex,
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
    getOptionOrder: getOptionOrder,
    retryAndShuffleQuestion: retryAndShuffleQuestion,
    getModuleProgress: getModuleProgress,
    getStepProgress: getStepProgress,
    getComplexesProgress: getComplexesProgress,
    getDisciplineProgress: getDisciplineProgress,
    getWrongQuestions: getWrongQuestions,
    resetProgress: function () {
      state.answers = {};
      state.hintsRevealed = {};
      state.optionOrders = {};
      state.activeStepByModule = {};
      state.reviewMode = false;
      saveState();
    }
  };
})();
