/* 손맛(움직임) 표. 속도·길이를 바꾸려면 여기 숫자만 고친다.
   '움직임 줄이기'(prefers-reduced-motion)가 켜져 있으면 전부 0이 된다. */
window.BCI = window.BCI || {};
(function () {
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var table = {
    slide_enter:   { ms: 240 },   // 장표가 바뀔 때 내용이 떠오르는 시간
    trace_draw:    { ms: 2600 },  // 표지·섹션 표지에서 뇌파 선이 그려지는 시간
    lightbox:      { ms: 160 },   // 이미지 확대가 열리는 시간
    toast:         { ms: 5200 },  // 안내 문구가 떠 있는 시간
    hint:          { ms: 9000 },  // 처음 열었을 때 키 안내가 떠 있는 시간
    alpha_window:  { s: 4 },      // 알파파 시연: 화면에 보이는 구간(초)
    bold_window:   { s: 14 },     // EEG/BOLD 시연: 전체 구간(초)
    p300_flash:    { ms: 140 },   // P300 시연: 한 번 켜져 있는 시간
    p300_gap:      { ms: 260 }    // P300 시연: 다음 깜빡임까지 간격
  };
  BCI.FX = {
    reduced: reduced,
    table: table,
    ms: function (name) { var r = table[name]; if (!r) throw new Error('effects 표에 없는 이름: ' + name); return reduced && name !== 'toast' && name !== 'hint' ? 0 : r.ms; },
    val: function (name, key) { return table[name][key]; },
    applyCssVars: function (root) {
      root.style.setProperty('--fx-enter', this.ms('slide_enter') + 'ms');
      root.style.setProperty('--fx-trace', this.ms('trace_draw') + 'ms');
      root.style.setProperty('--fx-lightbox', this.ms('lightbox') + 'ms');
    }
  };
})();
