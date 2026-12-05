(function () {
  var appEl = document.getElementById('app');
  var summarySearchQuery = '';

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
              '<div class="brand-title">Hub de Estudo Estatístico</div>' +
              '<div class="brand-sub">UFPR · CE308 Probabilidade 2 & CE309 Inferência</div>' +
            '</div>' +
          '</button>' +
          '<div class="topbar-actions">' +
            '<div class="disc-switcher">' +
              '<button class="disc-pill ' + (st.discipline === 'prob' ? 'active' : '') + '" data-disc="prob">Probabilidade 2</button>' +
              '<button class="disc-pill ' + (st.discipline === 'inf' ? 'active' : '') + '" data-disc="inf">Inferência</button>' +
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
    var probProg = window.StatStudy.getDisciplineProgress('prob');
    var infProg = window.StatStudy.getDisciplineProgress('inf');
    var probData = window.STAT_DATA.prob;
    var infData = window.STAT_DATA.inf;

    return (
      '<main class="home-container">' +
        '<div class="home-hero">' +
          '<span class="badge badge-accent">Trilha Guiada · Múltipla Escolha · Resumos</span>' +
          '<h1>Escolha o que você quer estudar agora</h1>' +
          '<p>Cada módulo apresenta os conceitos essenciais aos poucos com exercícios rápidos de fixação e, depois, desafios complexos guiados passo a passo com escada de dicas.</p>' +
        '</div>' +
        '<div class="home-grid">' +
          '<section class="disc-card prob-card">' +
            '<div class="disc-meta">' +
              '<span class="badge badge-accent">' + probData.code + '</span>' +
              '<span class="badge">' + probData.modules.length + ' Módulos</span>' +
              '<span class="badge">+ Conceitos & Interpretações</span>' +
            '</div>' +
            '<h2>' + probData.title + '</h2>' +
            '<p>' + probData.subtitle + '</p>' +
            '<div class="progress-wrap">' +
              '<div class="progress-label"><span>Progresso</span><span>' + probProg.correct + '/' + probProg.total + ' (' + probProg.percent + '%)</span></div>' +
              '<div class="progress-bar"><div class="progress-fill" style="width:' + probProg.percent + '%; background: var(--prob-accent)"></div></div>' +
            '</div>' +
            '<button class="btn btn-primary" style="background: var(--prob-accent)" data-choose-disc="prob">Estudar Probabilidade 2 →</button>' +
          '</section>' +
          '<section class="disc-card inf-card">' +
            '<div class="disc-meta">' +
              '<span class="badge" style="color: var(--inf-accent); background: var(--inf-soft)">' + infData.code + '</span>' +
              '<span class="badge">' + infData.modules.length + ' Módulos</span>' +
              '<span class="badge">+ Conceitos & Interpretações</span>' +
            '</div>' +
            '<h2>' + infData.title + '</h2>' +
            '<p>' + infData.subtitle + '</p>' +
            '<div class="progress-wrap">' +
              '<div class="progress-label"><span>Progresso</span><span>' + infProg.correct + '/' + infProg.total + ' (' + infProg.percent + '%)</span></div>' +
              '<div class="progress-bar"><div class="progress-fill" style="width:' + infProg.percent + '%; background: var(--inf-accent)"></div></div>' +
            '</div>' +
            '<button class="btn btn-primary" style="background: var(--inf-accent)" data-choose-disc="inf">Estudar Inferência →</button>' +
          '</section>' +
        '</div>' +
      '</main>'
    );
  }

  function renderQuestionCard(q, st, opts) {
    var optionsCfg = opts || {};
    var ans = st.answers[q.id];
    var letters = ['A', 'B', 'C', 'D', 'E'];
    var revealedHints = window.StatStudy.getHintsRevealed(q.id);
    var hintsHtml = '';

    if (q.hints && q.hints.length > 0) {
      var hintBtns = q.hints.map(function (_, idx) {
        var lvl = idx + 1;
        var label = lvl === 1 ? 'Dica 1: Como sair' : (lvl === 2 ? 'Dica 2: Fórmula/Teorema' : 'Dica 3: Passo-chave');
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

    var optionsHtml = q.options.map(function (optText, idx) {
      var cls = 'option-btn';
      if (ans) {
        if (idx === ans.selectedIndex && ans.isCorrect) cls += ' selected-correct';
        else if (idx === ans.selectedIndex && !ans.isCorrect) cls += ' selected-wrong';
        else if (idx === q.correctIndex && !ans.isCorrect) cls += ' reveal-correct';
      }
      return (
        '<button class="' + cls + '" data-answer-q="' + q.id + '" data-opt-idx="' + idx + '" data-correct-idx="' + q.correctIndex + '">' +
          '<span class="option-letter">' + letters[idx] + '</span>' +
          '<span>' + optText + '</span>' +
        '</button>'
      );
    }).join('');

    var feedbackHtml = '';
    if (ans) {
      feedbackHtml =
        '<div class="feedback-box ' + (ans.isCorrect ? 'correct' : 'wrong') + '">' +
          '<div class="feedback-title">' + (ans.isCorrect ? '✓ Resposta correta!' : '✕ Não foi dessa vez — veja a resolução:') + '</div>' +
          '<div>' + q.explanation + '</div>' +
        '</div>';
    }

    return (
      '<div class="question-card ' + (optionsCfg.isFixation ? 'is-fixation' : '') + '">' +
        '<div class="question-header">' +
          '<span class="badge badge-accent">' + (optionsCfg.badge || q.source || 'Exercício') + '</span>' +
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
    var activeMod = modules.find(function (m) { return m.id === activeId; }) || modules[0];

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

    var conceptsHtml = (activeMod.concepts || []).map(function (c) {
      return (
        '<article class="concept-card">' +
          '<h3>' + c.title + '</h3>' +
          '<div class="concept-body">' + c.body + '</div>' +
          (c.intuition ? '<div class="callout callout-info"><strong>Intuição</strong>' + c.intuition + '</div>' : '') +
          (c.warning ? '<div class="callout callout-warn"><strong>Cuidado de Prova</strong>' + c.warning + '</div>' : '') +
        '</article>'
      );
    }).join('');

    var vizSlot = activeMod.visualizer ? '<div id="module-visualizer-slot"></div>' : '';

    var fixationsHtml = (activeMod.fixations || []).map(function (fx, idx) {
      return renderQuestionCard(fx, st, { isFixation: true, badge: 'Fixação ' + (idx + 1) + ' · ' + fx.source });
    }).join('');

    var complexesHtml = (activeMod.complexes || []).map(function (cx) {
      var stepsHtml = cx.checkpoints.map(function (cp, idx) {
        var ans = st.answers[cp.id];
        var doneCls = ans && ans.isCorrect ? 'is-done' : '';
        return (
          '<div class="checkpoint-step ' + doneCls + '">' +
            '<div class="checkpoint-dot">' + (idx + 1) + '</div>' +
            '<strong>' + cp.title + '</strong>' +
            renderQuestionCard(cp, st, { badge: 'Etapa ' + (idx + 1) + ' de ' + cx.checkpoints.length }) +
          '</div>'
        );
      }).join('');

      return (
        '<section class="complex-card">' +
          '<div class="question-header">' +
            '<h3 style="margin:0">' + cx.title + '</h3>' +
            '<span class="badge badge-accent">' + cx.represents + '</span>' +
          '</div>' +
          '<div class="complex-statement">' + cx.statement + '</div>' +
          '<div class="checkpoints-timeline">' + stepsHtml + '</div>' +
        '</section>'
      );
    }).join('');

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
          '<div class="phase-divider"><span>Fase 1 · Conceitos Essenciais & Visualização</span></div>' +
          conceptsHtml +
          vizSlot +
          '<div class="phase-divider"><span>Fase 1B · Fixação Rápida</span></div>' +
          fixationsHtml +
          '<div class="phase-divider"><span>Fase 2 · Exercícios Complexos (Guia Passo a Passo)</span></div>' +
          complexesHtml +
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
          '<div>' + c.meaning + '</div>' +
          '<div class="interp-good"><strong>✓ Como escrever na prova:</strong><br/>' + c.goodModel + '</div>' +
          '<div class="interp-bad"><strong>✕ Pegadinha (NÃO escreva):</strong><br/>' + c.badTrap + '</div>' +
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
      extraTables =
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

    return (
      '<div style="display:flex; flex-direction:column; gap:1.3rem;">' +
        '<section class="module-header">' +
          '<span class="badge badge-accent">Consulta Rápida</span>' +
          '<h2>Resumos Rápidos · ' + discData.title + '</h2>' +
          '<p>Árvore de decisão "qual ferramenta usar", fórmulas-chave e tabelas mestras para revisão pré-prova.</p>' +
        '</section>' +
        '<div class="search-row">' +
          '<input id="summary-search" class="search-input" type="text" placeholder="Filtrar resumos por palavra-chave (ex: Slutsky, Jacobiano, Poisson, Fisher...)" value="' + escapeHtml(summarySearchQuery) + '" />' +
        '</div>' +
        '<div class="phase-divider"><span>Árvore de Decisão Rápida</span></div>' +
        '<div class="summary-table-wrap"><table class="summary-table">' +
          '<thead><tr><th>Situação na Prova</th><th>Ferramenta / Caminho</th></tr></thead>' +
          '<tbody>' + (treeRows || '<tr><td colspan="2">Nenhum item encontrado para esse filtro.</td></tr>') + '</tbody>' +
        '</table></div>' +
        cardsHtml +
        extraTables +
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
          var badge = q.moduleTitle + (q.complexTitle ? ' · Etapa ' + q.stepNumber : '');
          return renderQuestionCard(q, st, { isFixation: true, badge: badge });
        }).join('') +
      '</div>';
    }

    return (
      '<div class="review-banner">' +
        '<div>' +
          '<strong>Modo Revisão de Erros — ' + discData.title + '</strong>' +
          '<div style="font-size:0.86rem; color:var(--text-muted)">Ao acertar uma questão aqui, ela sai automaticamente da lista de revisão.</div>' +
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
          '</nav>';

        if (st.activeTab === 'trail') html += renderTrailTab(discData, st);
        else if (st.activeTab === 'interpretations' && discData.interpretations) html += renderInterpretationsTab(discData, st);
        else html += renderSummariesTab(discData);
      }

      html += '</main>';
    }

    appEl.innerHTML = html;
    renderMath(appEl);

    // Montar visualizador se existir na tela atual
    var vizSlot = document.getElementById('module-visualizer-slot');
    if (vizSlot && st.discipline && st.activeTab === 'trail' && !st.reviewMode) {
      var disc = window.STAT_DATA[st.discipline];
      var modId = st.activeModuleByDisc[disc.key] || disc.modules[0].id;
      var mod = disc.modules.find(function (m) { return m.id === modId; });
      if (mod && mod.visualizer) {
        window.StatVisualizers.mount(mod.visualizer.type, vizSlot, mod.visualizer);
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
        var optIdx = Number(el.getAttribute('data-opt-idx'));
        var correctIdx = Number(el.getAttribute('data-correct-idx'));
        window.StatStudy.recordAnswer(qId, optIdx, optIdx === correctIdx);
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
  }

  renderApp();
})();
