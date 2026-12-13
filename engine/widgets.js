/* 장표 안 시연(도식). 전부 설명용으로 합성한 신호이며 실제 기록이 아니다.
   BCI.widgets[name](host) → { start(), stop(), action(), still() }
   still(): 인쇄·발표자 미리보기·'움직임 줄이기'용 정지 화면. */
window.BCI = window.BCI || {};
(function () {
  var INK = '#16202A', ACC = '#C8402F', MUTE = '#8A8577', GRID = 'rgba(22,32,42,.13)', FONT = '"IBM Plex Mono","Pretendard Variable",monospace';
  var t = function (k, v) { return BCI.t(k, v); };

  function canvasIn(host, hCss) {
    var c = document.createElement('canvas'); c.className = 'w-canvas'; c.style.height = hCss + 'px'; host.appendChild(c);
    var api = { c: c, ctx: c.getContext('2d'), w: 0, h: hCss };
    api.size = function () {            // 무대 좌표(px) 기준. 2배로 그려 확대해도 선명하게.
      var w = c.clientWidth || host.clientWidth || 800; if (w === api.w) return;
      api.w = w; c.width = w * 2; c.height = hCss * 2; api.ctx.setTransform(2, 0, 0, 2, 0, 0);
    };
    return api;
  }
  function bar(host, label) {
    var b = document.createElement('div'); b.className = 'w-bar';
    b.innerHTML = '<span class="w-tag">' + BCI.esc(t('demo_label')) + '</span><span class="w-state"></span><button type="button" class="w-btn"></button>';
    host.appendChild(b);
    return { state: b.querySelector('.w-state'), btn: b.querySelector('.w-btn') };
  }
  function loop(fn) {
    var id = 0, on = false, last = 0;
    function tick(now) { if (!on) return; var dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; fn(dt); id = requestAnimationFrame(tick); }
    return { start: function () { if (on) return; on = true; last = performance.now(); id = requestAnimationFrame(tick); }, stop: function () { on = false; cancelAnimationFrame(id); }, get on() { return on; } };
  }

  /* 1) 알파파: 눈을 감으면 약 10Hz 리듬이 커지고, 뜨면 사라진다. 펜 기록기처럼 흘러간다. */
  function alpha(host) {
    var cv = canvasIn(host, 150), ui = bar(host), RATE = 240, WIN = BCI.FX.val('alpha_window', 's');
    var buf = [], marks = [], closed = true, a = 1, time = 0, acc = 0, rnd = BCI.trace.rng(5), env = 0.8, drift = 0;
    function sample() {
      time += 1 / RATE; a += ((closed ? 1 : 0.06) - a) * 0.035;
      env += (rnd() - 0.5) * 0.05; env = Math.max(0.45, Math.min(1, env)); drift += (rnd() - 0.5) * 0.02; drift *= 0.985;
      var v = Math.sin(time * 6.283 * 10) * a * env + Math.sin(time * 6.283 * 21.3) * 0.16 + (rnd() - 0.5) * 0.3 + drift;
      buf.push(v); if (buf.length > RATE * WIN) { buf.shift(); marks.forEach(function (m) { m.i--; }); }
    }
    function setLabels() { ui.state.textContent = t(closed ? 'w_alpha_closed' : 'w_alpha_open'); ui.btn.textContent = t(closed ? 'w_alpha_btn_open' : 'w_alpha_btn_close'); }
    function draw() {
      cv.size(); var g = cv.ctx, w = cv.w, h = cv.h, mid = h / 2, n = RATE * WIN;
      g.clearRect(0, 0, w, h); g.strokeStyle = GRID; g.lineWidth = 1; g.beginPath();
      for (var s = 0; s <= WIN; s++) { var x = Math.round(s / WIN * w) + 0.5; g.moveTo(x, 0); g.lineTo(x, h); }
      g.moveTo(0, mid + 0.5); g.lineTo(w, mid + 0.5); g.stroke();
      g.font = '15px ' + FONT; g.fillStyle = MUTE; g.fillText('1초', w - w / WIN + 8, h - 8);
      marks.forEach(function (m) { if (m.i < 0) return; var x = m.i / n * w; g.strokeStyle = ACC; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); g.setLineDash([]); g.fillStyle = ACC; g.fillText(m.closed ? '눈 감음' : '눈 뜸', x + 8, 18); });
      g.strokeStyle = INK; g.lineWidth = 2.2; g.lineJoin = 'round'; g.beginPath();
      for (var i = 0; i < buf.length; i++) { var px = i / n * w, py = mid - buf[i] * h * 0.3; i ? g.lineTo(px, py) : g.moveTo(px, py); }
      g.stroke();
      if (buf.length) { g.fillStyle = ACC; g.beginPath(); g.arc(buf.length / n * w, mid - buf[buf.length - 1] * h * 0.3, 5, 0, 6.3); g.fill(); }
    }
    var lp = loop(function (dt) { acc += dt * RATE; while (acc >= 1) { sample(); acc--; } draw(); });
    function toggle() { closed = !closed; marks.push({ i: buf.length, closed: closed }); setLabels(); if (!lp.on) { for (var i = 0; i < RATE * 1.2; i++) sample(); draw(); } }
    ui.btn.addEventListener('click', function (e) { e.stopPropagation(); toggle(); });
    function fillStill() { buf = []; marks = []; closed = true; a = 1; for (var i = 0; i < RATE * WIN; i++) { if (i === Math.round(RATE * WIN * 0.55)) { closed = false; marks.push({ i: i, closed: false }); } sample(); } setLabels(); draw(); }
    setLabels();
    return {
      start: function () { if (BCI.FX.reduced) return fillStill(); if (!buf.length) for (var i = 0; i < RATE * WIN * 0.6; i++) sample(); lp.start(); },
      stop: function () { lp.stop(); }, action: toggle, still: fillStill
    };
  }

  /* 2) EEG 대 BOLD: 같은 자극에 전기는 곧바로, 혈류는 몇 초 뒤에 반응한다. 실제 시간으로 흐른다. */
  function bold(host) {
    var cv = canvasIn(host, 178), ui = bar(host), T = BCI.FX.val('bold_window', 's'), tt = -1, rnd = BCI.trace.rng(9), noise = [];
    for (var i = 0; i < 1400; i++) noise.push((rnd() - 0.5));
    function hrf(x) { if (x <= 0) return 0; var f = Math.pow(x, 5) * Math.exp(-x) / 120 - 0.12 * Math.pow(x, 15) * Math.exp(-x) / 1307674368000; return f / 0.1755; }
    function erp(x) { if (x < 0) return 0; return -0.5 * Math.exp(-Math.pow((x - 0.1) / 0.035, 2)) + 1.0 * Math.exp(-Math.pow((x - 0.3) / 0.07, 2)); }
    function draw() {
      cv.size(); var g = cv.ctx, w = cv.w, h = cv.h, L = 210, R = w - 24, rowH = (h - 30) / 2, upto = tt < 0 ? 0 : Math.min(tt, T);
      g.clearRect(0, 0, w, h); g.font = '16px ' + FONT;
      g.strokeStyle = GRID; g.lineWidth = 1; g.fillStyle = MUTE; g.beginPath();
      for (var s = 0; s <= T; s += 2) { var x = Math.round(L + s / T * (R - L)) + 0.5; g.moveTo(x, 0); g.lineTo(x, h - 24); g.fillText(String(s), x - 5, h - 6); }
      g.stroke(); g.fillText(t('w_bold_axis'), 0, h - 6);
      g.strokeStyle = ACC; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(L + 0.5, 0); g.lineTo(L + 0.5, h - 24); g.stroke(); g.setLineDash([]);
      [['w_bold_eeg', function (x) { return erp(x) * 0.8 + noise[Math.floor(x * 100) % 1400] * 0.14; }, 0.5, INK], ['w_bold_fmri', hrf, 0.82, ACC]].forEach(function (row, ri) {
        var top = ri * rowH, base = top + rowH * row[2];
        g.fillStyle = INK; g.font = '600 19px "Pretendard Variable",sans-serif'; g.fillText(t(row[0]), 0, top + rowH / 2 + 6);
        g.strokeStyle = GRID; g.beginPath(); g.moveTo(L, base + 0.5); g.lineTo(R, base + 0.5); g.stroke();
        if (upto <= 0) return;
        g.strokeStyle = row[3]; g.lineWidth = 2.4; g.lineJoin = 'round'; g.beginPath();
        for (var x = 0; x <= upto; x += 0.01) { var px = L + x / T * (R - L), py = base - row[1](x) * rowH * 0.62; x ? g.lineTo(px, py) : g.moveTo(px, py); }
        g.stroke(); g.lineWidth = 1;
      });
      g.font = '16px ' + FONT;
      if (upto > 0.6) { g.fillStyle = INK; g.fillText('← ' + t('w_bold_fast'), L + 0.45 / T * (R - L) + 14, 20); }
      if (upto > 5.2) { g.fillStyle = ACC; g.fillText('↓ ' + t('w_bold_peak'), L + 5 / T * (R - L) - 8, rowH + 16); }
      if (tt >= 0 && tt < T) { var px2 = L + upto / T * (R - L); g.fillStyle = ACC; g.beginPath(); g.arc(px2, h - 24, 5, 0, 6.3); g.fill(); }
    }
    var lp = loop(function (dt) { tt += dt; draw(); if (tt >= T) { lp.stop(); ui.state.textContent = ''; } });
    function fire() { tt = 0; ui.state.textContent = ''; if (BCI.FX.reduced) { tt = T; draw(); } else lp.start(); }
    ui.btn.textContent = t('w_bold_btn'); ui.state.textContent = t('w_bold_idle');
    ui.btn.addEventListener('click', function (e) { e.stopPropagation(); fire(); });
    return { start: function () { draw(); }, stop: function () { lp.stop(); }, action: fire, still: function () { tt = T; ui.state.textContent = ''; draw(); } };
  }

  /* 3) P300 스펠러: 행·열이 번갈아 깜빡이고, 표적 글자가 든 행·열에서만 300ms 근처의 봉우리가 쌓인다. */
  function p300(host) {
    var cv = canvasIn(host, 380), ui = bar(host), rnd = BCI.trace.rng(3), CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789_';
    var TR = 2, TC = 3, lit = null, n = 0, nt = 0, nn = 0, sumT = new Float32Array(60), sumN = new Float32Array(60), timer = 0, running = false;
    function epoch(isT) { var arr = isT ? sumT : sumN; for (var i = 0; i < 60; i++) { var ms = i * 10; arr[i] += (rnd() - 0.5) * 1.3 + (isT ? Math.exp(-Math.pow((ms - 310) / 70, 2)) * 1.0 - Math.exp(-Math.pow((ms - 180) / 40, 2)) * 0.25 : 0); } }
    function flash() {
      var isRow = rnd() < 0.5, idx = Math.floor(rnd() * 6); if (rnd() < 0.18) idx = isRow ? TR : TC;   // 표적이 든 줄이 너무 드물지 않게
      lit = { row: isRow, idx: idx }; var isT = isRow ? idx === TR : idx === TC; epoch(isT); n++; isT ? nt++ : nn++; draw();
      timer = setTimeout(function () { lit = null; draw(); timer = setTimeout(flash, BCI.FX.val('p300_gap', 'ms')); }, BCI.FX.val('p300_flash', 'ms'));
    }
    function draw() {
      cv.size(); var g = cv.ctx, w = cv.w, h = cv.h, gs = Math.min(h - 8, w * 0.44), cell = gs / 6;
      g.clearRect(0, 0, w, h);
      for (var r = 0; r < 6; r++) for (var c = 0; c < 6; c++) {
        var on = lit && (lit.row ? lit.idx === r : lit.idx === c), isT = r === TR && c === TC, x = c * cell, y = 4 + r * cell;
        g.fillStyle = on ? INK : 'rgba(22,32,42,.05)'; g.fillRect(x + 3, y + 3, cell - 6, cell - 6);
        if (isT) { g.strokeStyle = ACC; g.lineWidth = 3; g.strokeRect(x + 3, y + 3, cell - 6, cell - 6); }
        g.fillStyle = on ? '#F2EEE4' : INK; g.font = '600 ' + Math.round(cell * 0.46) + 'px "Pretendard Variable",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(CH[r * 6 + c], x + cell / 2, y + cell / 2 + 1);
      }
      g.textAlign = 'left'; g.textBaseline = 'alphabetic';
      var L = gs + 70, R = w - 16, top = 46, bot = h - 44, base = bot - (bot - top) * 0.32;
      g.font = '16px ' + FONT; g.strokeStyle = GRID; g.lineWidth = 1; g.fillStyle = MUTE; g.beginPath();
      for (var ms = 0; ms <= 600; ms += 100) { var px = Math.round(L + ms / 600 * (R - L)) + 0.5; g.moveTo(px, top); g.lineTo(px, bot); g.fillText(String(ms), px - 12, bot + 20); }
      g.moveTo(L, base + 0.5); g.lineTo(R, base + 0.5); g.stroke();
      g.fillText(t('w_p300_axis'), L, h - 4);
      g.fillStyle = ACC; g.fillRect(L, 12, 26, 4); g.fillStyle = INK; g.font = '18px "Pretendard Variable",sans-serif'; g.fillText(t('w_p300_legend_t'), L + 36, 20);
      var lw = g.measureText(t('w_p300_legend_t')).width + 70; g.fillStyle = MUTE; g.fillRect(L + lw, 12, 26, 4); g.fillText(t('w_p300_legend_n'), L + lw + 36, 20);
      [[sumN, nn, MUTE, 2], [sumT, nt, ACC, 3]].forEach(function (cu) {
        if (!cu[1]) return; g.strokeStyle = cu[2]; g.lineWidth = cu[3]; g.lineJoin = 'round'; g.beginPath();
        for (var i = 0; i < 60; i++) { var px = L + i / 60 * (R - L), py = base - cu[0][i] / cu[1] * (bot - top) * 0.55; py = Math.max(top - 20, Math.min(bot, py)); i ? g.lineTo(px, py) : g.moveTo(px, py); }
        g.stroke();
      });
      if (nt > 5) { g.fillStyle = ACC; g.font = '600 20px "Pretendard Variable",sans-serif'; g.fillText('P300', L + 310 / 600 * (R - L) - 22, base - (bot - top) * 0.6); }
      ui.state.textContent = t('w_p300_target') + ': P · ' + t('w_p300_count', { n: n });
    }
    function setBtn() { ui.btn.textContent = t(running ? 'w_p300_btn_stop' : 'w_p300_btn_start'); }
    function stop() { running = false; clearTimeout(timer); lit = null; setBtn(); draw(); }
    function toggle() { if (running) return stop(); if (BCI.FX.reduced) { for (var i = 0; i < 60; i++) { var isT = i % 6 === 0; epoch(isT); n++; isT ? nt++ : nn++; } return draw(); } running = true; setBtn(); flash(); }
    ui.btn.addEventListener('click', function (e) { e.stopPropagation(); toggle(); });
    setBtn();
    return {
      start: function () { draw(); }, stop: stop, action: toggle,
      still: function () { if (!n) for (var i = 0; i < 72; i++) { var isT = i % 6 === 0; epoch(isT); n++; isT ? nt++ : nn++; } lit = { row: true, idx: TR }; draw(); }
    };
  }

  BCI.widgets = { alpha: alpha, bold: bold, p300: p300 };
})();
