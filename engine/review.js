/* 검토·수정 화면(review.html). 강사가 글을 직접 고치고, 뺄 것을 표시하고, 의견을 남긴다.
   이 화면은 content/slides.js 를 바꾸지 않는다. 고친 내용은 이 브라우저(localStorage)에 자동 저장되고,
   ‘피드백 저장’으로 내보낸 파일을 Claude가 읽어 slides.js 에 반영한다. */
(function () {
  var root = document.getElementById('review'), RV = BCI.RV, el = BCI.el, esc = BCI.esc, W = BCI.STAGE.W;
  function t(k, vars) { var s = RV[k]; if (s == null) throw new Error('content/review-ui.js 에 문구 "' + k + '"가 없습니다.'); if (vars) for (var v in vars) s = s.replace('{' + v + '}', vars[v]); return s; }
  function fname(k) { return RV.f[k] || k; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function hash(o) { var s = JSON.stringify(o), h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return String(h); }
  BCI.FX.reduced = true; BCI.FX.applyCssVars(document.documentElement);

  var ORIG = {}, ORIG_ORDER = [];
  window.DECK.slides.forEach(function (s) { ORIG[s.id] = clone(s); ORIG_ORDER.push(s.id); });

  /* ── 상태: 손댄 장표만 담는다. 새로고침·브라우저를 닫아도 남는다. ── */
  var VER = String((window.DECK.meta || {}).version || 1), KEY = 'bci-deck-review-v' + VER;   // 버전마다 따로 저장
  var st = { v: 1, general: '', order: null, slides: {} };
  try { var raw = localStorage.getItem(KEY); if (raw) { var p = JSON.parse(raw); if (p && p.v === 1) st = p; } } catch (e) { }
  var storageOk = true;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); storageOk = true; } catch (e) { storageOk = false; } updateBar(); }
  function entry(id, create) {
    var e = st.slides[id];
    if (!e && create) e = st.slides[id] = { base: hash(ORIG[id]), o: clone(ORIG[id]), work: clone(ORIG[id]), removed: false, comment: '' };
    return e;
  }
  function work(id) { var e = st.slides[id]; return e ? e.work : ORIG[id]; }
  function stale(id) { var e = st.slides[id]; return !!e && e.base !== hash(ORIG[id]); }
  function order() {
    if (!st.order) return ORIG_ORDER.slice();
    var o = st.order.filter(function (id) { return ORIG[id]; });
    ORIG_ORDER.forEach(function (id, i) { if (o.indexOf(id) < 0) o.splice(Math.min(i, o.length), 0, id); });   // 새로 생긴 장표는 원래 자리에
    return o;
  }
  function orderChanged() { return order().join() !== ORIG_ORDER.join(); }

  /* ── 원본과 비교해 무엇이 바뀌었는지 뽑는다 ── */
  function summary(o) { return o && (o.label || o.name || o.caption || o.alt || o.head || o.year || o.src || '') || ''; }
  function diffSlide(id) {
    var e = st.slides[id], out = { changes: [], removedItems: [] };
    if (!e) return out;
    (function walk(a, b, path, label) {
      if (Array.isArray(a) || Array.isArray(b)) {
        a = a || []; b = b || [];
        var objs = a.concat(b).some(function (x) { return x && typeof x === 'object'; });
        if (!objs) { if (JSON.stringify(a) !== JSON.stringify(b)) out.changes.push({ path: path, label: label, before: a, after: b }); return; }
        for (var i = 0; i < Math.max(a.length, b.length); i++) {
          var lb = label + ' ' + (i + 1), pt = path + '[' + i + ']';
          if (b[i] && b[i]._off) out.removedItems.push({ path: pt, label: lb, what: String(summary(a[i])).slice(0, 80) });
          else walk(a[i], b[i], pt, lb);
        }
        return;
      }
      if ((a && typeof a === 'object') || (b && typeof b === 'object')) {
        a = a || {}; b = b || {};
        if (b._off) { out.removedItems.push({ path: path, label: label, what: String(summary(a)).slice(0, 80) }); return; }
        Object.keys(Object.assign({}, a, b)).forEach(function (k) { if (k !== '_off') walk(a[k], b[k], path ? path + '.' + k : k, label ? label + ' › ' + fname(k) : fname(k)); });
        return;
      }
      if (typeof a === 'string' || typeof b === 'string') { if ((a || '') !== (b || '')) out.changes.push({ path: path, label: label, before: a || '', after: b || '' }); }
    })(e.o, e.work, '', '');
    return out;
  }
  function touched(id) { var e = st.slides[id]; if (!e) return null; var d = diffSlide(id); return { removed: !!e.removed, comment: (e.comment || '').trim(), n: d.changes.length + d.removedItems.length, d: d }; }

  /* ── 화면 뼈대 ── */
  root.innerHTML =
    '<header class="rv-bar"><div class="rv-bar-l"><h1>' + esc((window.DECK.meta || {}).title || '') + ' v' + esc(VER) + ' · ' + esc(t('title')) + '</h1><p>' + esc(t('lead')) + '</p></div>' +
    '<div class="rv-bar-r"><span class="rv-count"></span><span class="rv-saved"></span>' +
    '<button class="primary" data-a="save">' + esc(t('btn_save')) + '</button><button data-a="copy">' + esc(t('btn_copy')) + '</button><button data-a="load">' + esc(t('btn_load')) + '</button><button data-a="resetall">' + esc(t('btn_reset_all')) + '</button><a class="rv-link" data-a="deck" href="index.html">' + esc(t('btn_deck')) + '</a><input type="file" accept=".json,application/json" hidden></div></header>' +
    '<div class="rv-main"><nav class="rv-list"></nav>' +
    '<section class="rv-center"><div class="rv-warn" hidden></div><div class="rv-stage"></div><p class="rv-note">' + esc(t('preview_note')) + '</p>' +
    '<div class="rv-nav"><button data-a="prev">' + esc(t('prev')) + '</button><label class="rv-remove"><input type="checkbox" data-a="remove"> ' + esc(t('remove_slide')) + '</label><button data-a="resetone">' + esc(t('reset_one')) + '</button><button data-a="next">' + esc(t('next')) + '</button></div>' +
    '<div class="rv-mic"><button type="button" class="rv-mic-btn" data-a="mic"><i></i><span></span></button><div class="rv-mic-tx"><b class="rv-mic-state"></b><span class="rv-mic-live"></span></div><div class="rv-mic-to"><button type="button" data-to="slide"></button><button type="button" data-to="general"></button></div></div>' +
    '<label class="rv-field big"><span>' + esc(t('comment_label')) + '</span><textarea class="rv-comment" placeholder="' + esc(t('comment_ph')) + '"></textarea></label>' +
    '<label class="rv-field big"><span>' + esc(t('general_label')) + '</span><textarea class="rv-general" placeholder="' + esc(t('general_ph')) + '"></textarea></label></section>' +
    '<aside class="rv-edit"></aside></div><div class="rv-toast"></div>';
  var $ = function (s) { return root.querySelector(s); };
  var listEl = $('.rv-list'), stageEl = $('.rv-stage'), editEl = $('.rv-edit'), warnEl = $('.rv-warn'), cur = null;

  var toastT;
  function toast(msg, ms) { var x = $('.rv-toast'); x.textContent = msg; x.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { x.classList.remove('on'); }, ms || 6000); }
  function grow(ta) { ta.style.height = 'auto'; ta.style.height = (ta.scrollHeight + 2) + 'px'; }

  function updateBar() {
    var c = 0, m = st.general.trim() ? 1 : 0, r = 0;
    Object.keys(st.slides).forEach(function (id) { if (!ORIG[id]) return; var x = touched(id); c += x.n; if (x.comment) m++; if (x.removed) r++; });
    $('.rv-count').textContent = t('count', { c: c, m: m, r: r, o: orderChanged() ? t('count_order') : '' });
    $('.rv-saved').textContent = storageOk ? t('autosaved') : '';
    return c + m + r + (orderChanged() ? 1 : 0);
  }

  /* ── 왼쪽: 장표 목록 ── */
  function drawList() {
    listEl.innerHTML = '';
    order().forEach(function (id, i) {
      var s = work(id), x = touched(id), row = el('div', 'rv-item' + (id === cur ? ' on' : '') + (x && x.removed ? ' removed' : ''));
      row.dataset.id = id;
      row.innerHTML = '<b>' + (i + 1) + '</b><span class="ti">' + esc(String(s.short || s.title || id).replace(/\*\*/g, '')) + '</span><span class="bd">' +
        (x && x.removed ? '<i class="r">' + esc(t('removed_badge')) + '</i>' : '') + (x && x.n ? '<i class="e">' + esc(t('edited_badge')) + ' ' + x.n + '</i>' : '') + (x && x.comment ? '<i class="c">' + esc(t('comment_badge')) + '</i>' : '') +
        '</span><span class="mv"><button data-mv="-1" title="' + esc(t('move_up')) + '">▲</button><button data-mv="1" title="' + esc(t('move_down')) + '">▼</button></span>';
      listEl.appendChild(row);
    });
  }
  listEl.addEventListener('click', function (e) {
    var row = e.target.closest('.rv-item'); if (!row) return;
    var mv = e.target.closest('[data-mv]');
    if (mv) { var o = order(), i = o.indexOf(row.dataset.id), j = i + (+mv.dataset.mv); if (j < 0 || j >= o.length) return; o.splice(j, 0, o.splice(i, 1)[0]); st.order = o.join() === ORIG_ORDER.join() ? null : o; save(); drawList(); preview(); return; }
    select(row.dataset.id);
  });

  /* ── 가운데: 미리보기 ── */
  function prune(o) {           // 뺀 항목과 빈 글을 걷어 낸 사본
    if (Array.isArray(o)) return o.filter(function (x) { return !(x && x._off); }).map(prune);
    if (o && typeof o === 'object') { var out = {}; Object.keys(o).forEach(function (k) { var v = o[k]; if (v && v._off) return; v = prune(v); if (v === '' || (Array.isArray(v) && !v.length)) return; out[k] = v; }); return out; }
    return o;
  }
  var pvTimer;
  function preview() { clearTimeout(pvTimer); pvTimer = setTimeout(doPreview, 120); }
  function doPreview() {
    if (!cur) return;
    var ids = order(), live = ids.filter(function (id) { var e = st.slides[id]; return !(e && e.removed) || id === cur; });
    var slides = live.map(function (id) { return prune(work(id)); }), idx = live.indexOf(cur), secs = window.DECK.sections || [];
    var ctx = { index: idx, total: slides.length, sections: secs, slides: slides, meta: window.DECK.meta || {}, sectionStarts: secs.map(function (_, i) { return slides.findIndex(function (s) { return s.layout === 'section' && s.section === i; }); }) };
    stageEl.innerHTML = ''; warnEl.hidden = true;
    var k = stageEl.clientWidth / W; stageEl.style.height = (stageEl.clientWidth * 9 / 16) + 'px';
    try {
      var s = slides[idx], need = { compare: ['columns', 'rows'], sequence: ['steps'], image: ['images'], timeline: ['items'] }[s.layout] || [];
      need.forEach(function (n) { if (!s[n] || !s[n].length) throw new Error('‘' + fname(n) + '’이(가) 하나도 남지 않았습니다'); });
      var sl = BCI.renderSlide(s, ctx); sl.style.transform = 'scale(' + k + ')'; stageEl.appendChild(sl);
      BCI.fitFigures(sl);
      sl.querySelectorAll('.widget').forEach(function (h) { h._w = BCI.widgets[h.dataset.widget](h); h._w.still(); });
      var msgs = []; if (stale(cur)) msgs.push(t('stale'));
      if (overflows(sl, k)) msgs.push(t('overflow'));
      if (msgs.length) { warnEl.textContent = msgs.join('  '); warnEl.hidden = false; }
    } catch (err) { warnEl.textContent = t('render_fail', { why: err.message }); warnEl.hidden = false; }
    stageEl.classList.toggle('removed', !!(st.slides[cur] && st.slides[cur].removed));
  }
  function overflows(sl, k) {
    var sr = sl.getBoundingClientRect(), over = false;
    sl.querySelectorAll('.sp-text,.sp-media,.hd,.sq-area,.sq-foot,.cp-grid,.cp-foot,.im-wrap,.im-text,.q-box,.q-recall,.tl,.rf-list,.stones,.sec-list,.sec-box').forEach(function (e) {
      var r = e.getBoundingClientRect();
      if ((r.bottom - sr.top) / k > 1040 || (r.right - sr.left) / k > 1925 || (r.top - sr.top) / k < -2) over = true;
      if (e.scrollHeight > e.clientHeight + 6 && /sp-text|sq-area|im-wrap|rf-list/.test(e.className)) over = true;
    });
    var g = sl.querySelector('.cp-grid'), f = sl.querySelector('.cp-foot'); if (g && f && g.getBoundingClientRect().bottom > f.getBoundingClientRect().top + 2) over = true;
    var h = sl.querySelector('.lay-sequence > .hd, .lay-compare > .hd, .lay-timeline > .hd'), a = sl.querySelector('.sq-area, .cp-grid, .tl');
    if (h && a && h.getBoundingClientRect().bottom > a.getBoundingClientRect().top + 2) over = true;
    return over;
  }
  window.addEventListener('resize', preview);

  /* ── 오른쪽: 고치는 칸 ── */
  var ADDABLE = { split: ['kicker', 'points', 'footnote'], sequence: ['kicker', 'footnote'], compare: ['kicker', 'footnote'], image: ['kicker', 'title', 'caption', 'points'], question: ['kicker', 'sub', 'options', 'recall'], timeline: ['footnote'], section: ['lead'], cover: ['subtitle', 'credits', 'byline'] };
  var TEXT_KEYS = ['short', 'kicker', 'year', 'title', 'subtitle', 'label', 'byline', 'lead', 'caption', 'sub'];
  var LINE_KEYS = ['credits', 'points', 'options', 'recall', 'lanes'];
  var TAIL_KEYS = ['loop', 'footnote'];
  function getPath(o, path) { for (var i = 0; i < path.length && o != null; i++) o = o[path[i]]; return o; }
  function setPath(o, path, v) { for (var i = 0; i < path.length - 1; i++) { if (o[path[i]] == null) o[path[i]] = typeof path[i + 1] === 'number' ? [] : {}; o = o[path[i]]; } o[path[path.length - 1]] = v; }
  function changed() { save(); drawBadges(); preview(); }
  function drawBadges() { var row = listEl.querySelector('.rv-item.on'); if (!row) return drawList(); drawList(); }

  function field(id, path, label, opts) {
    opts = opts || {}; var lines = opts.lines, v = getPath(work(id), path);
    var wrap = el('label', 'rv-field' + (opts.tall ? ' tall' : '')), ta = document.createElement('textarea');
    wrap.appendChild(el('span', '', esc(label) + (lines ? '<small>' + esc(t('lines_hint')) + '</small>' : '')));
    ta.rows = opts.tall ? 8 : 1; ta.value = lines ? (v || []).join('\n') : (v || ''); ta.spellcheck = false;
    ta.addEventListener('input', function () {
      var e = entry(id, true), val = lines ? ta.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean) : ta.value.replace(/\n+/g, opts.tall ? '\n' : ' ');
      if (opts.tall) val = ta.value;
      setPath(e.work, path, val); grow(ta); wrap.classList.toggle('dirty', JSON.stringify(val) !== JSON.stringify(getPath(e.o, path) == null ? (lines ? [] : '') : getPath(e.o, path))); changed();
    });
    var e0 = st.slides[id]; if (e0) wrap.classList.toggle('dirty', JSON.stringify(v == null ? (lines ? [] : '') : v) !== JSON.stringify(getPath(e0.o, path) == null ? (lines ? [] : '') : getPath(e0.o, path)));
    wrap.appendChild(ta); setTimeout(function () { grow(ta); }, 0);
    return wrap;
  }
  function offBox(id, path) {
    var lb = el('label', 'rv-off'), cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = !!(getPath(work(id), path) || {})._off;
    cb.addEventListener('change', function () { var e = entry(id, true), o = getPath(e.work, path); if (cb.checked) o._off = true; else delete o._off; lb.closest('.rv-group').classList.toggle('off', cb.checked); changed(); });
    lb.appendChild(cb); lb.appendChild(document.createTextNode(' ' + t('off'))); return lb;
  }
  function group(id, path, title, keys, thumb) {
    var o = getPath(work(id), path), g = el('div', 'rv-group' + (o._off ? ' off' : ''));
    var hd = el('div', 'rv-group-hd'); if (thumb) hd.appendChild(el('img')).src = thumb; hd.appendChild(el('b', '', esc(title))); hd.appendChild(offBox(id, path)); g.appendChild(hd);
    keys.forEach(function (k) {
      if (k === 'cells') (o.cells || []).forEach(function (_, i) { g.appendChild(field(id, path.concat(['cells', i]), fname('cells') + ' ' + (i + 1))); });
      else if (o[k] != null || k === 'caption') g.appendChild(field(id, path.concat([k]), fname(k)));
    });
    return g;
  }
  function section(title) { var s = el('div', 'rv-sec'); s.appendChild(el('h3', '', esc(title))); return s; }

  function drawEditor() {
    var id = cur, s = work(id), o = ORIG[id]; editEl.innerHTML = '';
    var has = function (k) { return s[k] != null || o[k] != null || (ADDABLE[s.layout] || []).indexOf(k) >= 0; };
    var sec = section(t('sec_text') + ' · ' + id); sec.appendChild(el('p', 'rv-hint', esc(t('bold_hint'))));
    TEXT_KEYS.forEach(function (k) { if (has(k)) sec.appendChild(field(id, [k], fname(k))); });
    LINE_KEYS.forEach(function (k) { if (has(k)) sec.appendChild(field(id, [k], fname(k), { lines: true })); });
    if (s.quote || o.quote) { sec.appendChild(field(id, ['quote', 'text'], fname('quote.text'))); sec.appendChild(field(id, ['quote', 'by'], fname('quote.by'))); }
    TAIL_KEYS.forEach(function (k) { if (has(k)) sec.appendChild(field(id, [k], fname(k))); });
    editEl.appendChild(sec);

    var defs = [['stones', ['year', 'name', 'word']], ['steps', ['when', 'label', 'text']], ['columns', ['head', 'sub']], ['rows', ['label', 'cells']], ['items', ['year', 'name', 'what']]];
    var isec = section(t('sec_items')), any = false;
    defs.forEach(function (d) {
      (s[d[0]] || []).forEach(function (it, i) {
        any = true; var g = group(id, [d[0], i], fname(d[0]) + ' ' + (i + 1), d[1]);
        if (d[0] === 'columns') { var ob = g.querySelector('.rv-off'); if (ob) ob.remove(); }   // 열을 빼면 행의 칸 수가 어긋나므로 의견으로 받는다
        if (it.image) g.appendChild(group(id, [d[0], i, 'image'], fname('images'), ['caption', 'credit'], it.image.src));
        isec.appendChild(g);
      });
    });
    if (any) editEl.appendChild(isec);

    var imsec = section(t('sec_images')), anyI = false;
    (s.images || []).forEach(function (im, i) { anyI = true; imsec.appendChild(group(id, ['images', i], fname('images') + ' ' + (i + 1), ['caption', 'credit'], im.src)); });
    if (s.hero) (Array.isArray(s.hero) ? s.hero : [s.hero]).forEach(function (im, i) { anyI = true; imsec.appendChild(group(id, Array.isArray(s.hero) ? ['hero', i] : ['hero'], fname('hero') + ' ' + (i + 1), ['caption', 'credit'], im.src)); });
    if (anyI) editEl.appendChild(imsec);

    if (s.links && s.links.length) { var lsec = section(t('sec_links')); s.links.forEach(function (_, i) { lsec.appendChild(group(id, ['links', i], fname('links') + ' ' + (i + 1), ['label', 'note', 'url'])); }); editEl.appendChild(lsec); }

    var nsec = section(t('sec_notes'));
    nsec.appendChild(field(id, ['notes'], fname('notes'), { tall: true }));
    nsec.appendChild(field(id, ['caution'], fname('caution'), { lines: true }));
    editEl.appendChild(nsec);
    editEl.scrollTop = 0;
  }

  function select(id) {
    if (!ORIG[id]) id = order()[0];
    cur = id; var e = st.slides[id];
    $('.rv-comment').value = e ? e.comment || '' : ''; $('[data-a=remove]').checked = !!(e && e.removed);
    $('[data-a=deck]').href = ((window.DECK.meta || {}).deckPage || 'index.html') + '#' + id;
    try { history.replaceState(null, '', '#' + id); } catch (x) { }
    drawList(); drawEditor(); doPreview();
    var on = listEl.querySelector('.rv-item.on'); if (on) on.scrollIntoView({ block: 'nearest' });
  }

  $('.rv-comment').addEventListener('input', function () { entry(cur, true).comment = this.value; save(); drawList(); });
  $('.rv-general').value = st.general; $('.rv-general').addEventListener('input', function () { st.general = this.value; save(); });

  /* ── 내보내기 ── */
  function buildExport() {
    var out = { tool: 'bci-deck-review', version: 1, deckVersion: VER, exportedAt: new Date().toISOString(), deckSource: (window.DECK.meta || {}).source || '', general: st.general.trim(), slides: [] };
    if (orderChanged()) {
      out.order = order();
      /* 바로 앞 장표가 달라진 것만 추려 '무엇을 어디로 옮겼는지' 읽기 쉽게 적는다 */
      out.moves = out.order.map(function (id, i) { var prevNow = out.order[i - 1] || '(맨 앞)', prevWas = ORIG_ORDER[ORIG_ORDER.indexOf(id) - 1] || '(맨 앞)'; return prevNow !== prevWas ? { id: id, nowAfter: prevNow, wasAfter: prevWas } : null; }).filter(Boolean);
    }
    order().forEach(function (id) {
      var x = touched(id); if (!x || !(x.removed || x.comment || x.n)) return;
      var rec = { id: id, title: String(ORIG[id].short || ORIG[id].title || ''), changes: x.d.changes, removedItems: x.d.removedItems };
      if (x.removed) rec.removeSlide = true; if (x.comment) rec.comment = x.comment; if (stale(id)) rec.editedOnOlderVersion = true;
      out.slides.push(rec);
    });
    out.state = st;            // ‘불러오기’로 이어서 고칠 수 있게 작업 상태를 통째로 넣어 둔다
    return out;
  }
  function show(v) { return Array.isArray(v) ? v.map(function (x) { return '      · ' + x; }).join('\n') : '“' + v + '”'; }
  function summaryText(ex) {
    var L = ['[뇌와 BCI 슬라이드 피드백] ' + new Intl.DateTimeFormat('ko-KR', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date())];
    if (ex.general) L.push('', '■ 전체 의견', ex.general);
    if (ex.order) { L.push('', '■ 바꾼 순서'); ex.moves.forEach(function (m) { L.push('  - ' + m.id + ': 이제 ' + m.nowAfter + ' 다음 (원래는 ' + m.wasAfter + ' 다음)'); }); L.push('  전체 순서: ' + ex.order.join(' → ')); }
    ex.slides.forEach(function (s) {
      L.push('', '■ ' + s.id + ' ' + s.title.replace(/\*\*/g, ''));
      if (s.removeSlide) L.push('  - 이 장표 빼기');
      if (s.comment) L.push('  - 의견: ' + s.comment);
      s.removedItems.forEach(function (r) { L.push('  - 빼기: ' + r.label + (r.what ? ' (' + r.what + ')' : '')); });
      s.changes.forEach(function (c) { var arr = Array.isArray(c.after) || Array.isArray(c.before); L.push('  - ' + c.label + (arr ? ':\n    전\n' + show(c.before) + '\n    후\n' + show(c.after) : ': ' + show(c.before) + ' → ' + show(c.after))); });
    });
    return L.join('\n');
  }
  function download(name, text) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000); }
  function saveFile() {
    if (!updateBar()) return toast(t('nothing'));
    var text = JSON.stringify(buildExport(), null, 2), name = 'deck-feedback-v' + VER + '.json';
    if (window.showSaveFilePicker) {
      window.showSaveFilePicker({ suggestedName: name, types: [{ description: 'JSON', accept: { 'application/json': ['.json'] } }] })
        .then(function (h) { return h.createWritable().then(function (w) { return w.write(text).then(function () { return w.close(); }); }).then(function () { toast(t('saved_picker', { name: h.name }), 12000); }); })
        .catch(function (e) { if (e && e.name === 'AbortError') return; download(name, text); toast(t('saved_download', { name: name }), 12000); });
    } else { download(name, text); toast(t('saved_download', { name: name }), 12000); }
  }
  function copySummary() {
    if (!updateBar()) return toast(t('nothing'));
    var text = summaryText(buildExport());
    var fallback = function () { var box = el('div', 'rv-modal', '<div><p>' + esc(t('copy_fail')) + '</p><textarea readonly></textarea><button>닫기</button></div>'); box.querySelector('textarea').value = text; box.querySelector('button').onclick = function () { box.remove(); }; root.appendChild(box); box.querySelector('textarea').select(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { toast(t('copied')); }, fallback); else fallback();
  }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (!b) return; var a = b.dataset.a, o = order(), i = o.indexOf(cur);
    if (a === 'prev') select(o[Math.max(0, i - 1)]); else if (a === 'next') select(o[Math.min(o.length - 1, i + 1)]);
    else if (a === 'save') saveFile(); else if (a === 'copy') copySummary(); else if (a === 'load') $('input[type=file]').click();
    else if (a === 'resetall') { if (confirm(t('confirm_reset_all'))) { st = { v: 1, general: '', order: null, slides: {} }; $('.rv-general').value = ''; save(); select(cur); } }
    else if (a === 'resetone') { var en = st.slides[cur]; if (en && confirm(t('confirm_reset_one'))) { if ((en.comment || '').trim()) st.slides[cur] = { base: hash(ORIG[cur]), o: clone(ORIG[cur]), work: clone(ORIG[cur]), removed: false, comment: en.comment }; else delete st.slides[cur]; save(); select(cur); } }
  });
  $('[data-a=remove]').addEventListener('change', function () { entry(cur, true).removed = this.checked; save(); drawList(); doPreview(); });
  $('input[type=file]').addEventListener('change', function () {
    var f = this.files[0]; if (!f) return; var rd = new FileReader();
    rd.onload = function () { try { var d = JSON.parse(rd.result); if (d.tool !== 'bci-deck-review' || !d.state || d.state.v !== 1 || String(d.deckVersion || 1) !== VER) throw 0; st = d.state; $('.rv-general').value = st.general || ''; save(); select(cur); toast(t('load_ok')); } catch (x) { toast(t('load_bad'), 9000); } };
    rd.readAsText(f); this.value = '';
  });
  window.addEventListener('hashchange', function () { var id = decodeURIComponent(location.hash.slice(1)); if (ORIG[id] && id !== cur) select(id); });

  /* ── 말로 적기: 장표를 보면서 말하면 그 장표의 의견 칸에 받아 적는다 ──
     크롬의 음성 인식(Web Speech API)을 쓴다. 소리는 인식을 위해 구글 서버로 가므로 인터넷이 필요하다.
     장표를 넘겨도 계속 듣고, 말한 내용은 말할 때 보고 있던 장표에 붙는다. */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null, want = false, target = 'slide', micErr = '', quick = 0;
  var micBtn = $('.rv-mic-btn'), micState = $('.rv-mic-state'), micLive = $('.rv-mic-live');
  $('.rv-general').addEventListener('focus', function () { target = 'general'; micLabel(); });
  $('.rv-comment').addEventListener('focus', function () { target = 'slide'; micLabel(); });
  function micLabel() {
    micBtn.querySelector('span').textContent = t(want ? 'mic_stop' : 'mic_start');
    micState.textContent = want ? (target === 'general' ? t('mic_to_general') : t('mic_to_slide', { id: cur })) : (micErr || t('mic_idle'));
    root.classList.toggle('listening', want); micBtn.setAttribute('aria-pressed', want ? 'true' : 'false');
    root.querySelectorAll('[data-to]').forEach(function (b) { b.textContent = t(b.dataset.to === 'general' ? 'mic_pick_general' : 'mic_pick_slide'); b.classList.toggle('on', b.dataset.to === target); });
  }
  function appendSpoken(id, tg, text) {
    text = text.trim(); if (!text) return;
    var join = function (a) { return (a ? a.replace(/\s+$/, '') + ' ' : '') + text; };
    if (tg === 'general') { st.general = join(st.general); $('.rv-general').value = st.general; save(); }
    else { var e = entry(id, true); e.comment = join(e.comment); if (id === cur) $('.rv-comment').value = e.comment; save(); drawList(); }
  }
  function listen() {
    var sid = cur, tg = target, began = Date.now();      // 이 구간에서 말한 것은 지금 보고 있는 장표의 것
    rec = new SR(); rec.lang = 'ko-KR'; rec.continuous = true; rec.interimResults = true;
    rec.onresult = function (ev) { var interim = ''; for (var i = ev.resultIndex; i < ev.results.length; i++) { var r = ev.results[i]; if (r.isFinal) appendSpoken(sid, tg, r[0].transcript); else interim += r[0].transcript; } micLive.textContent = interim; };
    rec.onerror = function (ev) {
      if (ev.error === 'no-speech' || ev.error === 'aborted') return;
      want = false; micErr = t({ 'not-allowed': 'mic_denied', 'service-not-allowed': 'mic_denied', network: 'mic_network', 'audio-capture': 'mic_nomic' }[ev.error] || 'mic_fail', { why: ev.error }); toast(micErr, 14000); micLabel();
    };
    rec.onend = function () {
      micLive.textContent = '';
      quick = Date.now() - began < 800 ? quick + 1 : 0;   // 켜자마자 꺼지기를 되풀이하면 멈추고 이유를 알린다
      if (want && quick >= 4) { want = false; micErr = t('mic_loop'); toast(micErr, 14000); }
      if (want) { try { listen(); } catch (e) { want = false; micErr = t('mic_fail', { why: e.message }); } }
      micLabel();
    };
    rec.start();
  }
  function micToggle() {
    if (want) { want = false; try { rec.stop(); } catch (e) { } return micLabel(); }
    if (!SR) { micErr = t('mic_unsupported'); toast(micErr, 14000); return micLabel(); }
    want = true; micErr = ''; quick = 0;
    try { listen(); } catch (e) { want = false; micErr = t('mic_fail', { why: e.message }); toast(micErr, 14000); }
    micLabel();
  }
  micBtn.addEventListener('click', micToggle);
  /* 받는 곳 고르기: 이 장표 의견 / 강의 전체 의견. 듣는 중에 바꾸면 구간을 끊어 다음 말부터 새 곳에 붙인다 */
  root.querySelector('.rv-mic-to').addEventListener('click', function (e) { var b = e.target.closest('[data-to]'); if (!b || b.dataset.to === target) return; target = b.dataset.to; if (want) { try { rec.stop(); } catch (x) { } } micLabel(); });
  var select0 = select;
  select = function (id) { var was = cur; select0(id); if (want && cur !== was) { try { rec.stop(); } catch (e) { } } micLabel(); };   // 장표가 바뀌면 구간을 끊어 다음 말은 새 장표에 붙인다
  /* 손을 덜 쓰게: PageDown/PageUp 으로 장표 넘기기 (글 칸 안에서도) */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'PageDown' && e.key !== 'PageUp') return; var o = order(), i = o.indexOf(cur);
    select(o[Math.max(0, Math.min(o.length - 1, i + (e.key === 'PageDown' ? 1 : -1)))]); e.preventDefault();
  });

  updateBar();
  select(decodeURIComponent(location.hash.slice(1)) || ORIG_ORDER[0]);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(doPreview);
  window.BCI.review = { buildExport: buildExport, summaryText: summaryText, state: function () { return st; } };
})();
