/* 뇌파처럼 보이는 선을 만든다(도식용, 실제 데이터 아님). 같은 seed면 늘 같은 선. */
window.BCI = window.BCI || {};
(function () {
  function rng(seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  /* opts: {alpha:0..1 알파 리듬의 세기, amp: 진폭(px), step: x 간격(px), cycle: 알파 한 주기 폭(px)} */
  function samples(seed, width, opts) {
    opts = opts || {}; var r = rng(seed), step = opts.step || 3, n = Math.ceil(width / step) + 1;
    var amp = opts.amp || 20, cyc = opts.cycle || 26, alpha = opts.alpha == null ? 0.7 : opts.alpha;
    var out = [], env = 0.5, drift = 0, ph = r() * 6.28, ph2 = r() * 6.28;
    for (var i = 0; i < n; i++) {
      var x = i * step;
      env += (r() - 0.5) * 0.09; env = Math.max(0.15, Math.min(1, env));   // 알파가 커졌다 작아졌다(방추형)
      drift += (r() - 0.5) * 0.12; drift *= 0.97;
      var a = Math.sin(ph + x / cyc * 6.283) * env * alpha;
      var b = Math.sin(ph2 + x / (cyc * 0.37) * 6.283) * 0.22 * (1 - alpha * 0.5);
      var noise = (r() - 0.5) * 0.3 * (1 - alpha * 0.4);
      out.push([x, (a + b + noise + drift) * amp]);
    }
    return out;
  }
  function path(seed, width, mid, opts) {
    var s = samples(seed, width, opts), d = '';
    for (var i = 0; i < s.length; i++) d += (i ? 'L' : 'M') + s[i][0].toFixed(1) + ' ' + (mid + s[i][1]).toFixed(1);
    return d;
  }
  BCI.trace = { rng: rng, samples: samples, path: path };
})();
