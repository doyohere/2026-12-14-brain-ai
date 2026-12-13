/* 장표 데이터(content/slides.js) 한 건을 1920×1080 무대용 DOM으로 바꾼다.
   내용은 모른다. 레이아웃 유형별 틀만 안다. */
window.BCI = window.BCI || {};
(function () {
  var W = 1920, H = 1080;

  function t(key, vars) {
    var s = BCI.UI && BCI.UI[key];
    if (s == null) throw new Error('content/ui.js 에 화면 문구 "' + key + '"가 없습니다.');
    if (vars) for (var k in vars) s = s.replace('{' + k + '}', vars[k]);
    return s;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* 본문 강조: **굵게** 만 지원한다. */
  function md(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function figure(img, extraCls) {
    var f = el('figure', 'fig' + (extraCls ? ' ' + extraCls : '') + (img.fit === 'cover' ? ' fit-cover' : ''));
    f.dataset.w = img.w; f.dataset.h = img.h; if (img.maxUp) f.dataset.up = img.maxUp;
    if (img.grow) { f.dataset.grow = img.grow; f.style.flexGrow = img.grow; }
    var box = el('div', 'fig-box');
    var im = new Image(); im.alt = img.alt || img.caption || ''; im.decoding = 'sync'; im.draggable = false;
    if (img.pos) im.style.objectPosition = img.pos;   /* fit:'cover'로 잘릴 때 보일 자리. 예: '50% 60%' */
    im.dataset.credit = img.credit || ''; im.dataset.caption = img.caption || img.alt || '';
    im.onerror = function () {
      box.classList.add('missing'); box.innerHTML = '<div class="missing-msg"><b>' + esc(t('img_missing')) + '</b><br>' + esc(img.src) + '</div>';
      if (BCI.reportRuntimeError) BCI.reportRuntimeError(img.src);
    };
    im.src = img.src;
    if (img.bg) box.style.setProperty('--fig-bg', img.bg);
    box.appendChild(im);
    if (img.video || img.audio || img.embed) {   /* 그림 위의 재생 단추. 누르면 그 자리에서 영상·소리가 나온다. 장표를 넘기면 멈춘다. */
      var isV = !!(img.video || img.embed); f.classList.add('has-media');
      var btn = el('button', 'fig-play', '<span class="ic">' + (isV ? '▶' : '♪') + '</span><span class="lb">' + esc(img.mediaLabel || t(img.embed ? 'play_embed' : isV ? 'play_video' : 'play_audio')) + '</span>');
      btn.type = 'button';
      btn.onclick = function (e) {
        e.stopPropagation(); btn.blur(); if (f._media) return;
        if (img.embed) {   /* 인터넷 영상(Vimeo 등)을 그 자리에 끼워 넣는다. 인터넷이 있어야 나온다. */
          var fr = document.createElement('iframe'); fr.className = 'fig-media'; fr.allow = 'autoplay; fullscreen; picture-in-picture'; fr.allowFullscreen = true; fr.setAttribute('frameborder', '0');
          fr.src = img.embed + (img.embed.indexOf('?') < 0 ? '?' : '&') + 'autoplay=1';
          box.appendChild(fr); f._media = fr; f.classList.add('playing'); return;
        }
        var m = document.createElement(isV ? 'video' : 'audio'); m.className = 'fig-media'; m.controls = true; m.playsInline = true; m.src = img.video || img.audio;
        m.onerror = function () { f._stopMedia(); btn.querySelector('.lb').textContent = t('media_missing') + ' ' + (img.video || img.audio); if (BCI.reportRuntimeError) BCI.reportRuntimeError(img.video || img.audio); };
        box.appendChild(m); f._media = m; f.classList.add(isV ? 'playing' : 'playing-audio');
        var p = m.play(); if (p && p.catch) p.catch(function () {});
      };
      f._stopMedia = function () { if (!f._media) return; try { f._media.pause(); } catch (e) {} f._media.remove(); f._media = null; f.classList.remove('playing', 'playing-audio'); };
      box.appendChild(btn);
    }
    f.appendChild(box);
    var cap = el('figcaption', '', (img.caption ? '<span class="cap">' + md(img.caption) + '</span>' : '') + '<span class="credit">' + esc(img.credit || '') + '</span>');
    f.appendChild(cap);
    return f;
  }

  function linksRow(links) {
    var row = el('div', 'links');
    links.forEach(function (l) {
      var a = el('a', 'link kind-' + (l.kind || 'web'));
      a.href = l.url; a.target = '_blank'; a.rel = 'noopener'; a.title = t('link_offline');
      var icon = l.kind === 'video' ? '▶' : l.kind === 'audio' ? '♪' : '↗';
      a.innerHTML = '<span class="ic">' + icon + '</span><span class="lb">' + esc(l.label) + '</span>' + (l.note ? '<span class="nt">' + esc(l.note) + '</span>' : '');
      row.appendChild(a);
    });
    return row;
  }

  function header(s, ctx) {
    var h = el('header', 'hd');
    if (s.kicker) h.appendChild(el('div', 'kicker', md(s.kicker)));
    if (s.year) h.appendChild(el('div', 'year', esc(s.year)));
    h.appendChild(el('h2', '', md(s.title)));
    return h;
  }
  function pointsList(points) {
    var ul = el('ul', 'points');
    points.forEach(function (p) { ul.appendChild(el('li', '', md(p))); });
    return ul;
  }
  function tail(s, into) {
    if (s.quote) into.appendChild(el('blockquote', 'quote', '<p>' + md(s.quote.text) + '</p>' + (s.quote.ko ? '<span class="q-ko">' + md(s.quote.ko) + '</span>' : '') + (s.quote.by ? '<cite>' + esc(s.quote.by) + '</cite>' : '')));
    if (s.widget && s.widgetIn !== 'media') into.appendChild(widgetSlot(s));
    if (s.footnote) into.appendChild(el('p', 'footnote', md(s.footnote)));
    if (s.links && s.links.length) into.appendChild(linksRow(s.links));
  }
  function widgetSlot(s) { var w = el('div', 'widget w-' + s.widget); w.dataset.widget = s.widget; return w; }

  function chrome(slide, s, ctx) {
    var sec = ctx.sections[s.section];
    var mt = ctx.mainTotal || ctx.total;
    var isApx = ctx.index >= mt;
    if (s.layout !== 'cover') {
      var top = el('div', 'chrome-top');
      var idTag = esc(/^S\d+/.test(s.id) ? s.id + ' · ' : '');
      var pgText = isApx ? (idTag + '부록 ' + (ctx.index - mt + 1)) : (idTag + (ctx.index + 1) + ' / ' + mt);
      top.innerHTML = '<span class="ch">' + (sec ? (isApx ? '부록' : 'CH ' + (s.section + 1) + ' · ' + esc(sec.title)) : esc(ctx.meta.title)) + '</span><span class="pg">' + pgText + '</span>';
      slide.appendChild(top);
    }
    /* 아래 띠: 강의 전체가 하나의 기록지. 본편 장표 끝에서 100%에 도달한다. */
    var strip = el('div', 'chrome-strip');
    var d = BCI.trace.path(7, W, 22, { amp: 9, cycle: 18, alpha: 0.75, step: 4 });
    var frac = mt > 1 ? Math.min(1, ctx.index / (mt - 1)) : 1, x = Math.max(8, frac * W);
    var ticks = '';
    ctx.sectionStarts.forEach(function (st, i) { if (ctx.apxSecIdx >= 0 && i >= ctx.apxSecIdx) return; var tx = mt > 1 ? st / (mt - 1) * W : 0; ticks += '<line x1="' + tx + '" x2="' + tx + '" y1="34" y2="44"/><text x="' + (tx + 6) + '" y="43">' + (i + 1) + '</text>'; });
    var cid = 'clip-' + ctx.index + '-' + (ctx.uid || 0);
    strip.innerHTML = '<svg viewBox="0 0 ' + W + ' 44" width="' + W + '" height="44" aria-hidden="true"><defs><clipPath id="' + cid + '"><rect x="0" y="0" width="' + x + '" height="44"/></clipPath></defs>' +
      '<path class="st-all" d="' + d + '"/><path class="st-done" d="' + d + '" clip-path="url(#' + cid + ')"/><g class="st-ticks">' + ticks + '</g><circle class="st-pen" cx="' + x + '" cy="22" r="4"/></svg>';
    slide.appendChild(strip);
  }

  function bigTrace(seed, cls, opts) {
    var w = (opts && opts.w) || W, h = (opts && opts.h) || 200;
    var d = BCI.trace.path(seed, w, h / 2, { amp: (opts && opts.amp) || 46, cycle: (opts && opts.cycle) || 34, alpha: 0.8, step: 3 });
    var svg = el('div', 'bigtrace ' + (cls || ''));
    svg.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" aria-hidden="true"><path pathLength="1" d="' + d + '"/></svg>';
    return svg;
  }

  var layouts = {
    cover: function (s, slide) {
      slide.appendChild(el('div', 'cv-label', esc(s.label || '')));
      slide.appendChild(el('h1', '', md(s.title)));
      if (s.subtitle) slide.appendChild(el('p', 'cv-sub', md(s.subtitle)));
      if (s.credits && s.credits.length) { var cr = el('div', 'cv-credits'); s.credits.forEach(function (c) { cr.appendChild(el('p', '', md(c))); }); slide.appendChild(cr); }
      slide.appendChild(bigTrace(11, 'cv-trace', { h: 240, amp: 60 }));
      var ol = el('ol', 'stones');
      (s.stones || []).forEach(function (st) { ol.appendChild(el('li', '', '<span class="sy">' + esc(st.year) + '</span><span class="sn">' + esc(st.name) + '</span><span class="sw">' + esc(st.word) + '</span>')); });
      if (s.stones && s.stones.length) slide.appendChild(ol);
      if (s.byline) slide.appendChild(el('div', 'cv-by', esc(s.byline)));
    },
    section: function (s, slide, ctx) {
      slide.appendChild(el('div', 'sec-no', String(s.section + 1).padStart(2, '0')));
      var box = el('div', 'sec-box');
      box.appendChild(el('div', 'kicker', 'CHANNEL ' + (s.section + 1) + ' / ' + ctx.sections.length));
      box.appendChild(el('h2', '', md(s.title)));
      if (s.lead) box.appendChild(el('p', 'sec-lead', md(s.lead)));
      slide.appendChild(box);
      slide.appendChild(bigTrace(20 + s.section * 7, 'sec-trace', { h: 180, amp: 40 }));
      var items = ctx.slides.filter(function (x) { return x.section === s.section && x.layout !== 'section'; });
      var ol = el('ol', 'sec-list' + (items.length > 14 ? ' cols3' : items.length > 7 ? ' cols2' : ''));
      items.forEach(function (x) { ol.appendChild(el('li', '', '<span class="si">' + esc(x.id) + '</span>' + esc(x.short || x.title || ''))); });
      slide.appendChild(ol);
    },
    split: function (s, slide, ctx) {
      var imgs = s.images || [];
      var body = el('div', 'sp-body' + (s.imgSide === 'left' ? ' img-left' : ''));
      var inMedia = s.widget && s.widgetIn === 'media';
      if (imgs.length || inMedia) body.style.setProperty('--media', (s.mediaW || 0.46));
      else body.classList.add('no-media');
      if (s.mediaOnly && imgs.length) body.classList.add('media-only');   // 글 없이 그림·영상만 크게
      else {
        var text = el('div', 'sp-text');
        text.appendChild(header(s, ctx));
        if (s.points) text.appendChild(pointsList(s.points));
        tail(s, text);
        body.appendChild(text);
      }
      if (imgs.length || inMedia) {
        var dir = s.mediaDir || (!inMedia && imgs.length > 1 && imgs[0].h > imgs[0].w * 1.15 ? 'row' : 'col');
        var media = el('div', 'sp-media' + (inMedia ? ' with-widget' : ' dir-' + dir) + ' n' + imgs.length);
        var figs = inMedia ? el('div', 'sp-figs dir-' + dir) : media;
        imgs.forEach(function (img, i) { figs.appendChild(figure(img, i ? 'sub' : 'main')); });
        if (inMedia) { if (imgs.length) media.appendChild(figs); media.appendChild(widgetSlot(s)); }
        body.appendChild(media);
      }
      slide.appendChild(body);
    },
    sequence: function (s, slide, ctx) {
      slide.appendChild(header(s, ctx));
      var area = el('div', 'sq-area' + (s.steps.some(function (x) { return x.image; }) || s.hero ? '' : ' textonly'));
      if (s.hero) { var hero = el('div', 'sq-hero' + (s.heroBelow ? ' below' : '')); [].concat(s.hero).forEach(function (h) { hero.appendChild(figure(h, 'main')); }); area.appendChild(hero); }
      var anyImg = s.steps.some(function (x) { return x.image; }), mixed = anyImg && !s.steps.every(function (x) { return x.image; });
      var row = el('div', 'sq-row n' + s.steps.length + (!anyImg && !s.hero ? ' textonly' : '') + (anyImg ? ' two-row' : '') + (s.loop ? ' loop' : '') + (s.hero ? ' compact' : '') + (s.arrows === false ? ' no-arrows' : ''));
      s.steps.forEach(function (st, i) {
        var c = el('div', 'sq-card' + (st.image ? ' has-img' : ''));
        if (st.image) c.appendChild(figure(st.image, 'main keep'));
        else if (mixed) c.appendChild(el('div', 'sq-ph', BCI.trace ? '<svg viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true"><path d="' + BCI.trace.path(40 + i, 400, 60, { amp: 22, cycle: 22, alpha: 0.8 }) + '"/></svg>' : ''));
        var tx = el('div', 'sq-tx');
        if (st.when) tx.appendChild(el('div', 'sq-when', esc(st.when)));
        tx.appendChild(el('div', 'sq-label', (s.numbered ? '<i>' + (i + 1) + '</i>' : '') + md(st.label)));
        if (st.text) tx.appendChild(el('p', 'sq-text', md(st.text)));
        c.appendChild(tx); row.appendChild(c);
      });
      area.appendChild(row);
      if (s.loop) area.appendChild(el('div', 'sq-loop', '<svg viewBox="0 0 1728 70" width="1728" height="70" aria-hidden="true"><path d="M1560 4 V40 H168 V10"/><path class="hd" d="M156 22 L168 4 L180 22"/></svg><span>' + md(s.loop) + '</span>'));
      slide.appendChild(area);
      var ft = el('div', 'sq-foot'); tail(s, ft); if (ft.childNodes.length) slide.appendChild(ft);
    },
    compare: function (s, slide, ctx) {
      slide.appendChild(header(s, ctx));
      var n = s.columns.length;
      var grid = el('div', 'cp-grid n' + n + (s.columns.some(function (c) { return c.image; }) ? ' has-img' : '') + (s.widget ? ' with-widget' : '') + (s.images && s.images.length ? ' with-figs' : ''));
      grid.style.gridTemplateColumns = (s.rowLabelW || 230) + 'px ' + (s.cols || 'repeat(' + n + ', 1fr)');   /* cols: 칸 너비를 직접 정할 때 (예: '300px 1fr') */
      grid.appendChild(el('div', 'cp-corner'));
      s.columns.forEach(function (c) {
        var hd = el('div', 'cp-head' + (c.image ? ' has-img' : ''));
        if (c.image) hd.appendChild(figure(c.image, 'main'));
        hd.appendChild(el('div', 'cp-name', md(c.head) + (c.sub ? '<small>' + md(c.sub) + '</small>' : '')));
        grid.appendChild(hd);
      });
      s.rows.forEach(function (r) {
        grid.appendChild(el('div', 'cp-rl', esc(r.label)));
        r.cells.forEach(function (c) { grid.appendChild(el('div', 'cp-cell', '<span>' + md(c) + '</span>')); });
      });
      slide.appendChild(grid);
      var ft = el('div', 'cp-foot');
      if (s.images && s.images.length) { var cf = el('div', 'cp-figs'); s.images.forEach(function (im) { cf.appendChild(figure(im, 'main')); }); ft.appendChild(cf); }
      if (s.widget) ft.appendChild(widgetSlot(s));
      if (s.footnote) ft.appendChild(el('p', 'footnote', md(s.footnote)));
      if (s.links) ft.appendChild(linksRow(s.links));
      if (ft.childNodes.length) slide.appendChild(ft);
    },
    image: function (s, slide, ctx) {
      var img = s.images[0], portrait = img.h > img.w * 1.1;
      var wrap = el('div', 'im-wrap ' + (portrait ? 'portrait' : 'landscape'));
      var pic = el('div', 'im-pic'); pic.appendChild(figure(img, 'main')); wrap.appendChild(pic);
      var tx = el('div', 'im-text');
      if (s.kicker) tx.appendChild(el('div', 'kicker', md(s.kicker)));
      if (s.title) tx.appendChild(el('h2', '', md(s.title)));
      if (s.caption) tx.appendChild(el('p', 'im-cap', md(s.caption)));
      if (s.points) tx.appendChild(pointsList(s.points));
      tail(s, tx);
      wrap.appendChild(tx); slide.appendChild(wrap);
    },
    question: function (s, slide, ctx) {
      var box = el('div', 'q-box');
      if (s.kicker) box.appendChild(el('div', 'kicker', md(s.kicker)));
      box.appendChild(el('h2', '', md(s.title)));
      if (s.sub) box.appendChild(el('p', 'q-sub', md(s.sub)));
      if (s.options) { var op = el('div', 'q-options'); s.options.forEach(function (o) { op.appendChild(el('span', '', md(o))); }); box.appendChild(op); }
      slide.appendChild(box);
      slide.appendChild(bigTrace(60 + ctx.index, 'q-trace', { h: 150, amp: 30 }));
      if (s.recall) { var rc = el('ul', 'q-recall'); s.recall.forEach(function (r) { rc.appendChild(el('li', '', md(r))); }); slide.appendChild(rc); }
    },
    timeline: function (s, slide, ctx) {
      slide.appendChild(header(s, ctx));
      var tl = el('div', 'tl'), n = s.items.length;
      tl.appendChild(el('div', 'tl-axis'));
      if (s.lanes) tl.appendChild(el('div', 'tl-legend', '<span>↑ ' + esc(s.lanes[0]) + '</span><span>↓ ' + esc(s.lanes[1]) + '</span>'));
      var last = { up: -1, down: -1 }, lvl = { up: 0, down: 0 };
      s.items.forEach(function (it, i) {
        var side = it.lane === 'down' ? 'down' : 'up';
        /* 같은 쪽에 바로 붙은 항목은 높이를 엇갈려 글자가 겹치지 않게 한다. */
        lvl[side] = (last[side] === i - 1) ? 1 - lvl[side] : 0; last[side] = i;
        var node = el('div', 'tl-item ' + side + ' lv' + lvl[side] + (it.stone ? ' stone' : ''));
        node.style.left = ((i + 0.5) / n * 100) + '%';
        node.innerHTML = '<span class="dot"></span><span class="stem"></span><div class="tl-card"><b class="ty">' + esc(it.year) + '</b><span class="tn">' + md(it.name) + '</span>' + (it.what ? '<span class="tw">' + md(it.what) + '</span>' : '') + '</div>';
        if (it.ref) node.dataset.goto = it.ref;
        tl.appendChild(node);
      });
      slide.appendChild(tl);
      if (s.footnote) slide.appendChild(el('p', 'footnote tl-foot', md(s.footnote)));
    },
    refs: function (s, slide, ctx) {
      slide.appendChild(header(s, ctx));
      var ol = el('ol', 'rf-list');
      (window.DECK_REFS || []).forEach(function (r) { ol.appendChild(el('li', '', '<span class="rs">' + esc(r.slide) + '</span>' + esc(r.text))); });
      slide.appendChild(ol);
      if (s.footnote) slide.appendChild(el('p', 'footnote rf-foot', md(s.footnote)));
    }
  };

  var uid = 0;
  /* ctx: {index, total, sections, slides, meta, sectionStarts} */
  function renderSlide(s, ctx) {
    ctx = Object.assign({}, ctx, { uid: ++uid });
    var darkDefault = { cover: 1, section: 1, image: 1, question: 1 };
    var tone = s.tone || (darkDefault[s.layout] ? 'dark' : 'paper');
    var slide = el('section', 'slide tone-' + tone + ' lay-' + s.layout + (s.kind ? ' kind-' + s.kind : '') + (s.big ? ' big' : '') + (s.revealTitle ? ' hide-title' : '') + (ctx.meta && ctx.meta.onePoint ? ' op' : ''));   /* op: 한 장표에 포인트 하나(v3). 글이 적은 만큼 크게 쓴다. */
    slide.dataset.id = s.id;
    layouts[s.layout](s, slide, ctx);
    chrome(slide, s, ctx);
    return slide;
  }

  /* 이미지를 칸 안에 비율대로 맞추고, 캡션을 이미지 폭에 붙인다.
     작은 원본(가로 800px 미만 등)은 원래 크기의 1.3배까지만 키운다. 장표가 화면에 보일 때 부른다. */
  function fitFigures(slide) {
    var figs = slide.querySelectorAll('.fig:not(.fit-cover)');
    var jobs = [];
    figs.forEach(function (f) { f.style.width = ''; f.style.flex = ''; if (f.dataset.grow) f.style.flexGrow = f.dataset.grow; var b = f.querySelector('.fig-box'); b.style.flex = ''; b.style.height = ''; b.style.width = ''; });
    figs.forEach(function (f) {
      var b = f.querySelector('.fig-box'); if (b.classList.contains('missing')) return;
      var bw = b.clientWidth, bh = b.clientHeight, w = +f.dataset.w, h = +f.dataset.h;
      if (!bw || !bh || !w || !h) return;
      var k = Math.min(bw / w, bh / h, +f.dataset.up || 1.3);
      jobs.push([f, b, Math.round(w * k), Math.round(h * k)]);
    });
    jobs.forEach(function (j) {
      j[1].style.flex = 'none'; j[1].style.width = j[2] + 'px'; j[1].style.height = j[3] + 'px';
      /* keep: 카드 안 그림은 칸 크기를 그대로 두고 그 안에서 가운데에 둔다(카드끼리 글줄이 맞게) */
      if (!j[0].classList.contains('keep')) { j[0].style.flex = 'none'; j[0].style.width = j[2] + 'px'; }
    });
    slide.dataset.fitted = '1';
  }

  BCI.t = t; BCI.esc = esc; BCI.md = md; BCI.el = el;
  BCI.renderSlide = renderSlide; BCI.fitFigures = fitFigures; BCI.STAGE = { W: W, H: H };
})();
