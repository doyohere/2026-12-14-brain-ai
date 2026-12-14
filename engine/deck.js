/* 넘기기·목록·발표자 화면·확대·인쇄를 맡는 엔진. 내용은 content/ 에서만 온다.
   보기 방식 3가지: 기본(index.html) · 발표자(index.html?presenter) · 인쇄(index.html?print) */
/* 실기 확인 (2026-11-17, macOS · Chrome 헤드리스, file:// 로 직접 열어서):
   - 해시(#S19, #7)로 열기, →/Space/←/클릭/숫자+Enter 넘기기, O·Esc 목록, 이미지 확대와 Esc 닫기
   - S 키 발표자 창: 양방향으로 따라 넘어감. opener 없이 직접 연 ?presenter 창도 따라옴(BroadcastChannel은 file:// 에서도 동작)
   - ?print → PDF 50쪽, 쪽마다 한 장(1920×1080). beforeprint/afterprint 전환은 이벤트를 흉내 내어 확인
   - 폰 세로 390px 폭에서 무대가 화면 폭에 맞게 줄어듦
   - 확인 못 함: Safari·Firefox, 실제 프로젝터 듀얼 모니터, 실제 터치 기기의 밀어 넘기기 */
(function () {
  var root = document.getElementById('deck'), deck = window.DECK, t = BCI.t, el = BCI.el, esc = BCI.esc;
  var q = new URLSearchParams(location.search);
  var mode = q.has('presenter') ? 'presenter' : q.has('print') ? 'print' : q.has('script') ? 'script' : 'show';
  var W = BCI.STAGE.W, H = BCI.STAGE.H;

  /* ── 1. 내용 검사: 사람보다 검사기가 먼저 잡는다 ───────────────────────── */
  var check;
  try { check = BCI.validator.validate(deck, BCI.UI, window.DECK_REFS); }
  catch (e) { check = { errors: [{ where: 'content/slides.js', problem: '검사 중 오류: ' + e.message, fix: '최근에 고친 부분의 따옴표·쉼표·괄호를 확인하세요.' }], warnings: [] }; }
  if (check.errors.length) {
    var ui = BCI.UI || {};
    root.className = 'mode-error';
    root.innerHTML = '<div class="errors"><h1>' + esc(ui.error_title || '콘텐츠 오류') + ' · ' + check.errors.length + '건</h1><p>' + esc(ui.error_lead || '') + '</p><ol>' +
      check.errors.map(function (e) { return '<li><b>' + esc(e.where) + '</b><span>' + esc(e.problem) + '</span><em>고치는 법: ' + esc(e.fix) + '</em></li>'; }).join('') + '</ol></div>';
    return;
  }
  check.warnings.forEach(function (w) { console.warn('[내용 점검] ' + w.where + ' — ' + w.problem); });

  if (q.has('still')) BCI.FX.reduced = true;   // ?still: 움직임 없이 (스크린샷용)
  BCI.FX.applyCssVars(document.documentElement);
  var slides = deck.slides, N = slides.length, cur = -1;
  var sectionStarts = (deck.sections || []).map(function (_, i) { return slides.findIndex(function (s) { return s.layout === 'section' && s.section === i; }); });
  var apxSecIdx = (deck.sections || []).findIndex(function (sec) { return sec.title === '부록'; });
  var mainTotal = apxSecIdx >= 0 && sectionStarts[apxSecIdx] >= 0 ? sectionStarts[apxSecIdx] : N;
  function ctxFor(i) { return { index: i, total: N, mainTotal: mainTotal, apxSecIdx: apxSecIdx, sections: deck.sections || [], slides: slides, meta: deck.meta || {}, sectionStarts: sectionStarts }; }
  function indexOfId(id) { return slides.findIndex(function (s) { return s.id === id; }); }
  function fromHash() {
    var h = decodeURIComponent(location.hash.replace(/^#\/?/, '')); if (!h) return -1;
    if (/^\d+$/.test(h)) return Math.min(N, Math.max(1, +h)) - 1;
    return indexOfId(h);
  }
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { } } };
  var NOTE_STORE_KEY = 'bci-deck-notes-edits-v1';
  var origNotes = {}; slides.forEach(function (s) { origNotes[s.id] = s.notes || ''; });
  var noteEdits = {};
  try { var rawNE = store.get(NOTE_STORE_KEY); if (rawNE) noteEdits = JSON.parse(rawNE) || {}; } catch (e) { noteEdits = {}; }
  slides.forEach(function (s) { if (noteEdits[s.id] != null) s.notes = noteEdits[s.id]; });
  function hasNoteEdits() { return Object.keys(noteEdits).length > 0; }
  function saveNoteEdit(id, val, silent) {
    var clean = String(val == null ? '' : val);
    if (clean === origNotes[id]) delete noteEdits[id]; else noteEdits[id] = clean;
    var s = slides[indexOfId(id)]; if (s) s.notes = noteEdits[id] != null ? noteEdits[id] : origNotes[id];
    store.set(NOTE_STORE_KEY, JSON.stringify(noteEdits));
    if (!silent) send('note-edit', { slideId: id, text: s ? s.notes : clean, isOrig: noteEdits[id] == null });
  }
  function buildSlidesJsText() {
    var copy = JSON.parse(JSON.stringify(deck));
    return '/* ═══════════════════════════════════════════════════════════════════════════\n   장표 내용 — 「' + ((copy.meta && copy.meta.title) || '뇌와 AI') + '」\n   ═══════════════════════════════════════════════════════════════════════════ */\nwindow.DECK = ' + JSON.stringify(copy, null, 2) + ';\n';
  }
  var fileHandle = null;
  function exportSlidesJs() {
    var content = buildSlidesJsText();
    if (window.showSaveFilePicker) {
      var p = fileHandle ? Promise.resolve(fileHandle) : window.showSaveFilePicker({ suggestedName: 'slides.js', types: [{ description: 'JavaScript', accept: { 'application/javascript': ['.js'] } }] });
      p.then(function (h) { fileHandle = h; return h.createWritable(); })
        .then(function (w) { return w.write(content).then(function () { return w.close(); }); })
        .then(function () { toast('slides.js 파일에 직접 저장했습니다!', 2200); })
        .catch(function (err) { if (err && err.name !== 'AbortError') downloadSlidesJs(content); });
      return;
    }
    downloadSlidesJs(content);
  }
  function downloadSlidesJs(content) {
    var blob = new Blob([content], { type: 'application/javascript;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'slides.js';
    a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    toast('수정된 slides.js를 내려받았습니다 (content/slides.js에 덮어쓰기)', 2800);
  }
  function openNoteEditor(hostEl, s, onDone, compact) {
    var wrap = el('div', 'note-edit-wrap');
    var ta = document.createElement('textarea'); ta.className = 'note-editor'; ta.value = s.notes || '';
    var bar = el('div', 'note-edit-bar');
    var bSave = el('button', 'primary', '저장'); bSave.type = 'button';
    var bCancel = el('button', '', '취소'); bCancel.type = 'button';
    var bOrig = el('button', '', '원본 복구'); bOrig.type = 'button';
    var bFile = el('button', '', 'slides.js 저장'); bFile.type = 'button';
    var st = el('span', 'note-saved-badge', compact ? '' : '⌘/Ctrl+Enter 저장 · 자동 브라우저 반영');
    function commit() { saveNoteEdit(s.id, ta.value); onDone(); }
    bSave.onclick = commit;
    bCancel.onclick = function () { onDone(); };
    bOrig.onclick = function () { ta.value = origNotes[s.id] || ''; saveNoteEdit(s.id, ta.value); onDone(); };
    bFile.onclick = function () { saveNoteEdit(s.id, ta.value); exportSlidesJs(); };
    ta.addEventListener('keydown', function (e) { if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); commit(); } if (e.key === 'Escape') { e.preventDefault(); onDone(); } });
    bar.append(bSave, bCancel, bOrig, bFile, st);
    wrap.append(ta, bar);
    hostEl.innerHTML = ''; hostEl.appendChild(wrap);
    ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
  }

  /* 이미지가 빠졌을 때: 장표 안 자리표시와 함께 한 번 알려 준다 */
  var missing = [];
  BCI.reportRuntimeError = function (src) { if (missing.indexOf(src) < 0) { missing.push(src); console.error('[이미지 없음] ' + src); toast(t('img_missing') + ': ' + src); } };

  /* 위젯 */
  function mountWidgets(slide) {
    slide.querySelectorAll('.widget').forEach(function (host) { if (!host._w) host._w = BCI.widgets[host.dataset.widget](host); });
  }
  function eachWidget(slide, fn) { if (slide) slide.querySelectorAll('.widget').forEach(function (h) { if (h._w) fn(h._w); }); }

  /* 안내 문구 */
  var toastEl, toastTimer;
  function toast(text, ms) {
    if (!toastEl) { toastEl = el('div', 'toast'); root.appendChild(toastEl); }
    toastEl.textContent = text; toastEl.classList.add('on'); clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, ms || BCI.FX.ms('toast'));
  }

  /* ── 2. 창 사이 동기화: BroadcastChannel + 창 참조(postMessage) + storage 이벤트 ──
     file:// 로 열면 브라우저에 따라 BroadcastChannel이 막힐 수 있어 세 길을 모두 쓴다. */
  var me = Math.random().toString(36).slice(2), child = null, linked = false, bc = null, onLink = function () { };
  var VER = String((deck.meta && deck.meta.version) || 1), SYNC_KEY = 'bci-deck-sync-v' + VER;   // v1과 v2를 같이 열어도 서로 따라 넘어가지 않게
  try { bc = new BroadcastChannel('bci-deck-v' + VER); bc.onmessage = function (e) { receive(e.data); }; } catch (e) { }
  window.addEventListener('message', function (e) { receive(e.data); });
  window.addEventListener('storage', function (e) { if (e.key === SYNC_KEY && e.newValue) { try { receive(JSON.parse(e.newValue)); } catch (x) { } } });
  function send(type, extra) {
    var msg = Object.assign({ bci: 1, type: type, src: me, id: cur >= 0 ? slides[cur].id : null, at: Date.now() }, extra || {});
    try { if (bc) bc.postMessage(msg); } catch (e) { }
    try { if (child && !child.closed) child.postMessage(msg, '*'); } catch (e) { }
    try { if (window.opener && !window.opener.closed) window.opener.postMessage(msg, '*'); } catch (e) { }
    store.set(SYNC_KEY, JSON.stringify(msg));
  }
  function receive(msg) {
    if (!msg || msg.bci !== 1 || msg.src === me) return;
    if (!linked) { linked = true; onLink(); }
    if (msg.type === 'hello') return send('goto');
    if (msg.type === 'goto' && msg.id) { var i = indexOfId(msg.id); if (i >= 0 && i !== cur) go(i, { silent: true }); }
    if (msg.type === 'reveal' && cur >= 0 && frames && frames[cur] && frames[cur]._slide) frames[cur]._slide.classList.add('is-revealed');
    if (msg.type === 'note-edit' && msg.slideId) {
      saveNoteEdit(msg.slideId, msg.isOrig ? origNotes[msg.slideId] : msg.text, true);
      if (mode === 'presenter') go(cur, { force: true, silent: true }); else fillNotes();
    }
  }

  /* ════════════════════ 발표자 화면 ════════════════════ */
  if (mode === 'presenter') return presenter();
  /* ════════════════════ 인쇄 보기 ════════════════════ */
  if (mode === 'print') return printView();
  /* ════════════════════ 대본 모아 보기 ════════════════════ */
  if (mode === 'script') return scriptView();

  /* ════════════════════ 기본(슬라이드) 화면 ════════════════════ */
  root.className = 'mode-show';
  var framesEl = el('div', 'frames'); root.appendChild(framesEl);
  var frames = slides.map(function (s, i) {
    var f = el('div', 'frame'); f.dataset.i = i;
    f.appendChild(el('div', 'frame-label', '<b>' + (i + 1) + '</b> ' + esc(s.short || s.title || s.id)));
    framesEl.appendChild(f); return f;
  });
  function ensure(i) {
    if (i < 0 || i >= N) return null; var f = frames[i];
    if (!f._slide) { f._slide = BCI.renderSlide(slides[i], ctxFor(i)); f.insertBefore(f._slide, f.firstChild); }
    return f._slide;
  }
  /* 노트 같이 보기(N): 발표자 창을 못 쓸 때, 같은 창 아래쪽에 노트를 띄운다 */
  var NP_RATIO = 0.38, notesOn = false;
  function rescale() { root.style.setProperty('--k', Math.min(innerWidth / W, innerHeight * (notesOn ? 1 - NP_RATIO : 1) / H)); }
  window.addEventListener('resize', rescale); rescale();

  function go(i, opts) {
    opts = opts || {};
    if (i < 0) { if (!opts.silent) toast(t('first_slide'), 1500); return; }
    if (i >= N) { if (!opts.silent) toast(t('last_slide'), 1500); return; }
    if (i === cur && !opts.force) return;
    var changed = i !== cur;
    if (cur >= 0) { frames[cur].classList.remove('active'); eachWidget(frames[cur]._slide, function (w) { w.stop(); }); if (frames[cur]._slide) [].forEach.call(frames[cur]._slide.querySelectorAll('.fig.has-media'), function (f) { f._stopMedia(); }); }
    cur = i; var slide = ensure(i); frames[i].classList.add('active');
    if (!root.classList.contains('overview')) { BCI.fitFigures(slide); mountWidgets(slide); eachWidget(slide, function (w) { w.start(); }); }
    if (changed) { slide.classList.remove('enter'); if (slides[i].revealTitle) slide.classList.remove('is-revealed'); void slide.offsetWidth; slide.classList.add('enter'); }   // 등장 효과 다시 재생
    ensure(i + 1);                                                                          // 다음 장 이미지를 미리 불러 둔다
    try { history.replaceState(null, '', '#' + slides[i].id); } catch (e) { location.hash = slides[i].id; }
    document.title = (slides[i].short || slides[i].title || '').replace(/\*\*/g, '') + ' — ' + ((deck.meta && deck.meta.title) || '');
    store.set('bci-deck-last-v' + VER, slides[i].id);
    if (changed && i > 0 && !npT0) npT0 = Date.now();
    fillNotes();
    if (!opts.silent) send('goto');
  }
  var next = function () {
    var cs = cur >= 0 ? frames[cur]._slide : null;
    if (cs && cs.classList.contains('hide-title') && !cs.classList.contains('is-revealed')) {
      cs.classList.add('is-revealed');
      send('reveal');
      return;
    }
    go(cur + 1);
  }, prev = function () { go(cur - 1); };
  window.addEventListener('hashchange', function () { var i = fromHash(); if (i >= 0) go(i); });

  /* 장표 목록 */
  function overview(on) {
    if (on == null) on = !root.classList.contains('overview');
    closeLightbox(); help(false);
    if (on) {
      for (var i = 0; i < N; i++) ensure(i);
      root.classList.add('overview');
      frames.forEach(function (f) { BCI.fitFigures(f._slide); mountWidgets(f._slide); eachWidget(f._slide, function (w) { w.stop(); w.still(); }); });
      frames[cur].scrollIntoView({ block: 'center' });
    } else { root.classList.remove('overview'); window.scrollTo(0, 0); go(cur, { force: true, silent: true }); }
  }
  var ovHead = el('div', 'ov-head', '<b>' + esc(t('overview_title')) + '</b><span>' + esc(t('overview_hint')) + '</span>'); root.appendChild(ovHead);

  /* 이미지 확대 */
  var lb = el('div', 'lightbox', '<img alt=""><div class="lb-cap"></div><div class="lb-hint">' + esc(t('zoom_hint')) + '</div>'); root.appendChild(lb);
  function openLightbox(img) { lb.querySelector('img').src = img.src; lb.querySelector('.lb-cap').innerHTML = (img.dataset.caption ? '<b>' + esc(img.dataset.caption) + '</b>' : '') + '<span>' + esc(img.dataset.credit) + '</span>'; lb.classList.add('on'); }
  function closeLightbox() { var was = lb.classList.contains('on'); lb.classList.remove('on'); return was; }

  /* 도움말 */
  var helpEl = el('div', 'help', '<div class="help-card"><h3>' + esc(t('help_title')) + '</h3><table>' + t('help_rows').map(function (r) { return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</table><p>' + esc(t('help_close')) + '</p></div>'); root.appendChild(helpEl);
  function help(on) { if (on == null) on = !helpEl.classList.contains('on'); helpEl.classList.toggle('on', on); }

  var np = el('div', 'np', '<div class="np-body"></div><div class="np-side"><div class="np-count"></div><div class="np-next"></div><div class="np-meters"><span><em>' + esc(t('pv_elapsed')) + '</em><b class="np-timer">00:00</b></span><span><em>' + esc(t('pv_clock')) + '</em><b class="np-clock"></b></span></div><div class="np-btns"><button data-np="smaller">가−</button><button data-np="bigger">가＋</button><button data-np="edit" class="note-mini-btn">수정</button><button data-np="export" class="note-mini-btn" hidden>파일저장</button><button data-np="reset">' + esc(t('pv_reset')) + '</button></div></div>');
  root.appendChild(np);
  var npT0 = 0, npFs = +(store.get('bci-deck-np-size') || 24), npEditing = false;
  function npSetFs(v) { npFs = Math.max(14, Math.min(44, v)); np.querySelector('.np-body').style.fontSize = npFs + 'px'; store.set('bci-deck-np-size', String(npFs)); }
  npSetFs(npFs);
  function fillNotes() {
    if (!notesOn || cur < 0) return;
    var expBtn = np.querySelector('[data-np="export"]'); if (expBtn) { expBtn.hidden = !hasNoteEdits(); expBtn.classList.toggle('has-edits', hasNoteEdits()); }
    if (npEditing) return;
    var s = slides[cur], html = '';
    if (s.caution && s.caution.length) html += '<div class="pv-caution"><b>' + esc(t('pv_caution')) + '</b><ul>' + s.caution.map(function (c) { return '<li>' + BCI.md(c) + '</li>'; }).join('') + '</ul></div>';
    html += s.notes ? String(s.notes).split(/\n\s*\n/).map(function (p) { return '<p>' + BCI.md(p) + '</p>'; }).join('') : '<p class="none">' + esc(t('pv_no_notes')) + '</p>';
    var body = np.querySelector('.np-body'); body.innerHTML = html; body.scrollTop = 0;
    np.querySelector('.np-count').textContent = cur >= mainTotal ? ('부록 ' + (cur - mainTotal + 1)) : ((cur + 1) + ' / ' + mainTotal);
    np.querySelector('.np-next').textContent = cur + 1 < N ? t('pv_next') + ' · ' + (slides[cur + 1].short || slides[cur + 1].title || '').replace(/\*\*/g, '') : t('pv_end');
  }
  var npClock = new Intl.DateTimeFormat('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false });
  setInterval(function () {
    if (!notesOn) return;
    var sec = npT0 ? Math.floor((Date.now() - npT0) / 1000) : 0, p = function (n) { return String(n).padStart(2, '0'); };
    np.querySelector('.np-timer').textContent = (sec >= 3600 ? Math.floor(sec / 3600) + ':' : '') + p(Math.floor(sec % 3600 / 60)) + ':' + p(sec % 60);
    np.querySelector('.np-clock').textContent = npClock.format(new Date());
  }, 500);
  np.addEventListener('click', function (e) {
    var b = e.target.closest('[data-np]'); if (!b) return;
    if (b.dataset.np === 'bigger') npSetFs(npFs + 2);
    else if (b.dataset.np === 'smaller') npSetFs(npFs - 2);
    else if (b.dataset.np === 'edit') {
      if (npEditing) return;
      npEditing = true;
      openNoteEditor(np.querySelector('.np-body'), slides[cur], function () { npEditing = false; fillNotes(); }, true);
    } else if (b.dataset.np === 'export') exportSlidesJs();
    else npT0 = 0;
    b.blur();
  });
  function toggleNotes(on) {
    notesOn = on == null ? !notesOn : on;
    root.classList.toggle('notes-on', notesOn); store.set('bci-deck-np-on', notesOn ? '1' : '');
    rescale(); fillNotes(); if (cur >= 0) go(cur, { force: true, silent: true });
  }

  function openPresenter() {
    child = window.open(location.pathname + '?presenter#' + slides[cur].id, 'bci-presenter', 'popup=yes,width=1360,height=880');
    if (!child) return toast(t('popup_blocked'), 12000);
    setTimeout(function () { send('goto'); }, 800);
  }
  function fullscreen() {
    if (document.fullscreenElement) return document.exitFullscreen();
    var p = document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
    if (p && p.catch) p.catch(function () { toast(t('fullscreen_fail')); }); else if (!p) toast(t('fullscreen_fail'));
  }

  /* 클릭: 빈 곳은 다음 장, 왼쪽 가장자리는 이전 장. 이미지·링크·시연 버튼은 각자 일을 한다. */
  root.addEventListener('click', function (e) {
    var tg = e.target;
    if (lb.classList.contains('on')) { closeLightbox(); return; }
    if (helpEl.classList.contains('on')) { help(false); return; }
    if (root.classList.contains('overview')) { var f = tg.closest('.frame'); if (f) { cur = +f.dataset.i; overview(false); send('goto'); } return; }
    if (tg.closest('a, button, .widget, video, audio, .np')) return;
    var fig = tg.closest('.fig img'); if (fig) { openLightbox(fig); return; }
    var jump = tg.closest('[data-goto]'); if (jump) { var j = indexOfId(jump.dataset.goto); if (j >= 0) return go(j); }
    if (e.clientX < innerWidth * 0.12) prev(); else next();
  });

  var numBuf = '';
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target && /^(VIDEO|AUDIO|TEXTAREA|INPUT|SELECT)$/.test(e.target.tagName)) return;   // 입력·영상 조작 중에는 장표를 넘기지 않는다
    var k = e.key;
    if (lb.classList.contains('on')) { closeLightbox(); e.preventDefault(); return; }
    if (helpEl.classList.contains('on')) { help(false); e.preventDefault(); return; }
    if (/^\d$/.test(k)) { numBuf += k; toast('→ ' + numBuf + ' ⏎', 2500); return; }
    if (k === 'Enter' && numBuf) { var n = +numBuf; numBuf = ''; if (n >= 1 && n <= N) { if (root.classList.contains('overview')) { cur = n - 1; overview(false); send('goto'); } else go(n - 1); } else toast(t('goto_miss', { n: n, max: N })); return; }
    numBuf = '';
    if (k === 'Escape' || k === 'o' || k === 'O' || k === 'ㅐ') { if (k === 'Escape' && document.fullscreenElement) return; overview(); e.preventDefault(); return; }
    if (root.classList.contains('overview')) {
      var cols = Math.max(1, Math.round(framesEl.clientWidth / frames[0].offsetWidth)), d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[k];
      if (d) { var ni = Math.max(0, Math.min(N - 1, cur + d)); frames[cur].classList.remove('active'); cur = ni; frames[cur].classList.add('active'); frames[cur].scrollIntoView({ block: 'nearest' }); e.preventDefault(); }
      else if (k === 'Enter' || k === ' ') { overview(false); send('goto'); e.preventDefault(); }
      return;
    }
    switch (k) {
      case 'ArrowRight': case 'ArrowDown': case 'PageDown': case ' ': case 'Enter': next(); break;
      case 'ArrowLeft': case 'ArrowUp': case 'PageUp': case 'Backspace': prev(); break;
      case 'Home': go(0); break;
      case 'End': go(N - 1); break;
      case 'f': case 'F': case 'ㄹ': fullscreen(); break;
      case 's': case 'S': case 'ㄴ': openPresenter(); break;
      case 'n': case 'N': case 'ㅜ': toggleNotes(); break;
      case 'k': case 'K': case 'ㅏ': location.href = location.pathname + '?script#' + slides[cur].id; break;
      case '=': case '+': if (notesOn) npSetFs(npFs + 2); break;
      case '-': if (notesOn) npSetFs(npFs - 2); break;
      case 'd': case 'D': case 'ㅇ': eachWidget(frames[cur]._slide, function (w) { w.action(); }); break;
      case 'p': case 'P': case 'ㅔ': location.href = location.pathname + '?print#' + slides[cur].id; break;
      case 'e': case 'E': case 'ㄷ': if (deck.meta && deck.meta.reviewPage === false) break; location.href = ((deck.meta && deck.meta.reviewPage) || 'review.html') + '#' + slides[cur].id; break;
      case 'b': case 'B': case 'ㅠ': location.href = 'plan.html#' + slides[cur].id; break;
      case '?': case 'h': case 'H': case 'ㅗ': help(); break;
      default: return;
    }
    e.preventDefault();
  });

  /* 터치: 옆으로 밀어 넘기기 (세로로 더 많이 움직였으면 무시) */
  var tx0 = null, ty0 = 0;
  root.addEventListener('touchstart', function (e) { if (e.touches.length === 1) { tx0 = e.touches[0].clientX; ty0 = e.touches[0].clientY; } }, { passive: true });
  root.addEventListener('touchend', function (e) {
    if (tx0 == null || root.classList.contains('overview')) return;
    var dx = e.changedTouches[0].clientX - tx0, dy = e.changedTouches[0].clientY - ty0; tx0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { e.preventDefault(); dx < 0 ? next() : prev(); }
  });

  /* ⌘P 를 바로 눌러도 한 장에 한 슬라이드로 나오게 한다 */
  window.addEventListener('beforeprint', function () {
    for (var i = 0; i < N; i++) ensure(i);
    root.classList.add('printing');
    frames.forEach(function (f) { BCI.fitFigures(f._slide); mountWidgets(f._slide); eachWidget(f._slide, function (w) { w.stop(); w.still(); }); });
  });
  window.addEventListener('afterprint', function () { root.classList.remove('printing'); go(cur, { force: true, silent: true }); });

  if (q.has('notes') || store.get('bci-deck-np-on')) { notesOn = true; root.classList.add('notes-on'); rescale(); }
  var start = fromHash(); if (start < 0) start = 0;
  go(start, { silent: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { go(cur, { force: true, silent: true }); });
  var seen = false; try { seen = sessionStorage.getItem('bci-deck-hint'); sessionStorage.setItem('bci-deck-hint', '1'); } catch (e) { }
  if (!seen && !q.has('still')) toast(t('hint'), BCI.FX.ms('hint'));
  send('goto');
  window.BCI.deck = { go: go, next: next, prev: prev, overview: overview, get index() { return cur; } };

  /* ════════════════════ 대본 모아 보기 구현 ════════════════════
     장표 번호 · 제목 · 주의 · 노트를 한 줄로 이어 붙인 글. 종이로 뽑거나 휴대폰·태블릿으로 열어 두고 읽는다. */
  function scriptView() {
    root.className = 'mode-script';
    var total = slides.reduce(function (a, s) { return a + String(s.notes || '').replace(/\s/g, '').length; }, 0);
    var html = '<div class="sc"><div class="sc-head"><h1>' + esc((deck.meta && deck.meta.title) || '') + ' · ' + esc(t('sc_title')) + '</h1><p>' + esc(t('sc_lead', { n: N, chars: total.toLocaleString('ko-KR') })) + '</p></div>';
    slides.forEach(function (s, i) {
      var title = (s.title || s.short || s.id).replace(/\*\*/g, '');
      html += '<section class="sc-item' + (s.layout === 'section' || s.layout === 'cover' ? ' sc-sec' : '') + '" id="sc-' + esc(s.id) + '"><h2><a href="' + location.pathname + '#' + esc(s.id) + '"><b>' + (i + 1) + '</b> ' + esc(title) + '</a>' + (s.kicker ? '<span>' + esc(s.kicker) + '</span>' : '') + '</h2>';
      var media = []; (s.images || []).forEach(function (im) { if (im.video) media.push(t('sc_video')); if (im.audio) media.push(t('sc_audio')); if (im.embed) media.push(t('sc_embed')); }); if (s.widget) media.push(t('sc_demo'));
      if (media.length) html += '<p class="sc-media">' + esc(media.join(' · ')) + '</p>';
      if (s.caution && s.caution.length) html += '<ul class="sc-caution">' + s.caution.map(function (c) { return '<li>' + BCI.md(c) + '</li>'; }).join('') + '</ul>';
      html += s.notes ? String(s.notes).split(/\n\s*\n/).map(function (p) { return '<p>' + BCI.md(p) + '</p>'; }).join('') : '';
      html += '</section>';
    });
    root.innerHTML = html + '</div>';
    document.title = t('sc_title') + ' — ' + ((deck.meta && deck.meta.title) || '');
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') location.href = location.pathname + location.hash; });
    var h = decodeURIComponent(location.hash.replace(/^#\/?/, '')), target = h && document.getElementById('sc-' + h); if (target) target.scrollIntoView();
  }

  /* ════════════════════ 인쇄 보기 구현 ════════════════════ */
  function printView() {
    root.className = 'mode-print';
    root.appendChild(el('div', 'print-banner', esc(t('print_banner'))));
    var wrap = el('div', 'frames'); root.appendChild(wrap);
    var list = slides.map(function (s, i) { var f = el('div', 'frame'); var sl = BCI.renderSlide(s, ctxFor(i)); f.appendChild(sl); wrap.appendChild(f); return sl; });
    function fit() { root.style.setProperty('--pk', Math.min(1, (innerWidth - 32) / W)); }
    window.addEventListener('resize', fit); fit();
    function settle() { list.forEach(function (sl) { BCI.fitFigures(sl); mountWidgets(sl); eachWidget(sl, function (w) { w.stop(); w.still(); }); }); }
    settle();
    var imgs = Array.prototype.slice.call(document.images), left = imgs.length;
    function done() { if (--left <= 0) { settle(); document.documentElement.dataset.ready = '1'; } }
    imgs.forEach(function (im) { if (im.complete) done(); else { im.addEventListener('load', done); im.addEventListener('error', done); } });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(settle);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') location.href = location.pathname + location.hash; });
    var i0 = fromHash(); if (i0 > 0) setTimeout(function () { list[i0].scrollIntoView(); }, 50);
  }

  /* ════════════════════ 발표자 화면 구현 ════════════════════ */
  function presenter() {
    root.className = 'mode-presenter';
    root.innerHTML =
      '<div class="pv">' +
      '<div class="pv-main"><div class="pv-label"><b>' + esc(t('pv_now')) + '</b><span class="pv-count"></span></div><div class="pv-frame now"></div></div>' +
      '<div class="pv-side">' +
      '<div class="pv-label"><b>' + esc(t('pv_next')) + '</b><span class="pv-nexttitle"></span></div><div class="pv-frame nxt"></div>' +
      '<div class="pv-meters"><div class="pv-meter"><span>' + esc(t('pv_elapsed')) + '</span><b class="pv-timer">00:00</b><em class="pv-timer-state"></em></div>' +
      '<div class="pv-meter"><span>' + esc(t('pv_clock')) + '</span><b class="pv-clock"></b></div></div>' +
      '<div class="pv-btns"><button data-a="toggle"></button><button data-a="reset">' + esc(t('pv_reset')) + '</button><button data-a="prev">' + esc(t('pv_prev')) + '</button><button data-a="next" class="primary">' + esc(t('pv_next_btn')) + '</button></div>' +
      '<div class="pv-link"></div>' +
      '</div>' +
      '<div class="pv-notes"><div class="pv-notes-head"><b>' + esc(t('pv_notes')) + '</b><span class="pv-font">' + esc(t('pv_font')) + ' <button data-a="smaller">−</button><button data-a="bigger">＋</button><button data-a="edit-note" class="note-mini-btn">노트 수정</button><button data-a="export-slides" class="note-mini-btn" hidden>slides.js 저장</button></span></div><div class="pv-notes-body"></div></div>' +
      '</div>';
    var $ = function (s) { return root.querySelector(s); };
    var nowF = $('.pv-frame.now'), nxtF = $('.pv-frame.nxt'), body = $('.pv-notes-body');

    /* 경과 시간: 새로고침해도 이어진다 */
    var tm = { acc: 0, since: null };
    try { tm = JSON.parse(store.get('bci-deck-timer')) || tm; } catch (e) { }
    function saveTm() { store.set('bci-deck-timer', JSON.stringify(tm)); }
    function elapsed() { return tm.acc + (tm.since ? Date.now() - tm.since : 0); }
    function fmt(ms) { var s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60, p = function (n) { return String(n).padStart(2, '0'); }; return (h ? h + ':' : '') + p(m) + ':' + p(ss); }
    var clockFmt = new Intl.DateTimeFormat('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false });
    function tick() {
      $('.pv-timer').textContent = fmt(elapsed()); $('.pv-clock').textContent = clockFmt.format(new Date());
      $('.pv-timer-state').textContent = tm.since ? '' : (tm.acc ? t('pv_pause') : t('pv_timer_idle'));
      $('[data-a=toggle]').textContent = tm.since ? t('pv_pause') : t('pv_start');
    }
    setInterval(tick, 500);
    function toggleTimer() { if (tm.since) { tm.acc = elapsed(); tm.since = null; } else tm.since = Date.now(); saveTm(); tick(); }

    var fs = +(store.get('bci-deck-notes-size') || 26);
    function setFs(v) { fs = Math.max(16, Math.min(48, v)); body.style.fontSize = fs + 'px'; store.set('bci-deck-notes-size', String(fs)); }
    setFs(fs);

    function put(frame, i) {
      frame.innerHTML = ''; if (i >= N) { frame.appendChild(el('div', 'pv-end', esc(t('pv_end')))); return; }
      var sl = BCI.renderSlide(slides[i], ctxFor(i)); frame.appendChild(sl);
      sl.style.transform = 'scale(' + frame.clientWidth / W + ')';
      BCI.fitFigures(sl); mountWidgets(sl); eachWidget(sl, function (w) { w.still(); });
    }
    function rescalePv() { [nowF, nxtF].forEach(function (f) { var sl = f.querySelector('.slide'); if (sl) sl.style.transform = 'scale(' + f.clientWidth / W + ')'; }); }
    window.addEventListener('resize', rescalePv);

    var pvRevealed = false;
    function goP(i, opts) {
      opts = opts || {}; if (i < 0 || i >= N || (i === cur && !opts.force)) return;
      var forward = i > cur && cur >= 0; cur = i; var s = slides[i];
      pvRevealed = !s.revealTitle;
      put(nowF, i); put(nxtF, i + 1);
      $('.pv-count').textContent = (i >= mainTotal ? '부록 ' + (i - mainTotal + 1) : (i + 1) + ' / ' + mainTotal) + (/^S\d+/.test(s.id) ? ' · ' + s.id : '');
      $('.pv-nexttitle').textContent = i + 1 < N ? (slides[i + 1].short || slides[i + 1].title || '').replace(/\*\*/g, '') : '';
      var html = '';
      if (s.caution && s.caution.length) html += '<div class="pv-caution"><b>' + esc(t('pv_caution')) + '</b><ul>' + s.caution.map(function (c) { return '<li>' + BCI.md(c) + '</li>'; }).join('') + '</ul></div>';
      html += s.notes ? String(s.notes).split(/\n\s*\n/).map(function (p) { return '<p>' + BCI.md(p) + '</p>'; }).join('') : '<p class="none">' + esc(t('pv_no_notes')) + '</p>';
      if (s.links && s.links.length) html += '<p class="pv-links">' + s.links.map(function (l) { return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">↗ ' + esc(l.label) + '</a>'; }).join('') + '</p>';
      var expBtnP = $('[data-a="export-slides"]'); if (expBtnP) { expBtnP.hidden = !hasNoteEdits(); expBtnP.classList.toggle('has-edits', hasNoteEdits()); }
      body.innerHTML = html; body.scrollTop = 0;
      try { history.replaceState(null, '', '?presenter#' + s.id); } catch (e) { }
      document.title = '발표자 · ' + (i + 1) + '/' + N;
      if (forward && !tm.since && !tm.acc && !opts.silent) { tm.since = Date.now(); saveTm(); }   // 첫 장을 넘기면 시계가 돈다
      tick();
      if (!opts.silent) send('goto');
    }
    go = goP;   // receive()가 부르는 go를 발표자용으로 바꾼다
    onLink = function () { var l = $('.pv-link'); l.textContent = t('pv_linked'); l.classList.add('ok'); };
    $('.pv-link').textContent = t('pv_unlinked');

    function nextP() { if (!pvRevealed) { pvRevealed = true; send('reveal'); return; } goP(cur + 1); }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return;
      var a = b.dataset.a;
      if (a === 'next') nextP(); else if (a === 'prev') goP(cur - 1);
      else if (a === 'toggle') toggleTimer(); else if (a === 'reset') { tm = { acc: 0, since: null }; saveTm(); tick(); }
      else if (a === 'bigger') setFs(fs + 2); else if (a === 'smaller') setFs(fs - 2);
      else if (a === 'edit-note') openNoteEditor(body, slides[cur], function () { goP(cur, { force: true, silent: true }); }, false);
      else if (a === 'export-slides') exportSlidesJs();
      b.blur();
    });
    document.addEventListener('keydown', function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target && /^(TEXTAREA|INPUT|SELECT)$/.test(e.target.tagName)) return;
      switch (e.key) {
        case 'ArrowRight': case 'ArrowDown': case 'PageDown': case ' ': case 'Enter': nextP(); break;
        case 'ArrowLeft': case 'ArrowUp': case 'PageUp': case 'Backspace': goP(cur - 1); break;
        case 'Home': goP(0); break; case 'End': goP(N - 1); break;
        case 't': case 'T': case 'ㅅ': toggleTimer(); break;
        case '+': case '=': setFs(fs + 2); break; case '-': setFs(fs - 2); break;
        default: return;
      }
      e.preventDefault();
    });
    var i0 = fromHash(); goP(i0 < 0 ? 0 : i0, { silent: true, force: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { goP(cur, { silent: true, force: true }); });
    send('hello');
  }
})();
