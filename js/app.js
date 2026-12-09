(function () {
  var appEl = document.getElementById('app');
  var summarySearchQuery = '';
  var examSearchQuery = '';

  function renderMath(root) {
    if (typeof window.renderMathInElement === 'function' && root) {
      window.renderMathInElement(root, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function applyThemeAndDisc(st) {
    document.documentElement.setAttribute('data-theme', st.theme);
    if (st.discipline) {
      document.documentElement.setAttribute('data-discipline', st.discipline);
    } else {
      document.documentElement.removeAttribute('data-discipline');
    }
  }

  function renderTopbar(st) {
    var wrongCount = st.discipline ? window.StatStudy.getWrongQuestions(st.discipline).length : 0;
    return (
      '<header class="topbar">' +
        '<div class="topbar-inner">' +
          '<button class="brand-btn" data-action="go-home">' +
            '<span class="brand-badge">Σ</span>' +
            '<div>' +
              '<div class="brand-title">Hub de Estudo Estatístico & Matemático</div>' +
              '<div class="brand-sub">UFPR · Probabilidade 1 & 2 · Inferência · Análise na Reta</div>' +
            '</div>' +
          '</button>' +
          '<div class="topbar-actions">' +
            '<div class="disc-switcher">' +
              '<button class="disc-pill ' + (st.discipline === 'prob1' ? 'active' : '') + '" data-disc="prob1">Prob 1</button>' +
              '<button class="disc-pill ' + (st.discipline === 'prob' ? 'active' : '') + '" data-disc="prob">Prob 2</button>' +
              '<button class="disc-pill ' + (st.discipline === 'inf' ? 'active' : '') + '" data-disc="inf">Inferência</button>' +
              '<button class="disc-pill ' + (st.discipline === 'analise' ? 'active' : '') + '" data-disc="analise">Análise na Reta</button>' +
            '</div>' +
            (st.discipline
              ? '<button class="btn ' + (st.reviewMode ? 'btn-danger-soft' : '') + '" data-action="toggle-review">' +
                  'Revisar erros' + (wrongCount > 0 ? ' <span class="badge badge-danger">' + wrongCount + '</span>' : '') +
                '</button>'
              : '') +
            '<button class="btn" data-action="toggle-theme" title="Alternar tema claro/escuro">' +
              (st.theme === 'dark' ? '☀ Tema Claro' : '🌙 Tema Escuro') +
            '</button>' +
          '</div>' +
        '</div>' +
      '</header>'
    );
  }

  function renderHome(st) {
    var configs = [
      { key: 'prob1', cardClass: 'prob1-card', accentVar: 'var(--prob1-accent)', softVar: 'var(--prob1-soft)', cta: 'Estudar Probabilidade 1 →' },
      { key: 'prob', cardClass: 'prob-card', accentVar: 'var(--prob-accent)', softVar: 'var(--prob-soft)', cta: 'Estudar Probabilidade 2 →' },
      { key: 'inf', cardClass: 'inf-card', accentVar: 'var(--inf-accent)', softVar: 'var(--inf-soft)', cta: 'Estudar Inferência →' },
      { key: 'analise', cardClass: 'analise-card', accentVar: 'var(--analise-accent)', softVar: 'var(--analise-soft)', cta: 'Estudar Análise na Reta →' }
    ];

    var cardsHtml = configs.map(function (cfg) {
      var data = window.STAT_DATA && window.STAT_DATA[cfg.key];
      if (!data) return '';
      var prog = window.StatStudy.getDisciplineProgress(cfg.key);
      return (
        '<section class="disc-card ' + cfg.cardClass + '">' +
          '<div class="disc-meta">' +
            '<span class="badge" style="color:' + cfg.accentVar + '; background:' + cfg.softVar + '">' + data.code + '</span>' +
            '<span class="badge">' + data.modules.length + ' Módulos</span>' +
            '<span class="badge">+ Conceitos & Interpretações</span>' +
          '</div>' +
          '<h2>' + data.title + '</h2>' +
          '<p>' + data.subtitle + '</p>' +
          '<div class="progress-wrap">' +
            '<div class="progress-label"><span>Progresso</span><span>' + prog.correct + '/' + prog.total + ' (' + prog.percent + '%)</span></div>' +
            '<div class="progress-bar"><div class="progress-fill" style="width:' + prog.percent + '%; background:' + cfg.accentVar + '"></div></div>' +
          '</div>' +
          '<button class="btn btn-primary" style="background:' + cfg.accentVar + '" data-choose-disc="' + cfg.key + '">' + cfg.cta + '</button>' +
        '</section>'
      );
    }).join('');

    return (
      '<main class="home-container">' +
        '<div class="home-hero">' +
          '<span class="badge badge-accent">Aprendizado em Degraus · Múltipla Escolha · Resumos</span>' +
          '<h1>Escolha o que você quer estudar agora</h1>' +
          '<p>Cada módulo avança em degraus progressivos: micro-conceito com exemplo guiado, aquecimento mecânico, aplicação e, por fim, desafios complexos passo a passo.</p>' +
        '</div>' +
        '<div class="home-grid">' +
          cardsHtml +
        '</div>' +
      '</main>'
    );
  }

  function formatStepItem(rawHtml, index) {
    var str = String(rawHtml || '').trim();
    var heading = '';
    var body = str;

    var strongLead = str.match(/^<strong>\s*([\s\S]*?)<\/strong>(\s*:)?\s*/i);
    if (strongLead) {
      var rawInner = strongLead[1].trim();
      var hasColon = /:\s*$/.test(rawInner) || Boolean(strongLead[2]);
      var cleanInner = rawInner.replace(/:\s*$/, '').trim();
      if (/^Passo\s+\d+\b/i.test(cleanInner)) {
        var rest = cleanInner.replace(/^Passo\s+\d+\s*/i, '').trim();
        heading = (rest.charAt(0) === '(' && rest.charAt(rest.length - 1) === ')')
          ? rest.slice(1, -1).trim()
          : rest;
        body = str.slice(strongLead[0].length).trim();
      } else if (hasColon && cleanInner.length >= 2 && cleanInner.length <= 100) {
        heading = cleanInner;
        body = str.slice(strongLead[0].length).trim();
      }
    } else {
      var plainPasso = str.match(/^Passo\s+\d+\s*:\s*/i);
      if (plainPasso) {
        body = str.slice(plainPasso[0].length).trim();
      }
    }

    return (
      '<li class="step-item">' +
        '<span class="step-num">' + (index + 1) + '</span>' +
        '<div class="step-content">' +
          (heading ? '<div class="step-heading">' + heading + '</div>' : '') +
          '<div class="step-text">' + body + '</div>' +
        '</div>' +
      '</li>'
    );
  }

  function formatWorkedExample(html) {
    if (!html) return '';
    return String(html).replace(
      /<p>\s*<strong>\s*Passo\s+(\d+)([\s\S]*?)<\/strong>\s*:?\s*([\s\S]*?)<\/p>/gi,
      function (_, num, restStrong, body) {
        var rawTitle = String(restStrong || '').trim().replace(/:\s*$/, '').trim();
        var title = (rawTitle.charAt(0) === '(' && rawTitle.charAt(rawTitle.length - 1) === ')')
          ? rawTitle.slice(1, -1).trim()
          : rawTitle;
        return (
          '<div class="worked-step">' +
            '<span class="worked-step-badge">' + num + '</span>' +
            '<div class="worked-step-body">' +
              (title ? '<div class="worked-step-title">' + title + '</div>' : '') +
              '<div class="worked-step-text">' + body.trim() + '</div>' +
            '</div>' +
          '</div>'
        );
      }
    );
  }

  function renderSolutionHtml(explanation) {
    if (!explanation) return '';
    if (typeof explanation === 'string') {
      return '<div>' + explanation + '</div>';
    }
    var stepsHtml = (explanation.steps || []).map(function (s, idx) {
      return formatStepItem(s, idx);
    }).join('');
    return (
      '<div class="solution-blocks">' +
        (explanation.idea
          ? '<div class="solution-section solution-idea">' +
              '<div class="solution-section-title">💡 Ideia-chave</div>' +
              '<div class="solution-section-body">' + explanation.idea + '</div>' +
            '</div>'
          : '') +
        (stepsHtml
          ? '<div class="solution-section solution-steps-card">' +
              '<div class="solution-section-title">📝 Passo a passo</div>' +
              '<ol class="solution-steps">' + stepsHtml + '</ol>' +
            '</div>'
          : '') +
        (explanation.pitfalls
          ? '<div class="solution-section solution-pitfalls">' +
              '<div class="solution-section-title">⚠️ Atenção às pegadinhas</div>' +
              '<div class="solution-section-body">' + explanation.pitfalls + '</div>' +
            '</div>'
          : '') +
        (explanation.shortcut
          ? '<div class="solution-section solution-shortcut">' +
              '<div class="solution-section-title">⚡ Atalho de Velocidade</div>' +
              '<div class="solution-section-body">' + explanation.shortcut + '</div>' +
            '</div>'
          : '') +
      '</div>'
    );
  }

  function renderLevelBadge(q, opts) {
    if (opts && opts.level === 3) {
      return '<span class="badge badge-level-3">Nível 3 · Desafio</span>';
    }
    if (q.level === 1) {
      return '<span class="badge badge-level-1">Nível 1 · Aquecimento</span>';
    }
    if (q.level === 2) {
      return '<span class="badge badge-level-2">Nível 2 · Aplicação</span>';
    }
    return '';
  }

  function renderQuestionCard(q, st, opts) {
    var optionsCfg = opts || {};
    var ans = st.answers[q.id];
    var letters = ['A', 'B', 'C', 'D', 'E'];
    var order = window.StatStudy.getOptionOrder(q.id, q.options.length);
    var revealedHints = window.StatStudy.getHintsRevealed(q.id);
    var hintsHtml = '';

    if (q.hints && q.hints.length > 0) {
      var isTwoHints = q.hints.length <= 2;
      var hintBtns = q.hints.map(function (_, idx) {
        var lvl = idx + 1;
        var label = isTwoHints
          ? (lvl === 1 ? 'Dica 1: Como começar' : 'Dica 2: Montagem')
          : (lvl === 1 ? 'Dica 1: Como sair' : (lvl === 2 ? 'Dica 2: Fórmula/Teorema' : 'Dica 3: Passo-chave'));
        var disabled = revealedHints >= lvl ? 'disabled' : '';
        return '<button class="btn btn-sm" data-hint-q="' + q.id + '" data-hint-lvl="' + lvl + '" ' + disabled + '>' +
          (revealedHints >= lvl ? '✓ ' + label : '💡 ' + label) +
        '</button>';
      }).join('');

      var revealedBoxes = '';
      for (var i = 0; i < Math.min(revealedHints, q.hints.length); i++) {
        revealedBoxes +=
          '<div class="hint-box">' +
            '<div class="hint-level-label">Dica ' + (i + 1) + '</div>' +
            '<div>' + q.hints[i] + '</div>' +
          '</div>';
      }
      hintsHtml = '<div class="hints-bar">' + hintBtns + '</div>' + revealedBoxes;
    }

    var optionsHtml = order.map(function (origIdx, displayIdx) {
      var optText = q.options[origIdx];
      var cls = 'option-btn';
      if (ans) {
        if (origIdx === ans.selectedIndex && ans.isCorrect) cls += ' selected-correct';
        else if (origIdx === ans.selectedIndex && !ans.isCorrect) cls += ' selected-wrong';
        else if (origIdx === q.correctIndex && !ans.isCorrect) cls += ' reveal-correct';
      }
      return (
        '<button class="' + cls + '" data-answer-q="' + q.id + '" data-opt-orig="' + origIdx + '" data-correct-orig="' + q.correctIndex + '">' +
          '<span class="option-letter">' + letters[displayIdx] + '</span>' +
          '<span class="option-text">' + optText + '</span>' +
        '</button>'
      );
    }).join('');

    var feedbackHtml = '';
    if (ans) {
      feedbackHtml =
        '<div class="feedback-box ' + (ans.isCorrect ? 'correct' : 'wrong') + '">' +
          '<div class="feedback-title">' + (ans.isCorrect ? '✓ Resposta correta!' : '✕ Não foi dessa vez — veja a resolução:') + '</div>' +
          renderSolutionHtml(q.explanation) +
          '<div class="feedback-actions">' +
            '<button class="btn btn-sm" data-retry-q="' + q.id + '" data-opt-count="' + q.options.length + '" data-correct-orig="' + q.correctIndex + '">🔄 Refazer / Embaralhar</button>' +
          '</div>' +
        '</div>';
    }

    var cardClasses = ['question-card'];
    if (optionsCfg.isFixation) cardClasses.push('is-fixation');
    if (optionsCfg.isNestedCheckpoint) cardClasses.push('is-nested');

    return (
      '<div class="' + cardClasses.join(' ') + '">' +
        '<div class="question-header">' +
          '<div style="display:flex; gap:0.4rem; flex-wrap:wrap; align-items:center;">' +
            renderLevelBadge(q, optionsCfg) +
            '<span class="badge badge-accent">' + (optionsCfg.badge || q.source || 'Exercício') + '</span>' +
          '</div>' +
          (ans
            ? (ans.isCorrect
                ? '<span class="badge badge-success">Concluída</span>'
                : '<span class="badge badge-danger">Revisar</span>')
            : '<span class="badge">Pendente</span>') +
        '</div>' +
        '<div class="question-prompt">' + q.prompt + '</div>' +
        hintsHtml +
        '<div class="options-list">' + optionsHtml + '</div>' +
        feedbackHtml +
      '</div>'
    );
  }

  function renderTrailTab(discData, st) {
    var modules = discData.modules;
    var activeId = st.activeModuleByDisc[discData.key] || modules[0].id;
    var activeModIdx = modules.findIndex(function (m) { return m.id === activeId; });
    if (activeModIdx < 0) activeModIdx = 0;
    var activeMod = modules[activeModIdx];

    var sidebarItems = modules.map(function (m, idx) {
      var prog = window.StatStudy.getModuleProgress(m);
      var activeCls = m.id === activeMod.id ? 'active' : '';
      return (
        '<button class="module-nav-item ' + activeCls + '" data-select-mod="' + m.id + '">' +
          '<div class="module-nav-top">' +
            '<span>' + (idx + 1) + '. ' + m.title + '</span>' +
            '<span class="badge ' + (prog.percent === 100 ? 'badge-success' : '') + '">' + prog.correct + '/' + prog.total + '</span>' +
          '</div>' +
          '<div class="module-nav-sub">' + m.listRef + '</div>' +
        '</button>'
      );
    }).join('');

    var steps = activeMod.steps || [];
    var totalStepperCount = steps.length + 1; // degraus + Fase 2
    var activeStepIdx = window.StatStudy.getActiveStep(activeMod.id);
    if (activeStepIdx < 0 || activeStepIdx >= totalStepperCount) {
      activeStepIdx = 0;
    }

    var stepperPillsHtml = steps.map(function (step, idx) {
      var sProg = window.StatStudy.getStepProgress(step);
      var isAct = activeStepIdx === idx;
      var isDone = sProg.total > 0 && sProg.correct === sProg.total;
      return (
        '<button class="stepper-pill ' + (isAct ? 'active' : '') + ' ' + (isDone ? 'is-complete' : '') + '" data-select-step="' + idx + '">' +
          '<div class="stepper-pill-title">' +
            '<span class="stepper-pill-kicker">Degrau ' + (idx + 1) + '</span>' +
            '<span>' + (step.shortTitle || step.title) + '</span>' +
          '</div>' +
          '<span class="badge ' + (isDone ? 'badge-success' : '') + '">' + sProg.correct + '/' + sProg.total + '</span>' +
        '</button>'
      );
    }).join('');

    var cxProg = window.StatStudy.getComplexesProgress(activeMod);
    var cxDone = cxProg.total > 0 && cxProg.correct === cxProg.total;
    stepperPillsHtml +=
      '<button class="stepper-pill ' + (activeStepIdx === steps.length ? 'active' : '') + ' ' + (cxDone ? 'is-complete' : '') + '" data-select-step="' + steps.length + '">' +
        '<div class="stepper-pill-title">' +
          '<span class="stepper-pill-kicker">Fase 2</span>' +
          '<span>🔥 Desafios Complexos</span>' +
        '</div>' +
        '<span class="badge ' + (cxDone ? 'badge-success' : '') + '">' + cxProg.correct + '/' + cxProg.total + '</span>' +
      '</button>';

    var stepContentHtml = '';
    if (activeStepIdx < steps.length) {
      var curStep = steps[activeStepIdx];
      var concept = curStep.concept || {};
      var conceptHtml =
        '<article class="concept-card">' +
          '<h3>' + (curStep.title || ('Degrau ' + (activeStepIdx + 1))) + '</h3>' +
          '<div class="concept-body">' + (concept.body || '') + '</div>' +
          (concept.intuition ? '<div class="callout callout-info"><strong>Intuição</strong>' + concept.intuition + '</div>' : '') +
          (concept.warning ? '<div class="callout callout-warn"><strong>Cuidado de Prova</strong>' + concept.warning + '</div>' : '') +
          (concept.shortcut ? '<div class="callout callout-shortcut"><strong>⚡ Atalho de Prova</strong>' + concept.shortcut + '</div>' : '') +
        '</article>';

      var vizSlot = curStep.visualizer ? '<div id="module-visualizer-slot"></div>' : '';

      var exampleHtml = curStep.example
        ? '<div class="example-box">' +
            '<div class="example-box-header">🧭 ' + (curStep.example.title || 'Exemplo Guiado (antes de tentar)') + '</div>' +
            '<div class="example-box-body">' + formatWorkedExample(curStep.example.body) + '</div>' +
          '</div>'
        : '';

      var fixationsHtml = (curStep.fixations || []).map(function (fx, fIdx) {
        return renderQuestionCard(fx, st, {
          isFixation: true,
          badge: (fx.source || ('Fixação ' + (fIdx + 1)))
        });
      }).join('');

      stepContentHtml =
        '<div class="phase-divider"><span>Degrau ' + (activeStepIdx + 1) + ' de ' + steps.length + ' · Conteúdo → Exemplo → Fixação</span></div>' +
        conceptHtml +
        vizSlot +
        exampleHtml +
        fixationsHtml;
    } else {
      var complexesHtml = (activeMod.complexes || []).map(function (cx) {
        var cpHtml = cx.checkpoints.map(function (cp, idx) {
          var ans = st.answers[cp.id];
          var doneCls = ans && ans.isCorrect ? 'is-done' : '';
          return (
            '<div class="checkpoint-step ' + doneCls + '">' +
              '<div class="checkpoint-dot">' + (idx + 1) + '</div>' +
              '<strong>' + cp.title + '</strong>' +
              renderQuestionCard(cp, st, { level: 3, badge: 'Etapa ' + (idx + 1) + ' de ' + cx.checkpoints.length, isNestedCheckpoint: true }) +
            '</div>'
          );
        }).join('');

        return (
          '<section class="complex-card">' +
            '<div class="question-header">' +
              '<h3 style="margin:0">' + cx.title + '</h3>' +
              '<span class="badge badge-accent">' + cx.represents + '</span>' +
            '</div>' +
            '<div class="complex-statement">' +
              '<div class="complex-statement-kicker">📋 Enunciado do Desafio</div>' +
              '<div>' + cx.statement + '</div>' +
            '</div>' +
            '<div class="checkpoints-timeline">' + cpHtml + '</div>' +
          '</section>'
        );
      }).join('');

      stepContentHtml =
        '<div class="phase-divider"><span>Fase 2 · Exercícios Complexos (Guia Passo a Passo)</span></div>' +
        complexesHtml;
    }

    var prevBtn = activeStepIdx > 0
      ? '<button class="btn" data-select-step="' + (activeStepIdx - 1) + '">← Degrau anterior</button>'
      : '<span></span>';

    var nextBtn = '';
    if (activeStepIdx < steps.length - 1) {
      nextBtn = '<button class="btn btn-primary" data-select-step="' + (activeStepIdx + 1) + '">Próximo degrau →</button>';
    } else if (activeStepIdx === steps.length - 1) {
      nextBtn = '<button class="btn btn-primary" data-select-step="' + steps.length + '">Avançar para Fase 2: Desafios →</button>';
    } else if (activeModIdx < modules.length - 1) {
      nextBtn = '<button class="btn btn-primary" data-select-mod="' + modules[activeModIdx + 1].id + '">Próximo Módulo →</button>';
    }

    var modProg = window.StatStudy.getModuleProgress(activeMod);

    return (
      '<div class="trail-layout">' +
        '<aside class="module-sidebar">' +
          '<div class="sidebar-heading">Módulos · ' + discData.code + '</div>' +
          sidebarItems +
        '</aside>' +
        '<div class="module-main">' +
          '<section class="module-header">' +
            '<div class="question-header">' +
              '<span class="badge badge-accent">' + activeMod.listRef + '</span>' +
              '<span class="badge">' + modProg.correct + '/' + modProg.total + ' acertos (' + modProg.percent + '%)</span>' +
            '</div>' +
            '<h2>' + activeMod.title + '</h2>' +
            '<p>' + activeMod.description + '</p>' +
          '</section>' +
          '<div class="stepper-bar">' + stepperPillsHtml + '</div>' +
          stepContentHtml +
          '<div class="stepper-footer">' + prevBtn + nextBtn + '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderInterpretationsTab(discData, st) {
    var interp = discData.interpretations;
    var tableRows = interp.cards.map(function (c) {
      return (
        '<tr>' +
          '<td><strong>' + c.title + '</strong><div style="margin-top:0.25rem"><span class="badge">' + (c.topic || '') + '</span></div></td>' +
          '<td>' + c.meaning + '</td>' +
          '<td>' + c.goodModel + '</td>' +
          '<td>' + c.badTrap + '</td>' +
        '</tr>'
      );
    }).join('');

    var cardsHtml = interp.cards.map(function (c) {
      return (
        '<article class="interp-card">' +
          '<div class="question-header">' +
            '<h3>' + c.title + '</h3>' +
            '<span class="badge">' + (c.topic || '') + '</span>' +
          '</div>' +
          '<div class="interp-meaning">' + c.meaning + '</div>' +
          '<div class="interp-good">' +
            '<div class="interp-label">✓ Como escrever na prova</div>' +
            '<div class="interp-body">' + c.goodModel + '</div>' +
          '</div>' +
          '<div class="interp-bad">' +
            '<div class="interp-label">✕ Pegadinha (NÃO escreva)</div>' +
            '<div class="interp-body">' + c.badTrap + '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    var quizHtml = interp.quiz.map(function (q, idx) {
      return renderQuestionCard(q, st, { isFixation: true, badge: 'Interpretação ' + (idx + 1) + ' · ' + q.source });
    }).join('');

    return (
      '<div style="display:flex; flex-direction:column; gap:1.4rem;">' +
        '<section class="module-header">' +
          '<span class="badge badge-accent">' + discData.code + ' · ' + discData.title + '</span>' +
          '<h2>Conceitos & Interpretações</h2>' +
          '<p>Tabela comparativa, guia do que cada conceito significa na prática, modelos prontos de resposta e as pegadinhas mais comuns.</p>' +
        '</section>' +
        '<div class="phase-divider"><span>Tabela Resumo · Conceitos & Interpretações</span></div>' +
        '<div class="summary-table-wrap"><table class="summary-table">' +
          '<thead><tr><th>Conceito</th><th>O que significa</th><th>Como interpretar / escrever</th><th>Erro clássico a evitar</th></tr></thead>' +
          '<tbody>' + tableRows + '</tbody>' +
        '</table></div>' +
        '<div class="phase-divider"><span>Detalhamento por Tema</span></div>' +
        '<div class="cards-grid">' + cardsHtml + '</div>' +
        '<div class="phase-divider"><span>Mini-Quiz · Treino Puro de Interpretações</span></div>' +
        '<div style="display:flex; flex-direction:column; gap:1rem;">' + quizHtml + '</div>' +
      '</div>'
    );
  }

  function renderSummariesTab(discData) {
    var sum = discData.summaries;
    var q = summarySearchQuery.trim().toLowerCase();

    var treeRows = sum.decisionTree.filter(function (row) {
      return !q || row.question.toLowerCase().includes(q) || row.answer.toLowerCase().includes(q);
    }).map(function (row) {
      return '<tr><td><strong>' + row.question + '</strong></td><td>' + row.answer + '</td></tr>';
    }).join('');

    var shortcutsHtml = '';
    if (sum.shortcuts && sum.shortcuts.length) {
      var filteredShortcuts = sum.shortcuts.filter(function (s) {
        return !q ||
          (s.title && s.title.toLowerCase().includes(q)) ||
          (s.trigger && s.trigger.toLowerCase().includes(q)) ||
          (s.trick && s.trick.toLowerCase().includes(q)) ||
          (s.example && s.example.toLowerCase().includes(q));
      });
      shortcutsHtml =
        '<div class="phase-divider"><span>⚡ Atalhos de Velocidade & Truques de Prova</span></div>' +
        (filteredShortcuts.length
          ? '<div class="shortcuts-grid">' +
              filteredShortcuts.map(function (s) {
                return (
                  '<article class="shortcut-card">' +
                    '<h4>' + s.title + '</h4>' +
                    '<div class="shortcut-trigger"><strong>Quando usar:</strong> ' + s.trigger + '</div>' +
                    '<div class="shortcut-trick">' + s.trick + '</div>' +
                    (s.example ? '<div class="shortcut-example"><strong>Exemplo relâmpago:</strong> ' + s.example + '</div>' : '') +
                  '</article>'
                );
              }).join('') +
            '</div>'
          : '<div class="callout">Nenhum atalho encontrado para esse filtro.</div>');
    }

    var cardsHtml = '';
    if (sum.cards) {
      cardsHtml = '<div class="cards-grid">' + sum.cards.filter(function (c) {
        return !q || c.title.toLowerCase().includes(q) || c.body.toLowerCase().includes(q);
      }).map(function (c) {
        return '<article class="concept-card"><h3>' + c.title + '</h3><div>' + c.body + '</div></article>';
      }).join('') + '</div>';
    }

    var extraTables = '';
    if (sum.distributionsTable) {
      var distRows = sum.distributionsTable.filter(function (r) {
        return !q || r.name.toLowerCase().includes(q);
      }).map(function (r) {
        return '<tr><td>' + r.name + '</td><td>' + r.support + '</td><td>' + r.mean + '</td><td>' + r.variance + '</td><td>' + r.cf + '</td></tr>';
      }).join('');
      extraTables =
        '<div class="phase-divider"><span>Tabela Mestra de Distribuições (Prob 2)</span></div>' +
        '<div class="summary-table-wrap"><table class="summary-table">' +
          '<thead><tr><th>Distribuição</th><th>Suporte</th><th>E[X]</th><th>Var(X)</th><th>Função Característica φ(t)</th></tr></thead>' +
          '<tbody>' + distRows + '</tbody>' +
        '</table></div>';
    }

    if (sum.icTable && sum.emvTable) {
      var icRows = sum.icTable.map(function (r) {
        return '<tr><td>' + r.target + '</td><td>' + r.pivotal + '</td><td>' + r.formula + '</td></tr>';
      }).join('');
      var emvRows = sum.emvTable.map(function (r) {
        return '<tr><td>' + r.dist + '</td><td>' + r.emv + '</td><td>' + r.fisher + '</td><td>' + r.asymp + '</td></tr>';
      }).join('');
      extraTables +=
        '<div class="phase-divider"><span>Tabela de Pivotais & Intervalos de Confiança</span></div>' +
        '<div class="summary-table-wrap"><table class="summary-table">' +
          '<thead><tr><th>Parâmetro</th><th>Quantidade Pivotal</th><th>Fórmula do IC / n</th></tr></thead>' +
          '<tbody>' + icRows + '</tbody>' +
        '</table></div>' +
        '<div class="phase-divider"><span>Tabela de EMV & Informação de Fisher</span></div>' +
        '<div class="summary-table-wrap"><table class="summary-table">' +
          '<thead><tr><th>Distribuição</th><th>EMV</th><th>Informação de Fisher I(θ)</th><th>Dist. Assintótica do EMV</th></tr></thead>' +
          '<tbody>' + emvRows + '</tbody>' +
        '</table></div>';
    }

    if (sum.customTables && sum.customTables.length) {
      sum.customTables.forEach(function (tbl) {
        var headersHtml = (tbl.headers || []).map(function (h) { return '<th>' + h + '</th>'; }).join('');
        var filteredRows = (tbl.rows || []).filter(function (row) {
          return !q || row.some(function (cell) { return String(cell).toLowerCase().includes(q); });
        });
        var rowsHtml = filteredRows.length
          ? filteredRows.map(function (row) {
              return '<tr>' + row.map(function (cell) { return '<td>' + cell + '</td>'; }).join('') + '</tr>';
            }).join('')
          : '<tr><td colspan="' + (tbl.headers ? tbl.headers.length : 1) + '">Nenhum item encontrado para esse filtro.</td></tr>';
        extraTables +=
          '<div class="phase-divider"><span>' + tbl.title + '</span></div>' +
          '<div class="summary-table-wrap"><table class="summary-table">' +
            '<thead><tr>' + headersHtml + '</tr></thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table></div>';
      });
    }

    return (
      '<div style="display:flex; flex-direction:column; gap:1.3rem;">' +
        '<section class="module-header">' +
          '<span class="badge badge-accent">Consulta Rápida</span>' +
          '<h2>Resumos Rápidos · ' + discData.title + '</h2>' +
          '<p>Árvore de decisão "qual ferramenta usar", fórmulas-chave e tabelas mestras para revisão pré-prova.</p>' +
        '</section>' +
        '<div class="search-row">' +
          '<input id="summary-search" class="search-input" type="text" placeholder="Filtrar resumos (ex: Bayes, Slutsky, Wald, Taylor, Riemann...)" value="' + escapeHtml(summarySearchQuery) + '" />' +
        '</div>' +
        '<div class="phase-divider"><span>Árvore de Decisão Rápida</span></div>' +
        '<div class="summary-table-wrap"><table class="summary-table">' +
          '<thead><tr><th>Situação na Prova</th><th>Ferramenta / Caminho</th></tr></thead>' +
          '<tbody>' + (treeRows || '<tr><td colspan="2">Nenhum item encontrado para esse filtro.</td></tr>') + '</tbody>' +
        '</table></div>' +
        shortcutsHtml +
        cardsHtml +
        extraTables +
      '</div>'
    );
  }

  function renderTheoryCardHtml(t) {
    if (!t) return '';
    return (
      '<div class="theory-drawer-card" data-theory-card="' + t.id + '">' +
        '<div class="theory-drawer-head">' +
          '<strong>' + t.label + '</strong>' +
          '<span class="badge badge-accent">' + (t.category || 'Teoria') + '</span>' +
        '</div>' +
        '<div class="theory-drawer-row"><strong>Fórmula / Definição:</strong> ' + t.formula + '</div>' +
        '<div class="theory-drawer-row"><strong>Condições exigidas:</strong> ' + t.conditions + '</div>' +
        '<div class="theory-drawer-tip"><strong>💡 Como aplicar aqui:</strong> ' + t.tip + '</div>' +
      '</div>'
    );
  }

  function renderExamsTab(discData, st) {
    var data = discData.solvedExams;
    var booklets = data.booklets || [];
    var theoryBank = data.theoryBank || {};
    var activeId = st.activeExamBooklet || (booklets[0] && booklets[0].id);
    var booklet = booklets.find(function (b) { return b.id === activeId; }) || booklets[0];
    var q = examSearchQuery.trim().toLowerCase();

    var switcherHtml =
      '<div class="booklet-switcher">' +
        booklets.map(function (b) {
          var cls = b.id === booklet.id ? 'booklet-pill active' : 'booklet-pill';
          return '<button class="' + cls + '" data-select-booklet="' + b.id + '">' + b.shortTitle + '</button>';
        }).join('') +
      '</div>';

    var questionsHtml = (booklet.questions || []).map(function (qu) {
      var filteredItems = (qu.items || []).filter(function (it) {
        if (!q) return true;
        var hay = (qu.title + ' ' + qu.statement + ' ' + it.label + ' ' + it.prompt + ' ' + (it.finalAnswer || '')).toLowerCase();
        var thHit = (it.theoryIds || []).some(function (tid) {
          var t = theoryBank[tid];
          return t && t.label.toLowerCase().includes(q);
        });
        return hay.includes(q) || thHit;
      });
      if (!filteredItems.length) return '';

      var itemsHtml = filteredItems.map(function (it) {
        var bulletsHtml = (it.theoryIds || []).map(function (tid) {
          var t = theoryBank[tid];
          if (!t) return '';
          return (
            '<button type="button" class="theory-bullet-btn" data-theory-item="' + it.id + '" data-theory-id="' + tid + '">' +
              '<span class="theory-bullet-dot">•</span>' +
              '<span>' + t.label + '</span>' +
            '</button>'
          );
        }).join('');

        var allTheoryHtml = (it.theoryIds || []).map(function (tid) {
          return renderTheoryCardHtml(theoryBank[tid]);
        }).join('');

        return (
          '<article class="exam-item-card" id="exam-item-' + it.id + '">' +
            '<div class="question-header">' +
              '<span class="badge badge-accent">' + it.label + '</span>' +
              '<div class="exam-item-actions">' +
                ((it.theoryIds && it.theoryIds.length > 1)
                  ? '<button type="button" class="btn btn-sm" data-theory-all="' + it.id + '">📚 Abrir toda a teoria</button>'
                  : '') +
                '<button type="button" class="btn btn-sm btn-primary exam-solution-toggle" data-toggle-sol="' + it.id + '">👁️ Ver Resolução Passo a Passo</button>' +
              '</div>' +
            '</div>' +
            '<div class="exam-item-prompt">' + it.prompt + '</div>' +
            '<div class="theory-strip">' +
              '<div class="theory-strip-label">🎯 Teoria necessária para responder (clique nos bullets):</div>' +
              '<div class="theory-bullets">' + bulletsHtml + '</div>' +
              '<div class="theory-drawer" data-theory-drawer="' + it.id + '" hidden>' + allTheoryHtml + '</div>' +
            '</div>' +
            '<div class="exam-solution-panel" data-sol-panel="' + it.id + '" hidden>' +
              (it.finalAnswer
                ? '<div class="solution-final-answer"><strong>✅ Resposta / Conclusão Final:</strong> ' + it.finalAnswer + '</div>'
                : '') +
              renderSolutionHtml(it.explanation) +
              (it.svg || '') +
            '</div>' +
          '</article>'
        );
      }).join('');

      return (
        '<section class="exam-question-group">' +
          '<div class="question-header">' +
            '<h3 style="margin:0">' + qu.number + ' · ' + qu.title + '</h3>' +
            '<span class="badge">' + filteredItems.length + (filteredItems.length === 1 ? ' item' : ' itens') + '</span>' +
          '</div>' +
          '<div class="complex-statement">' +
            '<div class="complex-statement-kicker">📄 Enunciado Base</div>' +
            '<div>' + qu.statement + '</div>' +
          '</div>' +
          '<div class="exam-items-list">' + itemsHtml + '</div>' +
        '</section>'
      );
    }).join('');

    return (
      '<div style="display:flex; flex-direction:column; gap:1.3rem;">' +
        '<section class="module-header">' +
          '<span class="badge badge-accent">' + discData.code + ' · Resoluções Comentadas & Teoria Interativa</span>' +
          '<h2>' + booklet.title + '</h2>' +
          '<p>' + booklet.subtitle + '</p>' +
        '</section>' +
        switcherHtml +
        '<div class="exams-toolbar">' +
          '<input id="exam-search" class="search-input" type="text" placeholder="Filtrar questão ou teoria (ex: Lognormal, TRV, Pareto, Chebyshev, Escore...)" value="' + escapeHtml(examSearchQuery) + '" />' +
          '<div class="exams-toolbar-btns">' +
            '<button type="button" class="btn btn-sm" data-exams-expand-all>Expandir todas as resoluções</button>' +
            '<button type="button" class="btn btn-sm" data-exams-collapse-all>Recolher todas</button>' +
          '</div>' +
        '</div>' +
        (questionsHtml || '<div class="empty-state"><h3>Nenhum item encontrado</h3><p>Tente limpar o filtro de busca acima.</p></div>') +
      '</div>'
    );
  }

  function renderReviewView(discData, st) {
    var wrong = window.StatStudy.getWrongQuestions(discData.key);
    var body = '';
    if (wrong.length === 0) {
      body =
        '<div class="empty-state">' +
          '<h3>Tudo limpo por aqui!</h3>' +
          '<p>Você não tem nenhuma questão marcada como errada em ' + discData.title + '.</p>' +
          '<button class="btn btn-primary" data-action="exit-review">Voltar para a Trilha</button>' +
        '</div>';
    } else {
      body = '<div style="display:flex; flex-direction:column; gap:1rem;">' +
        wrong.map(function (q) {
          var badge = q.moduleTitle + (q.complexTitle ? ' · Etapa ' + q.stepNumber : (q.stepTitle ? ' · ' + q.stepTitle : ''));
          return renderQuestionCard(q, st, { isFixation: true, badge: badge });
        }).join('') +
      '</div>';
    }

    return (
      '<div class="review-banner">' +
        '<div>' +
          '<strong>Modo Revisão de Erros — ' + discData.title + '</strong>' +
          '<div style="font-size:0.86rem; color:var(--text-muted)">Ao acertar uma questão aqui, ela sai automaticamente da revisão.</div>' +
        '</div>' +
        '<button class="btn" data-action="exit-review">← Voltar à matéria</button>' +
      '</div>' +
      body
    );
  }

  function renderApp() {
    var st = window.StatStudy.getState();
    applyThemeAndDisc(st);

    var html = renderTopbar(st);

    if (!st.discipline) {
      html += renderHome(st);
    } else {
      var discData = window.STAT_DATA[st.discipline];
      html += '<main class="workspace">';

      if (st.reviewMode) {
        html += renderReviewView(discData, st);
      } else {
        html +=
          '<nav class="tabs-bar">' +
            '<button class="tab-btn ' + (st.activeTab === 'trail' ? 'active' : '') + '" data-tab="trail">📘 Trilha de Estudo</button>' +
            (discData.interpretations
              ? '<button class="tab-btn ' + (st.activeTab === 'interpretations' ? 'active' : '') + '" data-tab="interpretations">💡 Conceitos & Interpretações</button>'
              : '') +
            '<button class="tab-btn ' + (st.activeTab === 'summaries' ? 'active' : '') + '" data-tab="summaries">⚡ Resumos Rápidos</button>' +
            (discData.solvedExams
              ? '<button class="tab-btn ' + (st.activeTab === 'exams' ? 'active' : '') + '" data-tab="exams">📝 Resoluções & Teoria</button>'
              : '') +
          '</nav>';

        if (st.activeTab === 'trail') html += renderTrailTab(discData, st);
        else if (st.activeTab === 'interpretations' && discData.interpretations) html += renderInterpretationsTab(discData, st);
        else if (st.activeTab === 'exams' && discData.solvedExams) html += renderExamsTab(discData, st);
        else html += renderSummariesTab(discData);
      }

      html += '</main>';
    }

    appEl.innerHTML = html;
    renderMath(appEl);

    // Montar visualizador do degrau ativo (ou do módulo se houver fallback)
    var vizSlot = document.getElementById('module-visualizer-slot');
    if (vizSlot && st.discipline && st.activeTab === 'trail' && !st.reviewMode) {
      var disc = window.STAT_DATA[st.discipline];
      var modId = st.activeModuleByDisc[disc.key] || disc.modules[0].id;
      var mod = disc.modules.find(function (m) { return m.id === modId; });
      if (mod) {
        var stepIdx = window.StatStudy.getActiveStep(mod.id);
        var activeStep = mod.steps && mod.steps[stepIdx];
        var vizCfg = (activeStep && activeStep.visualizer) || mod.visualizer;
        if (vizCfg) {
          window.StatVisualizers.mount(vizCfg.type, vizSlot, vizCfg);
        }
      }
    }

    bindEvents();
  }

  function bindEvents() {
    appEl.querySelectorAll('[data-choose-disc], [data-disc]').forEach(function (el) {
      el.addEventListener('click', function () {
        var d = el.getAttribute('data-choose-disc') || el.getAttribute('data-disc');
        window.StatStudy.setDiscipline(d);
        renderApp();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    var homeBtn = appEl.querySelector('[data-action="go-home"]');
    if (homeBtn) {
      homeBtn.addEventListener('click', function () {
        window.StatStudy.setDiscipline(null);
        renderApp();
      });
    }

    var themeBtn = appEl.querySelector('[data-action="toggle-theme"]');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var cur = window.StatStudy.getState().theme;
        window.StatStudy.setTheme(cur === 'dark' ? 'light' : 'dark');
        renderApp();
      });
    }

    var revBtn = appEl.querySelector('[data-action="toggle-review"]');
    if (revBtn) {
      revBtn.addEventListener('click', function () {
        var cur = window.StatStudy.getState().reviewMode;
        window.StatStudy.setReviewMode(!cur);
        renderApp();
      });
    }

    var exitRevBtn = appEl.querySelector('[data-action="exit-review"]');
    if (exitRevBtn) {
      exitRevBtn.addEventListener('click', function () {
        window.StatStudy.setReviewMode(false);
        renderApp();
      });
    }

    appEl.querySelectorAll('[data-tab]').forEach(function (el) {
      el.addEventListener('click', function () {
        window.StatStudy.setTab(el.getAttribute('data-tab'));
        renderApp();
      });
    });

    appEl.querySelectorAll('[data-select-mod]').forEach(function (el) {
      el.addEventListener('click', function () {
        var st = window.StatStudy.getState();
        window.StatStudy.setActiveModule(st.discipline, el.getAttribute('data-select-mod'));
        renderApp();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    appEl.querySelectorAll('[data-select-step]').forEach(function (el) {
      el.addEventListener('click', function () {
        var st = window.StatStudy.getState();
        var disc = window.STAT_DATA[st.discipline];
        var modId = st.activeModuleByDisc[disc.key] || disc.modules[0].id;
        window.StatStudy.setActiveStep(modId, Number(el.getAttribute('data-select-step')));
        renderApp();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    appEl.querySelectorAll('[data-hint-q]').forEach(function (el) {
      el.addEventListener('click', function () {
        var qId = el.getAttribute('data-hint-q');
        var lvl = Number(el.getAttribute('data-hint-lvl'));
        window.StatStudy.revealHint(qId, lvl);
        renderApp();
      });
    });

    appEl.querySelectorAll('[data-answer-q]').forEach(function (el) {
      el.addEventListener('click', function () {
        var qId = el.getAttribute('data-answer-q');
        var origIdx = Number(el.getAttribute('data-opt-orig'));
        var correctOrig = Number(el.getAttribute('data-correct-orig'));
        window.StatStudy.recordAnswer(qId, origIdx, origIdx === correctOrig);
        renderApp();
      });
    });

    appEl.querySelectorAll('[data-retry-q]').forEach(function (el) {
      el.addEventListener('click', function () {
        var qId = el.getAttribute('data-retry-q');
        var count = Number(el.getAttribute('data-opt-count'));
        var correctOrig = Number(el.getAttribute('data-correct-orig'));
        window.StatStudy.retryAndShuffleQuestion(qId, count, correctOrig);
        renderApp();
      });
    });

    var searchInput = document.getElementById('summary-search');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        summarySearchQuery = searchInput.value;
        var pos = searchInput.selectionStart;
        renderApp();
        var nextInput = document.getElementById('summary-search');
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }

    appEl.querySelectorAll('[data-select-booklet]').forEach(function (el) {
      el.addEventListener('click', function () {
        window.StatStudy.setExamBooklet(el.getAttribute('data-select-booklet'));
        renderApp();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    appEl.querySelectorAll('[data-theory-item]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var itemId = btn.getAttribute('data-theory-item');
        var tid = btn.getAttribute('data-theory-id');
        var drawer = appEl.querySelector('[data-theory-drawer="' + itemId + '"]');
        if (!drawer) return;
        var wasActive = btn.classList.contains('is-active');
        var allBtns = appEl.querySelectorAll('[data-theory-item="' + itemId + '"]');
        allBtns.forEach(function (b) { b.classList.remove('is-active'); });
        var cards = drawer.querySelectorAll('[data-theory-card]');
        if (wasActive && !drawer.hasAttribute('hidden')) {
          drawer.setAttribute('hidden', '');
          cards.forEach(function (c) { c.style.display = 'none'; });
          return;
        }
        btn.classList.add('is-active');
        cards.forEach(function (c) {
          c.style.display = (c.getAttribute('data-theory-card') === tid) ? '' : 'none';
        });
        drawer.removeAttribute('hidden');
        renderMath(drawer);
      });
    });

    appEl.querySelectorAll('[data-theory-all]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var itemId = btn.getAttribute('data-theory-all');
        var drawer = appEl.querySelector('[data-theory-drawer="' + itemId + '"]');
        if (!drawer) return;
        var allBtns = appEl.querySelectorAll('[data-theory-item="' + itemId + '"]');
        var cards = drawer.querySelectorAll('[data-theory-card]');
        var allVisible = !drawer.hasAttribute('hidden') && Array.prototype.every.call(cards, function (c) { return c.style.display !== 'none'; });
        if (allVisible) {
          drawer.setAttribute('hidden', '');
          allBtns.forEach(function (b) { b.classList.remove('is-active'); });
          btn.textContent = '📚 Abrir toda a teoria';
        } else {
          cards.forEach(function (c) { c.style.display = ''; });
          allBtns.forEach(function (b) { b.classList.add('is-active'); });
          drawer.removeAttribute('hidden');
          renderMath(drawer);
          btn.textContent = '📚 Recolher teoria';
        }
      });
    });

    appEl.querySelectorAll('[data-toggle-sol]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var itemId = btn.getAttribute('data-toggle-sol');
        var panel = appEl.querySelector('[data-sol-panel="' + itemId + '"]');
        if (!panel) return;
        if (panel.hasAttribute('hidden')) {
          panel.removeAttribute('hidden');
          renderMath(panel);
          btn.textContent = '🙈 Ocultar Resolução';
        } else {
          panel.setAttribute('hidden', '');
          btn.textContent = '👁️ Ver Resolução Passo a Passo';
        }
      });
    });

    var expandAllBtn = appEl.querySelector('[data-exams-expand-all]');
    if (expandAllBtn) {
      expandAllBtn.addEventListener('click', function () {
        appEl.querySelectorAll('[data-sol-panel]').forEach(function (p) {
          p.removeAttribute('hidden');
          renderMath(p);
        });
        appEl.querySelectorAll('[data-toggle-sol]').forEach(function (b) {
          b.textContent = '🙈 Ocultar Resolução';
        });
      });
    }

    var collapseAllBtn = appEl.querySelector('[data-exams-collapse-all]');
    if (collapseAllBtn) {
      collapseAllBtn.addEventListener('click', function () {
        appEl.querySelectorAll('[data-sol-panel]').forEach(function (p) {
          p.setAttribute('hidden', '');
        });
        appEl.querySelectorAll('[data-toggle-sol]').forEach(function (b) {
          b.textContent = '👁️ Ver Resolução Passo a Passo';
        });
      });
    }

    var examSearchInput = document.getElementById('exam-search');
    if (examSearchInput) {
      examSearchInput.addEventListener('input', function () {
        examSearchQuery = examSearchInput.value;
        var pos = examSearchInput.selectionStart;
        renderApp();
        var nextInput = document.getElementById('exam-search');
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }
  }

  renderApp();
})();
