(function () {
  function logGamma(z) {
    var p = [
      676.5203681218851, -1259.1392167224028, 771.32342877765313,
      -176.61502916214059, 12.507343278686905, -0.13857109526572012,
      9.9843695780195716e-6, 1.5056327351493116e-7
    ];
    if (z < 0.5) {
      return Math.log(Math.PI) - Math.log(Math.sin(Math.PI * z)) - logGamma(1 - z);
    }
    z -= 1;
    var x = 0.99999999999980993;
    for (var i = 0; i < p.length; i++) {
      x += p[i] / (z + i + 1);
    }
    var t = z + p.length - 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }

  function pdfNormal(x) {
    return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
  }

  function pdfT(x, df) {
    var c = Math.exp(logGamma((df + 1) / 2) - logGamma(df / 2)) / Math.sqrt(df * Math.PI);
    return c * Math.pow(1 + (x * x) / df, -(df + 1) / 2);
  }

  function pdfChi2(x, df) {
    if (x <= 0) return 0;
    var k = df / 2;
    var logVal = -k * Math.log(2) - logGamma(k) + (k - 1) * Math.log(x) - x / 2;
    return Math.exp(logVal);
  }

  function pdfF(x, d1, d2) {
    if (x <= 0) return 0;
    var a = d1 / 2;
    var b = d2 / 2;
    var logBeta = logGamma(a) + logGamma(b) - logGamma(a + b);
    var logVal = a * Math.log(d1 / d2) + (a - 1) * Math.log(x) - (a + b) * Math.log(1 + (d1 / d2) * x) - logBeta;
    return Math.exp(logVal);
  }

  // 1. Visualizador de Regiões 2D (Probabilidade 2)
  function renderRegion2DVisualizer(container, initialPreset) {
    var presets = {
      q2: {
        label: 'Triângulo: 0 <= x < y < 2',
        xMin: -0.3, xMax: 2.4, yMin: -0.3, yMax: 2.4,
        polygon: [[0, 0], [0, 2], [2, 2]],
        verticalSlice: { x: 0.9, y1: 0.9, y2: 2.0, note: 'Fatia vertical (dy) para f_X(x): com x fixo em (0, 2), y varia de x até 2.' },
        horizontalSlice: { y: 1.35, x1: 0, x2: 1.35, note: 'Fatia horizontal (dx) para f_Y(y): com y fixo em (0, 2), x varia de 0 até y.' },
        boundLabel: 'y = x'
      },
      q16: {
        label: 'Parábola: 0 <= y <= 1 - x^2',
        xMin: -1.35, xMax: 1.35, yMin: -0.2, yMax: 1.25,
        curve: function () {
          var pts = [];
          for (var i = -20; i <= 20; i++) {
            var x = i / 20;
            pts.push([x, 1 - x * x]);
          }
          return pts;
        },
        verticalSlice: { x: 0.45, y1: 0, y2: 1 - 0.45 * 0.45, note: 'Fatia vertical (dy) para f_X(x): com x em [-1, 1], y varia de 0 até 1 - x^2.' },
        horizontalSlice: { y: 0.5, x1: -Math.sqrt(0.5), x2: Math.sqrt(0.5), note: 'Fatia horizontal (dx) para f_Y(y): com y em [0, 1], x varia de -sqrt(1-y) até +sqrt(1-y).' },
        boundLabel: 'y = 1 - x^2'
      },
      q4: {
        label: 'Triângulo: x + y <= 1',
        xMin: -0.2, xMax: 1.25, yMin: -0.2, yMax: 1.25,
        polygon: [[0, 0], [1, 0], [0, 1]],
        verticalSlice: { x: 0.38, y1: 0, y2: 0.62, note: 'Fatia vertical (dy) para f_X(x): com x em [0, 1], y varia de 0 até 1 - x.' },
        horizontalSlice: { y: 0.42, x1: 0, x2: 0.58, note: 'Fatia horizontal (dx) para f_Y(y): com y em [0, 1], x varia de 0 até 1 - y.' },
        boundLabel: 'x + y = 1'
      },
      q17: {
        label: 'Faixa: |X - Y| < 10 em [0, 60]^2',
        xMin: -8, xMax: 68, yMin: -8, yMax: 68,
        polygon: [[0, 0], [10, 0], [60, 50], [60, 60], [50, 60], [0, 10]],
        verticalSlice: { x: 28, y1: 18, y2: 38, note: 'Mais fácil pela área complementar! Os 2 triângulos fora da faixa têm cateto 50: Área = 60^2 - 50^2.' },
        horizontalSlice: { y: 28, x1: 18, x2: 38, note: 'Simetria geométrica: P(|X - Y| < 10) = 1 - (50^2 / 60^2) = 11/36.' },
        boundLabel: '|x - y| = 10'
      },
      q9_l2: {
        label: 'Cone: -x < y < x, 0 < x < 1',
        xMin: -0.2, xMax: 1.25, yMin: -1.25, yMax: 1.25,
        polygon: [[0, 0], [1, 1], [1, -1]],
        verticalSlice: { x: 0.62, y1: -0.62, y2: 0.62, note: 'Fatia vertical (dy): com X = x fixo, Y|X=x é Uniforme em (-x, x).' },
        horizontalSlice: { y: 0.45, x1: 0.45, x2: 1.0, note: 'Fatia horizontal (dx) para f_Y(y): com y fixo em (-1, 1), x varia de |y| até 1!' },
        boundLabel: 'y = +-x'
      }
    };

    var currentPreset = presets[initialPreset] ? initialPreset : 'q2';
    var sliceMode = 'vertical';

    function draw() {
      var p = presets[currentPreset];
      var W = 380, H = 260, pad = 34;
      function sx(x) {
        return pad + ((x - p.xMin) / (p.xMax - p.xMin)) * (W - 2 * pad);
      }
      function sy(y) {
        return H - pad - ((y - p.yMin) / (p.yMax - p.yMin)) * (H - 2 * pad);
      }

      var pts = p.curve ? p.curve() : p.polygon;
      var polyStr = pts.map(function (pt) { return sx(pt[0]).toFixed(1) + ',' + sy(pt[1]).toFixed(1); }).join(' ');

      var sliceSvg = '';
      var noteText = '';
      if (sliceMode === 'vertical') {
        var vs = p.verticalSlice;
        sliceSvg = '<line x1="' + sx(vs.x) + '" y1="' + sy(vs.y1) + '" x2="' + sx(vs.x) + '" y2="' + sy(vs.y2) + '" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>' +
          '<circle cx="' + sx(vs.x) + '" cy="' + sy(vs.y1) + '" r="4" fill="#f59e0b"/>' +
          '<circle cx="' + sx(vs.x) + '" cy="' + sy(vs.y2) + '" r="4" fill="#f59e0b"/>';
        noteText = vs.note;
      } else {
        var hs = p.horizontalSlice;
        sliceSvg = '<line x1="' + sx(hs.x1) + '" y1="' + sy(hs.y) + '" x2="' + sx(hs.x2) + '" y2="' + sy(hs.y) + '" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>' +
          '<circle cx="' + sx(hs.x1) + '" cy="' + sy(hs.y) + '" r="4" fill="#22c55e"/>' +
          '<circle cx="' + sx(hs.x2) + '" cy="' + sy(hs.y) + '" r="4" fill="#22c55e"/>';
        noteText = hs.note;
      }

      var presetBtns = Object.keys(presets).map(function (k) {
        var active = k === currentPreset ? 'btn-primary' : '';
        return '<button class="btn btn-sm ' + active + '" data-preset="' + k + '">' + presets[k].label + '</button>';
      }).join('');

      container.innerHTML =
        '<div class="viz-card">' +
          '<div class="viz-header">' +
            '<strong>Explorador Visual da Região de Suporte 2D</strong>' +
            '<div class="viz-controls">' +
              '<button class="btn btn-sm ' + (sliceMode === 'vertical' ? 'btn-primary' : '') + '" data-slice="vertical">Fatia Vertical (dy -> f_X)</button>' +
              '<button class="btn btn-sm ' + (sliceMode === 'horizontal' ? 'btn-primary' : '') + '" data-slice="horizontal">Fatia Horizontal (dx -> f_Y)</button>' +
            '</div>' +
          '</div>' +
          '<div class="viz-controls">' + presetBtns + '</div>' +
          '<div class="viz-svg-wrap">' +
            '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '">' +
              '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="10" fill="rgba(15,23,42,0.35)"/>' +
              '<line x1="' + pad + '" y1="' + sy(0) + '" x2="' + (W - pad) + '" y2="' + sy(0) + '" stroke="#64748b" stroke-width="1.2"/>' +
              '<line x1="' + sx(0) + '" y1="' + pad + '" x2="' + sx(0) + '" y2="' + (H - pad) + '" stroke="#64748b" stroke-width="1.2"/>' +
              '<polygon points="' + polyStr + '" fill="rgba(56,189,248,0.25)" stroke="#38bdf8" stroke-width="2"/>' +
              sliceSvg +
              '<text x="' + (W - pad + 4) + '" y="' + (sy(0) + 4) + '" fill="#94a3b8" font-size="12">x</text>' +
              '<text x="' + (sx(0) + 6) + '" y="' + (pad - 6) + '" fill="#94a3b8" font-size="12">y</text>' +
              '<text x="' + (W - 105) + '" y="22" fill="#38bdf8" font-size="11">' + p.boundLabel + '</text>' +
            '</svg>' +
          '</div>' +
          '<div class="viz-note">' + noteText + '</div>' +
        '</div>';

      container.querySelectorAll('[data-preset]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          currentPreset = btn.getAttribute('data-preset');
          draw();
        });
      });
      container.querySelectorAll('[data-slice]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          sliceMode = btn.getAttribute('data-slice');
          draw();
        });
      });
    }
    draw();
  }

  // 2. Visualizador de Distribuições Amostrais (t, Chi2, F)
  function renderSamplingDistVisualizer(container) {
    var mode = 't';
    var df1 = 5;
    var df2 = 12;

    function draw() {
      var W = 440, H = 220, pad = 32;
      var xMin = mode === 't' ? -4.5 : 0.05;
      var xMax = mode === 't' ? 4.5 : (mode === 'chi2' ? Math.max(25, df1 * 2.4) : 5.5);
      var pts = [];
      var refPts = [];
      var yMax = 0.05;
      var steps = 90;

      for (var i = 0; i <= steps; i++) {
        var x = xMin + (i / steps) * (xMax - xMin);
        var y = 0;
        if (mode === 't') y = pdfT(x, df1);
        else if (mode === 'chi2') y = pdfChi2(x, df1);
        else y = pdfF(x, df1, df2);
        if (y > yMax && isFinite(y)) yMax = y;
        pts.push([x, isFinite(y) ? y : 0]);
        if (mode === 't') {
          var yn = pdfNormal(x);
          if (yn > yMax) yMax = yn;
          refPts.push([x, yn]);
        }
      }
      yMax *= 1.12;

      function sx(x) { return pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad); }
      function sy(y) { return H - pad - (y / yMax) * (H - 2 * pad); }

      var pathD = pts.map(function (pt, idx) {
        return (idx === 0 ? 'M' : 'L') + sx(pt[0]).toFixed(1) + ',' + sy(pt[1]).toFixed(1);
      }).join(' ');

      var refD = refPts.length
        ? '<path d="' + refPts.map(function (pt, idx) {
            return (idx === 0 ? 'M' : 'L') + sx(pt[0]).toFixed(1) + ',' + sy(pt[1]).toFixed(1);
          }).join(' ') + '" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5,4"/>'
        : '';

      var note = mode === 't'
        ? 't de Student (gl = ' + df1 + ') em âmbar vs. Normal Padrão N(0,1) tracejada: note as caudas mais pesadas quando gl é pequeno.'
        : (mode === 'chi2'
          ? 'Qui-quadrado (gl = ' + df1 + '): distribuição assimétrica positiva (suporte > 0), usada para variância amostral S^2.'
          : 'F de Snedecor (d1 = ' + df1 + ', d2 = ' + df2 + '): assimétrica positiva, usada na razão de duas variâncias amostrais.');

      container.innerHTML =
        '<div class="viz-card">' +
          '<div class="viz-header">' +
            '<strong>Explorador das Distribuições Amostrais (t, Chi-quadrado, F)</strong>' +
            '<div class="viz-controls">' +
              '<button class="btn btn-sm ' + (mode === 't' ? 'btn-primary' : '') + '" data-mode="t">t-Student</button>' +
              '<button class="btn btn-sm ' + (mode === 'chi2' ? 'btn-primary' : '') + '" data-mode="chi2">Chi-quadrado</button>' +
              '<button class="btn btn-sm ' + (mode === 'f' ? 'btn-primary' : '') + '" data-mode="f">F-Snedecor</button>' +
            '</div>' +
          '</div>' +
          '<div class="viz-controls">' +
            '<label class="viz-control-group">gl 1: <strong>' + df1 + '</strong> <input type="range" min="2" max="30" value="' + df1 + '" data-slider="df1"/></label>' +
            (mode === 'f' ? '<label class="viz-control-group">gl 2: <strong>' + df2 + '</strong> <input type="range" min="2" max="30" value="' + df2 + '" data-slider="df2"/></label>' : '') +
          '</div>' +
          '<div class="viz-svg-wrap">' +
            '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '">' +
              '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="10" fill="rgba(15,23,42,0.35)"/>' +
              '<line x1="' + pad + '" y1="' + (H - pad) + '" x2="' + (W - pad) + '" y2="' + (H - pad) + '" stroke="#64748b" stroke-width="1.2"/>' +
              refD +
              '<path d="' + pathD + '" fill="none" stroke="#f59e0b" stroke-width="2.5"/>' +
            '</svg>' +
          '</div>' +
          '<div class="viz-note">' + note + '</div>' +
        '</div>';

      container.querySelectorAll('[data-mode]').forEach(function (b) {
        b.addEventListener('click', function () {
          mode = b.getAttribute('data-mode');
          draw();
        });
      });
      var s1 = container.querySelector('[data-slider="df1"]');
      if (s1) s1.addEventListener('input', function () { df1 = Number(s1.value); draw(); });
      var s2 = container.querySelector('[data-slider="df2"]');
      if (s2) s2.addEventListener('input', function () { df2 = Number(s2.value); draw(); });
    }
    draw();
  }

  // 3. Visualizador de Largura do Intervalo de Confiança
  function renderConfidenceIntervalVisualizer(container) {
    var n = 50;
    var conf = '0.95';
    var zMap = { '0.90': 1.645, '0.95': 1.96, '0.99': 2.576 };
    var xBar = 170;
    var sigma = 15;

    function draw() {
      var z = zMap[conf];
      var margin = z * (sigma / Math.sqrt(n));
      var low = xBar - margin;
      var high = xBar + margin;

      var W = 440, H = 115, pad = 34;
      var minAxis = 150, maxAxis = 190;
      function sx(v) { return pad + ((v - minAxis) / (maxAxis - minAxis)) * (W - 2 * pad); }

      container.innerHTML =
        '<div class="viz-card">' +
          '<div class="viz-header">' +
            '<strong>Simulador de Amplitude do IC (x̄ = 170 cm, σ = 15 cm)</strong>' +
          '</div>' +
          '<div class="viz-controls">' +
            '<label class="viz-control-group">n = <strong>' + n + '</strong> <input type="range" min="10" max="200" step="5" value="' + n + '" data-ci-n/></label>' +
            '<label class="viz-control-group">Confiança: ' +
              '<select data-ci-conf>' +
                '<option value="0.90" ' + (conf === '0.90' ? 'selected' : '') + '>90% (z = 1.645)</option>' +
                '<option value="0.95" ' + (conf === '0.95' ? 'selected' : '') + '>95% (z = 1.960)</option>' +
                '<option value="0.99" ' + (conf === '0.99' ? 'selected' : '') + '>99% (z = 2.576)</option>' +
              '</select>' +
            '</label>' +
          '</div>' +
          '<div class="viz-svg-wrap">' +
            '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '">' +
              '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="10" fill="rgba(15,23,42,0.35)"/>' +
              '<line x1="' + pad + '" y1="74" x2="' + (W - pad) + '" y2="74" stroke="#64748b" stroke-width="1.2"/>' +
              '<line x1="' + sx(low) + '" y1="44" x2="' + sx(high) + '" y2="44" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>' +
              '<line x1="' + sx(low) + '" y1="34" x2="' + sx(low) + '" y2="54" stroke="#f59e0b" stroke-width="2.5"/>' +
              '<line x1="' + sx(high) + '" y1="34" x2="' + sx(high) + '" y2="54" stroke="#f59e0b" stroke-width="2.5"/>' +
              '<circle cx="' + sx(xBar) + '" cy="44" r="5" fill="#38bdf8"/>' +
              '<text x="' + sx(low) + '" y="24" text-anchor="middle" fill="#e8eef8" font-size="11">' + low.toFixed(2) + '</text>' +
              '<text x="' + sx(high) + '" y="24" text-anchor="middle" fill="#e8eef8" font-size="11">' + high.toFixed(2) + '</text>' +
              '<text x="' + sx(xBar) + '" y="96" text-anchor="middle" fill="#94a3b8" font-size="11">170 ± ' + margin.toFixed(2) + ' (Amplitude = ' + (2 * margin).toFixed(2) + ')</text>' +
            '</svg>' +
          '</div>' +
          '<div class="viz-note">Aumentar <strong>n</strong> reduz a margem de erro na proporção 1/√n (IC mais preciso). Aumentar a <strong>confiança</strong> exige z maior, alargando o intervalo.</div>' +
        '</div>';

      var sl = container.querySelector('[data-ci-n]');
      if (sl) sl.addEventListener('input', function () { n = Number(sl.value); draw(); });
      var sel = container.querySelector('[data-ci-conf]');
      if (sel) sel.addEventListener('change', function () { conf = sel.value; draw(); });
    }
    draw();
  }

  // 4. Visualizador de Curvatura da Log-Verossimilhança (Regular vs Cauchy)
  function renderLikelihoodVisualizer(container) {
    var model = 'regular';
    var n = 10;

    function draw() {
      var W = 440, H = 210, pad = 34;
      var xMin = model === 'regular' ? 1 : 0;
      var xMax = model === 'regular' ? 9 : 9;
      var pts = [];

      if (model === 'regular') {
        // Log-verossimilhança relativa quadrática: -(n / (2*sigma^2)) * (theta - 5)^2
        var cur = n / 8;
        for (var i = 0; i <= 80; i++) {
          var th = xMin + (i / 80) * (xMax - xMin);
          var val = Math.max(-10, -cur * (th - 5) * (th - 5));
          pts.push([th, val]);
        }
      } else {
        // Amostra de 5 observações para ilustrar multimodalidade na Cauchy
        var sample = [4.2, 0.7, 2.5, 1.9, 7.9];
        var maxL = -Infinity;
        var raw = [];
        for (var j = 0; j <= 100; j++) {
          var t = xMin + (j / 100) * (xMax - xMin);
          var ll = 0;
          for (var k = 0; k < sample.length; k++) {
            ll -= Math.log(1 + (sample[k] - t) * (sample[k] - t));
          }
          if (ll > maxL) maxL = ll;
          raw.push([t, ll]);
        }
        pts = raw.map(function (r) { return [r[0], Math.max(-10, r[1] - maxL)]; });
      }

      function sx(x) { return pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad); }
      function sy(y) { return pad + ((-y) / 10) * (H - 2 * pad); }

      var pathD = pts.map(function (pt, idx) {
        return (idx === 0 ? 'M' : 'L') + sx(pt[0]).toFixed(1) + ',' + sy(pt[1]).toFixed(1);
      }).join(' ');

      var note = model === 'regular'
        ? 'Modelo regular (n = ' + n + '): quanto maior n, mais fechada (curva) fica a log-verossimilhança -> maior Informação de Fisher I_n(θ) -> menor variância assintótica do EMV.'
        : 'Cauchy (amostra n = 5): note os múltiplos picos locais! Métodos numéricos podem ficar presos em máximos locais se não houver bom chute inicial.';

      container.innerHTML =
        '<div class="viz-card">' +
          '<div class="viz-header">' +
            '<strong>Intuição Visual: Curvatura da Log-Verossimilhança Relativa r(θ)</strong>' +
            '<div class="viz-controls">' +
              '<button class="btn btn-sm ' + (model === 'regular' ? 'btn-primary' : '') + '" data-lik="regular">Modelo Regular (Fisher)</button>' +
              '<button class="btn btn-sm ' + (model === 'cauchy' ? 'btn-primary' : '') + '" data-lik="cauchy">Cauchy (Multimodal)</button>' +
            '</div>' +
          '</div>' +
          (model === 'regular'
            ? '<div class="viz-controls"><label class="viz-control-group">Tamanho amostral n = <strong>' + n + '</strong> <input type="range" min="3" max="40" value="' + n + '" data-lik-n/></label></div>'
            : '') +
          '<div class="viz-svg-wrap">' +
            '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '">' +
              '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="10" fill="rgba(15,23,42,0.35)"/>' +
              '<line x1="' + pad + '" y1="' + sy(0) + '" x2="' + (W - pad) + '" y2="' + sy(0) + '" stroke="#64748b" stroke-width="1.2"/>' +
              '<path d="' + pathD + '" fill="none" stroke="#f59e0b" stroke-width="2.5"/>' +
              '<text x="' + (pad + 6) + '" y="' + (sy(0) - 6) + '" fill="#94a3b8" font-size="11">r(θ) = l(θ) - l(θ̂) (máx = 0)</text>' +
            '</svg>' +
          '</div>' +
          '<div class="viz-note">' + note + '</div>' +
        '</div>';

      container.querySelectorAll('[data-lik]').forEach(function (b) {
        b.addEventListener('click', function () { model = b.getAttribute('data-lik'); draw(); });
      });
      var sl = container.querySelector('[data-lik-n]');
      if (sl) sl.addEventListener('input', function () { n = Number(sl.value); draw(); });
    }
    draw();
  }

  // 5. Visualizador de Árvore de Bayes (Probabilidade 1)
  function renderBayesTreeVisualizer(container) {
    var preset = 'disease';
    var pD = 0.005;
    var pPosD = 0.95;
    var pPosNotD = 0.01;

    function applyPreset(name) {
      preset = name;
      if (name === 'disease') {
        pD = 0.005; pPosD = 0.95; pPosNotD = 0.01;
      } else if (name === 'bertrand') {
        pD = 1 / 3; pPosD = 1.0; pPosNotD = 0.25;
      } else if (name === 'machines') {
        pD = 0.30; pPosD = 0.04; pPosNotD = 0.02429;
      }
    }

    function draw() {
      var W = 500, H = 225;
      var pNotD = 1 - pD;
      var pJoint1 = pD * pPosD;
      var pJoint2 = pNotD * pPosNotD;
      var pEv = pJoint1 + pJoint2;
      var pPost = pEv > 0 ? (pJoint1 / pEv) : 0;

      var labelD = preset === 'bertrand' ? 'Caixa OO' : (preset === 'machines' ? 'Máq. A' : 'Doente D');
      var labelNotD = preset === 'bertrand' ? 'OP ou PP' : (preset === 'machines' ? 'B ou C' : 'Sadio Dᶜ');
      var labelEv = preset === 'bertrand' ? '1ª Ouro' : (preset === 'machines' ? 'Defeito' : 'Teste +');

      container.innerHTML =
        '<div class="viz-card">' +
          '<div class="viz-header">' +
            '<strong>Intuição Visual: Árvore de Probabilidade Total & Bayes</strong>' +
            '<div class="viz-controls">' +
              '<button class="btn btn-sm ' + (preset === 'disease' ? 'btn-primary' : '') + '" data-bp="disease">Doença Rara</button>' +
              '<button class="btn btn-sm ' + (preset === 'bertrand' ? 'btn-primary' : '') + '" data-bp="bertrand">Caixas de Bertrand</button>' +
              '<button class="btn btn-sm ' + (preset === 'machines' ? 'btn-primary' : '') + '" data-bp="machines">3 Máquinas</button>' +
            '</div>' +
          '</div>' +
          '<div class="viz-controls">' +
            '<label class="viz-control-group">Prior P(A): <strong>' + (pD * 100).toFixed(1) + '%</strong>' +
              '<input type="range" min="0.5" max="80" step="0.5" value="' + (pD * 100).toFixed(1) + '" data-b-pd/></label>' +
            '<label class="viz-control-group">P(E|A): <strong>' + (pPosD * 100).toFixed(0) + '%</strong>' +
              '<input type="range" min="1" max="100" step="1" value="' + (pPosD * 100).toFixed(0) + '" data-b-ppd/></label>' +
            '<label class="viz-control-group">P(E|Aᶜ): <strong>' + (pPosNotD * 100).toFixed(1) + '%</strong>' +
              '<input type="range" min="0.5" max="60" step="0.5" value="' + (pPosNotD * 100).toFixed(1) + '" data-b-ppnd/></label>' +
          '</div>' +
          '<div class="viz-svg-wrap">' +
            '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '">' +
              '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="10" fill="rgba(15,23,42,0.35)"/>' +
              '<line x1="55" y1="112" x2="195" y2="56" stroke="#14b8a6" stroke-width="2.5"/>' +
              '<line x1="55" y1="112" x2="195" y2="168" stroke="#64748b" stroke-width="2"/>' +
              '<line x1="195" y1="56" x2="355" y2="34" stroke="#22c55e" stroke-width="2.5"/>' +
              '<line x1="195" y1="56" x2="355" y2="82" stroke="#475569" stroke-width="1.5" stroke-dasharray="4 3"/>' +
              '<line x1="195" y1="168" x2="355" y2="144" stroke="#f59e0b" stroke-width="2.5"/>' +
              '<line x1="195" y1="168" x2="355" y2="194" stroke="#475569" stroke-width="1.5" stroke-dasharray="4 3"/>' +
              '<circle cx="55" cy="112" r="5" fill="#e2e8f0"/>' +
              '<circle cx="195" cy="56" r="5" fill="#14b8a6"/>' +
              '<circle cx="195" cy="168" r="5" fill="#94a3b8"/>' +
              '<text x="105" y="72" fill="#5eead4" font-size="11" font-weight="700">' + labelD + ' (' + (pD * 100).toFixed(1) + '%)</text>' +
              '<text x="102" y="158" fill="#cbd5e1" font-size="11">' + labelNotD + ' (' + (pNotD * 100).toFixed(1) + '%)</text>' +
              '<text x="242" y="38" fill="#86efac" font-size="11">' + labelEv + ' (' + (pPosD * 100).toFixed(0) + '%)</text>' +
              '<text x="242" y="148" fill="#fcd34d" font-size="11">' + labelEv + ' (' + (pPosNotD * 100).toFixed(1) + '%)</text>' +
              '<text x="365" y="38" fill="#86efac" font-size="11" font-weight="700">Conj: ' + (pJoint1 * 100).toFixed(2) + '%</text>' +
              '<text x="365" y="148" fill="#fcd34d" font-size="11" font-weight="700">Conj: ' + (pJoint2 * 100).toFixed(2) + '%</text>' +
              '<rect x="352" y="176" width="138" height="36" rx="7" fill="rgba(20,184,166,0.18)" stroke="#14b8a6"/>' +
              '<text x="362" y="198" fill="#5eead4" font-size="12" font-weight="700">P(A|' + labelEv + ') = ' + (pPost * 100).toFixed(1) + '%</text>' +
            '</svg>' +
          '</div>' +
          '<div class="viz-note">Probabilidade total P(' + labelEv + ') = <strong>' + (pEv * 100).toFixed(2) + '%</strong>. Posterior P(A | ' + labelEv + ') = ' + (pJoint1 * 100).toFixed(2) + '% / ' + (pEv * 100).toFixed(2) + '% = <strong>' + (pPost * 100).toFixed(1) + '%</strong>.</div>' +
        '</div>';

      container.querySelectorAll('[data-bp]').forEach(function (b) {
        b.addEventListener('click', function () {
          applyPreset(b.getAttribute('data-bp'));
          draw();
        });
      });
      var s1 = container.querySelector('[data-b-pd]');
      var s2 = container.querySelector('[data-b-ppd]');
      var s3 = container.querySelector('[data-b-ppnd]');
      if (s1) s1.addEventListener('input', function () { preset = 'custom'; pD = Number(s1.value) / 100; draw(); });
      if (s2) s2.addEventListener('input', function () { preset = 'custom'; pPosD = Number(s2.value) / 100; draw(); });
      if (s3) s3.addEventListener('input', function () { preset = 'custom'; pPosNotD = Number(s3.value) / 100; draw(); });
    }
    draw();
  }

  // 6. Visualizador de Poder do Teste, α e β (Inferência I7)
  function renderPowerTestVisualizer(container) {
    var alpha = 0.05;
    var n = 25;
    var delta = 0.30; // p1 - p0 (ex: 0.8 - 0.5)

    function normalCdf(z) {
      var t = 1 / (1 + 0.2316419 * Math.abs(z));
      var d = 0.3989423 * Math.exp(-z * z / 2);
      var p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
      return z > 0 ? 1 - p : p;
    }

    function draw() {
      var W = 500, H = 220, pad = 28;
      var zCrit = alpha === 0.01 ? 2.576 : (alpha === 0.10 ? 1.645 : 1.96);
      var se0 = 0.5 / Math.sqrt(n);
      var p1 = 0.5 + delta;
      var se1 = Math.sqrt(p1 * (1 - p1) / n);
      var critHi = 0.5 + zCrit * se0;
      var critLo = 0.5 - zCrit * se0;
      var power = (1 - normalCdf((critHi - p1) / se1)) + normalCdf((critLo - p1) / se1);
      var beta = Math.max(0, 1 - power);

      var xMin = 0.2, xMax = 1.05;
      var yMax = 5.2;
      function sx(x) { return pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad); }
      function sy(y) { return H - pad - (y / yMax) * (H - 2 * pad); }

      var pts0 = [], pts1 = [], rejHi = [], betaPts = [];
      for (var i = 0; i <= 140; i++) {
        var x = xMin + (i / 140) * (xMax - xMin);
        var d0 = pdfNormal((x - 0.5) / se0) / se0;
        var d1 = pdfNormal((x - p1) / se1) / se1;
        var y0 = Math.min(yMax, d0 * 0.75);
        var y1 = Math.min(yMax, d1 * 0.75);
        pts0.push((i === 0 ? 'M' : 'L') + sx(x).toFixed(1) + ',' + sy(y0).toFixed(1));
        pts1.push((i === 0 ? 'M' : 'L') + sx(x).toFixed(1) + ',' + sy(y1).toFixed(1));
        if (x >= critHi) rejHi.push([sx(x), sy(y0), sx(x), sy(y1)]);
        if (x >= critLo && x <= critHi) betaPts.push([sx(x), sy(y1)]);
      }

      var betaPath = '';
      if (betaPts.length > 1) {
        betaPath = 'M' + betaPts[0][0].toFixed(1) + ',' + sy(0).toFixed(1) + ' ' +
          betaPts.map(function (pt) { return 'L' + pt[0].toFixed(1) + ',' + pt[1].toFixed(1); }).join(' ') +
          ' L' + betaPts[betaPts.length - 1][0].toFixed(1) + ',' + sy(0).toFixed(1) + ' Z';
      }

      var powerPath = '';
      if (rejHi.length > 1) {
        powerPath = 'M' + rejHi[0][0].toFixed(1) + ',' + sy(0).toFixed(1) + ' ' +
          rejHi.map(function (pt) { return 'L' + pt[2].toFixed(1) + ',' + pt[3].toFixed(1); }).join(' ') +
          ' L' + rejHi[rejHi.length - 1][0].toFixed(1) + ',' + sy(0).toFixed(1) + ' Z';
      }

      container.innerHTML =
        '<div class="viz-card">' +
          '<div class="viz-header">' +
            '<strong>Intuição Visual: Erro Tipo I (α), Erro Tipo II (β) e Poder (1 - β)</strong>' +
            '<div class="viz-controls">' +
              '<button class="btn btn-sm ' + (alpha === 0.01 ? 'btn-primary' : '') + '" data-pa="0.01">α = 1%</button>' +
              '<button class="btn btn-sm ' + (alpha === 0.05 ? 'btn-primary' : '') + '" data-pa="0.05">α = 5%</button>' +
              '<button class="btn btn-sm ' + (alpha === 0.10 ? 'btn-primary' : '') + '" data-pa="0.10">α = 10%</button>' +
            '</div>' +
          '</div>' +
          '<div class="viz-controls">' +
            '<label class="viz-control-group">Tamanho amostral n = <strong>' + n + '</strong>' +
              '<input type="range" min="10" max="100" step="5" value="' + n + '" data-pn/></label>' +
            '<label class="viz-control-group">Alternativa p₁ = <strong>' + p1.toFixed(2) + '</strong> (H₀: p₀ = 0,50)' +
              '<input type="range" min="0.05" max="0.45" step="0.05" value="' + delta.toFixed(2) + '" data-pd/></label>' +
          '</div>' +
          '<div class="viz-svg-wrap">' +
            '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '">' +
              '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="10" fill="rgba(15,23,42,0.35)"/>' +
              (betaPath ? '<path d="' + betaPath + '" fill="rgba(245,158,11,0.28)"/>' : '') +
              (powerPath ? '<path d="' + powerPath + '" fill="rgba(34,197,94,0.28)"/>' : '') +
              '<line x1="' + pad + '" y1="' + sy(0) + '" x2="' + (W - pad) + '" y2="' + sy(0) + '" stroke="#64748b" stroke-width="1.2"/>' +
              '<line x1="' + sx(critHi).toFixed(1) + '" y1="16" x2="' + sx(critHi).toFixed(1) + '" y2="' + sy(0) + '" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="4 3"/>' +
              '<path d="' + pts0.join(' ') + '" fill="none" stroke="#94a3b8" stroke-width="2"/>' +
              '<path d="' + pts1.join(' ') + '" fill="none" stroke="#22c55e" stroke-width="2.4"/>' +
              '<text x="' + sx(0.5).toFixed(1) + '" y="22" text-anchor="middle" fill="#cbd5e1" font-size="11">H₀ (p₀=0,5)</text>' +
              '<text x="' + sx(p1).toFixed(1) + '" y="22" text-anchor="middle" fill="#86efac" font-size="11">H₁ (p₁=' + p1.toFixed(2) + ')</text>' +
              '<text x="' + (sx(critHi) + 6).toFixed(1) + '" y="40" fill="#fca5a5" font-size="10">Corte ' + critHi.toFixed(3) + '</text>' +
            '</svg>' +
          '</div>' +
          '<div class="viz-note">Região crítica bilateral para p̂: fora de [' + critLo.toFixed(3) + '; ' + critHi.toFixed(3) + ']. Sob p₁ = ' + p1.toFixed(2) + ': <strong>β = ' + (beta * 100).toFixed(1) + '%</strong> e <strong>Poder (1 - β) = ' + (power * 100).toFixed(1) + '%</strong>.</div>' +
        '</div>';

      container.querySelectorAll('[data-pa]').forEach(function (b) {
        b.addEventListener('click', function () { alpha = Number(b.getAttribute('data-pa')); draw(); });
      });
      var sn = container.querySelector('[data-pn]');
      var sd = container.querySelector('[data-pd]');
      if (sn) sn.addEventListener('input', function () { n = Number(sn.value); draw(); });
      if (sd) sd.addEventListener('input', function () { delta = Number(sd.value); draw(); });
    }
    draw();
  }

  // 7. Visualizador de Polinômio de Taylor (Análise na Reta)
  function renderTaylorApproxVisualizer(container) {
    var fnName = 'cos';
    var deg = 4;

    function fact(k) {
      var res = 1;
      for (var i = 2; i <= k; i++) res *= i;
      return res;
    }

    function evalFn(x) {
      if (fnName === 'cos') return Math.cos(x);
      if (fnName === 'sin') return Math.sin(x);
      if (fnName === 'exp') return Math.exp(x);
      return Math.log(1 + x);
    }

    function evalTaylor(x, n) {
      var sum = 0;
      for (var k = 0; k <= n; k++) {
        if (fnName === 'cos') {
          if (k % 2 === 0) sum += ((k / 2) % 2 === 0 ? 1 : -1) * Math.pow(x, k) / fact(k);
        } else if (fnName === 'sin') {
          if (k % 2 === 1) sum += (((k - 1) / 2) % 2 === 0 ? 1 : -1) * Math.pow(x, k) / fact(k);
        } else if (fnName === 'exp') {
          sum += Math.pow(x, k) / fact(k);
        } else if (k >= 1) {
          sum += (k % 2 === 1 ? 1 : -1) * Math.pow(x, k) / k;
        }
      }
      return sum;
    }

    function draw() {
      var W = 500, H = 225, pad = 28;
      var xMin = fnName === 'log' ? -0.75 : -3.2;
      var xMax = fnName === 'log' ? 1.4 : 3.2;
      var yMin = fnName === 'exp' ? -0.5 : -2.2;
      var yMax = fnName === 'exp' ? 6.0 : 2.2;
      var xProbe = fnName === 'log' ? 0.5 : 1.0;

      function sx(x) { return pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad); }
      function sy(y) {
        var clamped = Math.max(yMin - 0.5, Math.min(yMax + 0.5, y));
        return H - pad - ((clamped - yMin) / (yMax - yMin)) * (H - 2 * pad);
      }

      var ptsF = [], ptsP = [];
      for (var i = 0; i <= 120; i++) {
        var x = xMin + (i / 120) * (xMax - xMin);
        ptsF.push((i === 0 ? 'M' : 'L') + sx(x).toFixed(1) + ',' + sy(evalFn(x)).toFixed(1));
        ptsP.push((i === 0 ? 'M' : 'L') + sx(x).toFixed(1) + ',' + sy(evalTaylor(x, deg)).toFixed(1));
      }

      var errVal = Math.abs(evalFn(xProbe) - evalTaylor(xProbe, deg));

      container.innerHTML =
        '<div class="viz-card">' +
          '<div class="viz-header">' +
            '<strong>Intuição Visual: Polinômio de Taylor Pₙ(x) em x₀ = 0</strong>' +
            '<div class="viz-controls">' +
              '<button class="btn btn-sm ' + (fnName === 'cos' ? 'btn-primary' : '') + '" data-tfn="cos">cos(x)</button>' +
              '<button class="btn btn-sm ' + (fnName === 'sin' ? 'btn-primary' : '') + '" data-tfn="sin">sen(x)</button>' +
              '<button class="btn btn-sm ' + (fnName === 'exp' ? 'btn-primary' : '') + '" data-tfn="exp">eˣ</button>' +
              '<button class="btn btn-sm ' + (fnName === 'log' ? 'btn-primary' : '') + '" data-tfn="log">ln(1+x)</button>' +
            '</div>' +
          '</div>' +
          '<div class="viz-controls">' +
            '<label class="viz-control-group">Grau do polinômio n = <strong>' + deg + '</strong>' +
              '<input type="range" min="1" max="9" step="1" value="' + deg + '" data-tdeg/></label>' +
          '</div>' +
          '<div class="viz-svg-wrap">' +
            '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '">' +
              '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="10" fill="rgba(15,23,42,0.35)"/>' +
              '<line x1="' + pad + '" y1="' + sy(0).toFixed(1) + '" x2="' + (W - pad) + '" y2="' + sy(0).toFixed(1) + '" stroke="#475569" stroke-width="1"/>' +
              '<line x1="' + sx(0).toFixed(1) + '" y1="' + pad + '" x2="' + sx(0).toFixed(1) + '" y2="' + (H - pad) + '" stroke="#475569" stroke-width="1"/>' +
              '<path d="' + ptsF.join(' ') + '" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>' +
              '<path d="' + ptsP.join(' ') + '" fill="none" stroke="#a855f7" stroke-width="2.6"/>' +
              '<circle cx="' + sx(xProbe).toFixed(1) + '" cy="' + sy(evalFn(xProbe)).toFixed(1) + '" r="4" fill="#e2e8f0"/>' +
              '<circle cx="' + sx(xProbe).toFixed(1) + '" cy="' + sy(evalTaylor(xProbe, deg)).toFixed(1) + '" r="4" fill="#a855f7"/>' +
              '<text x="' + (pad + 6) + '" y="22" fill="#cbd5e1" font-size="11">--- f(x) exata   — Pₙ(x) grau ' + deg + '</text>' +
            '</svg>' +
          '</div>' +
          '<div class="viz-note">Em x = ' + xProbe + ': |f(' + xProbe + ') - P_' + deg + '(' + xProbe + ')| = <strong>' + errVal.toExponential(2) + '</strong>. Aumente n para ver a convergência local (e note em ln(1+x) que fora de (-1, 1] a série diverge!).</div>' +
        '</div>';

      container.querySelectorAll('[data-tfn]').forEach(function (b) {
        b.addEventListener('click', function () { fnName = b.getAttribute('data-tfn'); draw(); });
      });
      var sd = container.querySelector('[data-tdeg]');
      if (sd) sd.addEventListener('input', function () { deg = Number(sd.value); draw(); });
    }
    draw();
  }

  // 8. Visualizador de Somas Superior e Inferior de Riemann (Análise na Reta)
  function renderRiemannSumsVisualizer(container) {
    var fnName = 'x2';
    var nParts = 6;

    function evalFn(x) {
      if (fnName === 'x2') return x * x;
      if (fnName === 'sin') return Math.sin(Math.PI * x);
      return 1 / (1 + x);
    }

    function exactIntegral() {
      if (fnName === 'x2') return 1 / 3;
      if (fnName === 'sin') return 2 / Math.PI;
      return Math.LN2;
    }

    function draw() {
      var W = 500, H = 225, pad = 32;
      var xMin = 0, xMax = 1, yMin = 0, yMax = 1.1;
      function sx(x) { return pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad); }
      function sy(y) { return H - pad - ((y - yMin) / (yMax - yMin)) * (H - 2 * pad); }

      var h = 1 / nParts;
      var lowerSum = 0, upperSum = 0;
      var lowerRects = '', upperRects = '';

      for (var i = 0; i < nParts; i++) {
        var a = i * h, b = (i + 1) * h;
        var minV = Infinity, maxV = -Infinity;
        for (var k = 0; k <= 20; k++) {
          var v = evalFn(a + (k / 20) * h);
          if (v < minV) minV = v;
          if (v > maxV) maxV = v;
        }
        lowerSum += minV * h;
        upperSum += maxV * h;

        var rx = sx(a), rw = sx(b) - sx(a);
        lowerRects += '<rect x="' + rx.toFixed(1) + '" y="' + sy(minV).toFixed(1) + '" width="' + rw.toFixed(1) + '" height="' + (sy(0) - sy(minV)).toFixed(1) + '" fill="rgba(168,85,247,0.30)" stroke="#a855f7" stroke-width="1"/>';
        upperRects += '<rect x="' + rx.toFixed(1) + '" y="' + sy(maxV).toFixed(1) + '" width="' + rw.toFixed(1) + '" height="' + (sy(0) - sy(maxV)).toFixed(1) + '" fill="none" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="3 2"/>';
      }

      var curvePts = [];
      for (var j = 0; j <= 100; j++) {
        var x = j / 100;
        curvePts.push((j === 0 ? 'M' : 'L') + sx(x).toFixed(1) + ',' + sy(evalFn(x)).toFixed(1));
      }

      var exact = exactIntegral();
      container.innerHTML =
        '<div class="viz-card">' +
          '<div class="viz-header">' +
            '<strong>Intuição Visual: Somas Inferior s(f,P) e Superior S(f,P) em [0, 1]</strong>' +
            '<div class="viz-controls">' +
              '<button class="btn btn-sm ' + (fnName === 'x2' ? 'btn-primary' : '') + '" data-rfn="x2">x²</button>' +
              '<button class="btn btn-sm ' + (fnName === 'sin' ? 'btn-primary' : '') + '" data-rfn="sin">sen(πx)</button>' +
              '<button class="btn btn-sm ' + (fnName === 'inv' ? 'btn-primary' : '') + '" data-rfn="inv">1/(1+x)</button>' +
            '</div>' +
          '</div>' +
          '<div class="viz-controls">' +
            '<label class="viz-control-group">Subintervalos n = <strong>' + nParts + '</strong>' +
              '<input type="range" min="2" max="24" step="1" value="' + nParts + '" data-rn/></label>' +
          '</div>' +
          '<div class="viz-svg-wrap">' +
            '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '">' +
              '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="10" fill="rgba(15,23,42,0.35)"/>' +
              lowerRects + upperRects +
              '<line x1="' + pad + '" y1="' + sy(0) + '" x2="' + (W - pad) + '" y2="' + sy(0) + '" stroke="#64748b" stroke-width="1.2"/>' +
              '<path d="' + curvePts.join(' ') + '" fill="none" stroke="#f8fafc" stroke-width="2.2"/>' +
              '<text x="' + (pad + 6) + '" y="20" fill="#d8b4fe" font-size="11">Roxo: s(f,P)   Tracejado azul: S(f,P)</text>' +
            '</svg>' +
          '</div>' +
          '<div class="viz-note">s(f,P) = <strong>' + lowerSum.toFixed(4) + '</strong> ≤ ∫₀¹ f(x)dx = <strong>' + exact.toFixed(4) + '</strong> ≤ S(f,P) = <strong>' + upperSum.toFixed(4) + '</strong> · Diferença S - s = <strong>' + (upperSum - lowerSum).toFixed(4) + '</strong></div>' +
        '</div>';

      container.querySelectorAll('[data-rfn]').forEach(function (b) {
        b.addEventListener('click', function () { fnName = b.getAttribute('data-rfn'); draw(); });
      });
      var sr = container.querySelector('[data-rn]');
      if (sr) sr.addEventListener('input', function () { nParts = Number(sr.value); draw(); });
    }
    draw();
  }

  window.StatVisualizers = {
    mount: function (type, container, options) {
      if (!container) return;
      if (type === 'region2d') renderRegion2DVisualizer(container, options && options.preset);
      else if (type === 'samplingDist') renderSamplingDistVisualizer(container);
      else if (type === 'ci') renderConfidenceIntervalVisualizer(container);
      else if (type === 'likelihood') renderLikelihoodVisualizer(container);
      else if (type === 'bayesTree') renderBayesTreeVisualizer(container);
      else if (type === 'powerTest') renderPowerTestVisualizer(container);
      else if (type === 'taylorApprox') renderTaylorApproxVisualizer(container);
      else if (type === 'riemannSums') renderRiemannSumsVisualizer(container);
    }
  };
})();
