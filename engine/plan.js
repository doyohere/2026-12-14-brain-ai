/* 발표 기획 · 스토리보드 화면 (plan.html).
   content/slides.js 를 바꾸지 않고 브라우저(localStorage)에 작업 상태를 자동 저장한다. */
(function () {
  var root = document.getElementById('plan'), deck = window.DECK;
  if (!deck || !Array.isArray(deck.slides)) {
    root.innerHTML = '<div style="padding:32px;font-family:sans-serif"><b>content/slides.js 를 읽지 못했습니다.</b></div>';
    return;
  }

  var esc = BCI.esc, W = BCI.STAGE.W;
  var SLIDES = deck.slides, SECTIONS = deck.sections || [], META = deck.meta || {};
  var BY_ID = {}; SLIDES.forEach(function (s, i) { BY_ID[s.id] = { s: s, idx: i }; });
  var ORIG_SECTION_STARTS = SECTIONS.map(function (_, i) {
    return SLIDES.findIndex(function (s) { return s.layout === 'section' && s.section === i; });
  });
  var APX_SLIDE = SLIDES.find(function (s) { return s.layout === 'section' && s.title === '부록'; });
  var APX_ID = APX_SLIDE ? APX_SLIDE.id : null;
  var APX_ORIG_IDX = APX_ID ? BY_ID[APX_ID].idx : SLIDES.length;

  var VER = String(META.version || 1);
  var STORE_KEY = 'bci-deck-plan-v' + VER;

  function defaultOrder() {
    return SLIDES.map(function (s) { return { kind: 'slide', id: s.id }; });
  }

  function freshState() {
    return {
      v: 1,
      pace: 260,       // 분당 글자 수 (공백 제외)
      targetMin: 55,   // 본편 목표 시간(분, Q&A 제외)
      viewMode: 'storyboard',
      scope: 'main',
      onlyCaution: false,
      onlyMedia: false,
      query: '',
      nextUid: 1,
      items: defaultOrder(),
      overrides: {}    // id -> { status, notes, memo, mediaSec, showOrig }
    };
  }

  var st = freshState();
  var storageOk = true;
  try {
    var raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && parsed.v === 1 && Array.isArray(parsed.items)) {
        st = Object.assign(freshState(), parsed);
        reconcileItems();
      }
    }
  } catch (e) { storageOk = false; }

  function reconcileItems() {
    var seen = {}, clean = [];
    st.items.forEach(function (it) {
      if (!it) return;
      if (it.kind === 'slide') {
        if (BY_ID[it.id] && !seen[it.id]) { seen[it.id] = true; clean.push({ kind: 'slide', id: it.id }); }
      } else if (it.kind === 'new') {
        clean.push(it);
      }
    });
    SLIDES.forEach(function (s) {
      if (!seen[s.id]) clean.push({ kind: 'slide', id: s.id });
    });
    st.items = clean;
  }

  var undoStack = [];
  function pushUndo(label) {
    undoStack.push({ label: label, items: JSON.parse(JSON.stringify(st.items)), overrides: JSON.parse(JSON.stringify(st.overrides)) });
    if (undoStack.length > 20) undoStack.shift();
  }
  function undo() {
    var prev = undoStack.pop();
    if (!prev) return;
    st.items = prev.items;
    st.overrides = prev.overrides;
    save();
    renderAll();
    toast('되돌렸습니다: ' + prev.label);
  }

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); storageOk = true; }
    catch (e) { storageOk = false; }
    updateSavedBadge();
  }

  /* ── 도우미: 시간·텍스트·소속 ── */
  function ov(id, create) {
    if (!st.overrides[id] && create) st.overrides[id] = {};
    return st.overrides[id] || {};
  }

  function defaultMediaSec(s) {
    var sec = 0;
    (s.images || []).forEach(function (im) {
      if (im.mediaLabel) {
        var matches = String(im.mediaLabel).match(/(\d+)\s*초/g);
        if (matches) matches.forEach(function (m) { sec += parseInt(m, 10) || 0; });
        else if (im.video || im.audio) sec += 30;
      } else if (im.video || im.audio) {
        sec += 30;
      } else if (im.embed) {
        sec += 30;
      }
    });
    if (s.widget) sec += 20;
    return sec;
  }

  function effectiveNotes(s) {
    var o = ov(s.id);
    return o.notes !== undefined ? o.notes : (s.notes || '');
  }

  function effectiveMediaSec(s) {
    var o = ov(s.id);
    return o.mediaSec !== undefined ? Number(o.mediaSec) || 0 : defaultMediaSec(s);
  }

  function charCount(txt) {
    return String(txt || '').replace(/\s+/g, '').length;
  }

  function itemTimes(it) {
    if (it.kind === 'new') {
      var est = Math.max(0, Number(it.estSec) || 0);
      return { chars: charCount(it.notes || ''), speakSec: est, mediaSec: 0, totalSec: est, cut: it.status === 'cut' };
    }
    var s = BY_ID[it.id].s, o = ov(it.id);
    var notes = effectiveNotes(s), chars = charCount(notes);
    var speakSec = chars ? Math.max(4, Math.round(chars / st.pace * 60)) : 0;
    var mediaSec = effectiveMediaSec(s);
    return {
      chars: chars,
      speakSec: speakSec,
      mediaSec: mediaSec,
      totalSec: speakSec + mediaSec,
      cut: o.status === 'cut'
    };
  }

  function fmtSec(sec) {
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    if (m === 0) return s + '초';
    return s ? (m + '분 ' + s + '초') : (m + '분');
  }

  function fmtClock(sec) {
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function hasMedia(s) {
    if (s.widget) return true;
    return (s.images || []).some(function (im) { return !!(im.video || im.audio || im.embed); });
  }

  function mediaLabelText(s) {
    var parts = [];
    (s.images || []).forEach(function (im) {
      if (im.video) parts.push('▶ ' + (im.mediaLabel || '영상'));
      else if (im.audio) parts.push('♪ ' + (im.mediaLabel || '소리'));
      else if (im.embed) parts.push('▶ ' + (im.mediaLabel || '인터넷 영상'));
    });
    if (s.widget) parts.push('⚡ D키 시연');
    return parts.join(' · ');
  }

  function screenSummary(s) {
    var parts = [];
    if (s.kicker) parts.push(s.kicker);
    if (s.year) parts.push(s.year);
    if (s.subtitle) parts.push(s.subtitle);
    if (s.caption) parts.push(s.caption);
    if (s.points && s.points.length) parts.push(s.points.join(' / '));
    if (s.steps && s.steps.length) {
      parts.push(s.steps.map(function (st) {
        return (st.when ? st.when + ' ' : '') + st.label + (st.text ? '(' + st.text + ')' : '');
      }).join(' → '));
    }
    if (s.columns && s.columns.length) {
      parts.push('비교: ' + s.columns.map(function (c) { return c.head; }).join(' vs '));
    }
    if (s.options && s.options.length) parts.push('선택지: ' + s.options.join(' / '));
    if (s.quote && s.quote.text) parts.push('인용: “' + s.quote.text + '”');
    if (s.footnote) parts.push('각주: ' + s.footnote);
    return parts.join(' · ').replace(/\*\*/g, '');
  }

  function isSlideEdited(s) {
    var o = ov(s.id);
    if (o.notes !== undefined && o.notes !== (s.notes || '')) return true;
    if (o.mediaSec !== undefined && Number(o.mediaSec) !== defaultMediaSec(s)) return true;
    if (o.status && o.status !== '') return true;
    if ((o.memo || '').trim()) return true;
    return false;
  }

  /* ── 현재 순서 기준으로 묶음(섹션)과 본편/부록 경계 계산 ── */
  function analyzePlan() {
    var apxPos = APX_ID ? st.items.findIndex(function (it) { return it.kind === 'slide' && it.id === APX_ID; }) : st.items.length;
    if (apxPos < 0) apxPos = st.items.length;

    var curGroupKey = 'intro';
    var curGroupTitle = '도입';
    var groups = {};
    var groupOrder = [];
    function ensureGroup(key, title, isApx) {
      if (!groups[key]) {
        groups[key] = { key: key, title: title, isApx: !!isApx, count: 0, activeCount: 0, speakSec: 0, mediaSec: 0, totalSec: 0, firstDomId: null };
        groupOrder.push(groups[key]);
      }
      return groups[key];
    }

    var rows = [];
    var mainNo = 0, apxNo = 0;
    var cumMainSec = 0;
    var totalMainActive = 0, totalMainAll = 0, totalApx = 0;
    var mainSpeakSec = 0, mainMediaSec = 0, cutCount = 0, newCount = 0;

    st.items.forEach(function (it, pos) {
      var inApx = pos >= apxPos;
      if (it.kind === 'slide') {
        var s = BY_ID[it.id].s;
        if (s.layout === 'section') {
          curGroupKey = s.id;
          curGroupTitle = s.title;
        }
      }
      var g = ensureGroup(curGroupKey, curGroupTitle, inApx);
      var t = itemTimes(it);
      var noLabel = '';
      if (inApx) { apxNo++; totalApx++; noLabel = '부록 ' + apxNo; }
      else { mainNo++; totalMainAll++; noLabel = String(mainNo); }
      if (it.kind === 'new') newCount++;
      if (t.cut) cutCount++;

      var cumBefore = cumMainSec;
      if (!inApx && !t.cut) {
        totalMainActive++;
        mainSpeakSec += t.speakSec;
        mainMediaSec += t.mediaSec;
        cumMainSec += t.totalSec;
      }

      g.count++;
      if (!t.cut) {
        g.activeCount++;
        g.speakSec += t.speakSec;
        g.mediaSec += t.mediaSec;
        g.totalSec += t.totalSec;
      }

      rows.push({
        pos: pos,
        it: it,
        inApx: inApx,
        noLabel: noLabel,
        groupKey: curGroupKey,
        groupTitle: curGroupTitle,
        t: t,
        cumBefore: cumBefore,
        cumAfter: cumMainSec
      });
    });

    return {
      apxPos: apxPos,
      rows: rows,
      groups: groupOrder,
      totalMainActive: totalMainActive,
      totalMainAll: totalMainAll,
      totalApx: totalApx,
      mainSpeakSec: mainSpeakSec,
      mainMediaSec: mainMediaSec,
      mainTotalSec: mainSpeakSec + mainMediaSec,
      cutCount: cutCount,
      newCount: newCount
    };
  }

  /* ── 토스트 & 모달 ── */
  var toastEl = null, toastTimer = null;
  function toast(msg, withUndo) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'pl-toast'; root.appendChild(toastEl); }
    toastEl.innerHTML = '<span>' + esc(msg) + '</span>' + (withUndo && undoStack.length ? '<button type="button" data-undo="1">되돌리기</button>' : '');
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 4500);
  }

  var modalEl = null;
  function closeModal() {
    if (!modalEl) return;
    modalEl.querySelectorAll('.fig.has-media').forEach(function (f) { if (f._stopMedia) f._stopMedia(); });
    modalEl.querySelectorAll('.widget').forEach(function (h) { if (h._w) h._w.stop(); });
    modalEl.remove(); modalEl = null;
  }

  function openSlideModal(id) {
    var entry = BY_ID[id]; if (!entry) return;
    closeModal();
    var s = entry.s;
    modalEl = document.createElement('div');
    modalEl.className = 'pl-modal';
    var notes = effectiveNotes(s);
    modalEl.innerHTML =
      '<div class="pl-modal-card">' +
      '<div class="pl-modal-hd"><h3>' + esc((s.short || s.title || s.id).replace(/\*\*/g, '')) + ' <small style="color:var(--mute);font-weight:400">' + esc(s.id) + '</small></h3>' +
      '<a class="pl-deck-link" href="index.html#' + esc(s.id) + '" target="_blank">발표 창에서 열기 ↗</a>' +
      '<button type="button" data-close="1">닫기 (Esc)</button></div>' +
      '<div class="pl-modal-stage"></div>' +
      (s.caution && s.caution.length ? '<ul class="pl-caution">' + s.caution.map(function (c) { return '<li>' + BCI.md(c) + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="pl-modal-notes">' + (notes ? esc(notes) : '<span style="color:var(--mute)">발표자 노트가 없습니다.</span>') + '</div>' +
      '</div>';
    root.appendChild(modalEl);

    var stage = modalEl.querySelector('.pl-modal-stage');
    var sl = BCI.renderSlide(s, { index: entry.idx, total: SLIDES.length, sections: SECTIONS, slides: SLIDES, meta: META, sectionStarts: ORIG_SECTION_STARTS });
    stage.appendChild(sl);
    function scaleModal() {
      if (!modalEl) return;
      sl.style.transform = 'scale(' + (stage.clientWidth / W) + ')';
    }
    scaleModal();
    BCI.fitFigures(sl);
    sl.querySelectorAll('.widget').forEach(function (h) { h._w = BCI.widgets[h.dataset.widget](h); h._w.start(); });
    modalEl._rescale = scaleModal;
    modalEl.addEventListener('click', function (e) {
      if (e.target === modalEl || e.target.closest('[data-close]')) closeModal();
    });
  }

  function openExportModal(title, text) {
    closeModal();
    modalEl = document.createElement('div');
    modalEl.className = 'pl-modal';
    modalEl.innerHTML =
      '<div class="pl-modal-card">' +
      '<div class="pl-modal-hd"><h3>' + esc(title) + '</h3>' +
      '<button type="button" class="primary" data-copy-modal="1">전체 복사</button>' +
      '<button type="button" data-close="1">닫기</button></div>' +
      '<textarea class="pl-export-ta" readonly></textarea>' +
      '</div>';
    root.appendChild(modalEl);
    var ta = modalEl.querySelector('textarea');
    ta.value = text;
    modalEl.addEventListener('click', function (e) {
      if (e.target === modalEl || e.target.closest('[data-close]')) closeModal();
      else if (e.target.closest('[data-copy-modal]')) {
        ta.select();
        try { navigator.clipboard.writeText(text); toast('클립보드에 복사했습니다.'); }
        catch (err) { document.execCommand('copy'); toast('복사했습니다.'); }
      }
    });
  }

  /* ── 정리본(마크다운) 생성 ── */
  function buildMarkdownSummary() {
    var info = analyzePlan();
    var out = [];
    out.push('# 뇌와 AI — 발표 구성 정리본 (' + new Date().toLocaleDateString('ko-KR') + ')');
    out.push('- 본편: ' + info.totalMainActive + '장 (제외 ' + info.cutCount + '장, 새 구상 ' + info.newCount + '장) / 부록: ' + info.totalApx + '장');
    out.push('- 예상 시간 (분당 ' + st.pace + '자 기준): 말하기 ' + fmtSec(info.mainSpeakSec) + ' + 영상·시연 ' + fmtSec(info.mainMediaSec) + ' = 총 **' + fmtSec(info.mainTotalSec) + '** (목표 ' + st.targetMin + '분)');
    out.push('');

    out.push('## 1. 묶음별 시간 배분');
    info.groups.forEach(function (g) {
      if (g.isApx) return;
      out.push('- **' + g.title + '**: ' + g.activeCount + '장 · ' + fmtSec(g.totalSec) + ' (말하기 ' + fmtSec(g.speakSec) + (g.mediaSec ? ' + 미디어 ' + fmtSec(g.mediaSec) : '') + ')');
    });
    out.push('');

    out.push('## 2. 현재 본편 순서');
    info.rows.filter(function (r) { return !r.inApx; }).forEach(function (r) {
      if (r.it.kind === 'new') {
        out.push('- **[새 장표 추가] ' + (r.it.title || '(제목 미정)') + '** (' + fmtSec(r.t.totalSec) + ')');
        if (r.it.body) out.push('  - 화면 구상: ' + r.it.body.replace(/\n/g, ' / '));
        if (r.it.notes) out.push('  - 읽을 말: ' + r.it.notes.replace(/\n+/g, ' '));
        return;
      }
      var s = BY_ID[r.it.id].s, o = ov(s.id);
      var tag = o.status === 'cut' ? '[빼기] ' : o.status === 'boost' ? '[보강] ' : o.status === 'check' ? '[확인] ' : '';
      var moved = BY_ID[s.id].idx >= APX_ORIG_IDX ? ' *(부록에서 본편으로 이동)*' : '';
      out.push('- ' + r.noLabel + '. ' + tag + '**' + (s.short || s.title || s.id).replace(/\*\*/g, '') + '** (`' + s.id + '`, ' + fmtSec(r.t.totalSec) + ')' + moved);
      if ((o.memo || '').trim()) out.push('  - 메모: ' + o.memo.trim().replace(/\n+/g, ' / '));
    });
    out.push('');

    var cutRows = info.rows.filter(function (r) { return r.t.cut; });
    var movedToApx = info.rows.filter(function (r) { return r.inApx && r.it.kind === 'slide' && BY_ID[r.it.id].idx < APX_ORIG_IDX; });
    if (cutRows.length || movedToApx.length) {
      out.push('## 3. 빼거나 부록으로 내린 장표');
      cutRows.forEach(function (r) {
        var name = r.it.kind === 'new' ? (r.it.title || '새 장표') : ((BY_ID[r.it.id].s.short || BY_ID[r.it.id].s.title) + ' (' + r.it.id + ')');
        var memo = r.it.kind === 'slide' ? (ov(r.it.id).memo || '') : '';
        out.push('- [빼기 표시] ' + name + (memo ? ' — ' + memo : ''));
      });
      movedToApx.forEach(function (r) {
        var s = BY_ID[r.it.id].s;
        out.push('- [부록으로 이동] ' + (s.short || s.title) + ' (`' + s.id + '`)');
      });
      out.push('');
    }

    var editedNotes = info.rows.filter(function (r) {
      if (r.it.kind !== 'slide') return false;
      var s = BY_ID[r.it.id].s, o = ov(s.id);
      return o.notes !== undefined && o.notes !== (s.notes || '');
    });
    if (editedNotes.length) {
      out.push('## 4. 수정된 발표자 대본 (' + editedNotes.length + '장)');
      editedNotes.forEach(function (r) {
        var s = BY_ID[r.it.id].s, o = ov(s.id);
        out.push('### ' + r.noLabel + '. ' + (s.short || s.title) + ' (`' + s.id + '`)');
        out.push(o.notes);
        out.push('');
      });
    }

    return out.join('\n');
  }

  /* ── 뼈대 그리기 ── */
  root.innerHTML =
    '<header class="pl-top">' +
    '<div class="pl-bar1">' +
    '<div class="pl-title"><h1>' + esc(META.title || '발표') + ' · 발표 기획 보드</h1><span class="pl-sub">뭘 빼고 · 뭘 더하고 · 순서 · 읽을 말</span></div>' +
    '<div class="pl-meter">' +
    '<div class="pl-meter-nums"><strong class="pl-total-time">0분</strong><span class="pl-time-break"></span></div>' +
    '<div class="pl-gauge"><div class="pl-gauge-fill"></div></div>' +
    '<label class="pl-cfg">속도 <select data-cfg="pace"><option value="230">천천히(230자)</option><option value="260">보통(260자)</option><option value="290">빠르게(290자)</option></select></label>' +
    '<label class="pl-cfg">목표 <select data-cfg="targetMin"><option value="50">50분</option><option value="55">55분</option><option value="60">60분</option></select></label>' +
    '</div>' +
    '<div class="pl-actions">' +
    '<span class="pl-saved"></span>' +
    '<button type="button" class="primary" data-act="copy">정리본 복사</button>' +
    '<button type="button" data-act="save">저장(.json)</button>' +
    '<button type="button" data-act="load">불러오기</button>' +
    '<button type="button" data-act="print">인쇄</button>' +
    '<button type="button" data-act="reset">초기화</button>' +
    '<a class="pl-deck-link" href="index.html">슬라이드로 →</a>' +
    '<input type="file" accept=".json,application/json" hidden>' +
    '</div></div>' +
    '<div class="pl-bar2">' +
    '<div class="pl-seg" data-grp="viewMode"><button type="button" data-val="storyboard">스토리보드 (그림+대본)</button><button type="button" data-val="outline">순서 한눈에 (압축)</button></div>' +
    '<div class="pl-seg" data-grp="scope"><button type="button" data-val="main">본편만</button><button type="button" data-val="all">전체(부록 포함)</button><button type="button" data-val="appendix">부록만</button><button type="button" data-val="changed">손댄 것만</button></div>' +
    '<button type="button" data-flt="caution">주의사항만</button>' +
    '<button type="button" data-flt="media">영상·시연만</button>' +
    '<input type="search" class="pl-search" placeholder="제목·대본·메모 검색">' +
    '</div>' +
    '<div class="pl-secbar"></div>' +
    '</header>' +
    '<main class="pl-wrap"><div class="pl-list"></div></main>';

  var $ = function (sel) { return root.querySelector(sel); };
  var listEl = $('.pl-list'), secBarEl = $('.pl-secbar'), fileIn = $('input[type=file]');

  function updateSavedBadge() {
    $('.pl-saved').textContent = storageOk ? '자동 저장됨' : '';
  }

  function updateHeaderMetrics(info) {
    info = info || analyzePlan();
    var totMin = Math.round(info.mainTotalSec / 60 * 10) / 10;
    var remSec = st.targetMin * 60 - info.mainTotalSec;
    var timeEl = $('.pl-total-time');
    timeEl.textContent = fmtSec(info.mainTotalSec);
    timeEl.classList.toggle('over', remSec < 0);

    var remTxt = remSec >= 0 ? ('여유 ' + fmtSec(remSec)) : (fmtSec(-remSec) + ' 초과');
    $('.pl-time-break').textContent = '본편 ' + info.totalMainActive + '장 · 말하기 ' + fmtSec(info.mainSpeakSec) + ' + 미디어 ' + fmtSec(info.mainMediaSec) + ' (' + remTxt + ')';

    var pct = Math.min(100, Math.round(info.mainTotalSec / (st.targetMin * 60) * 100));
    var fill = $('.pl-gauge-fill');
    fill.style.width = pct + '%';
    fill.className = 'pl-gauge-fill' + (remSec < 0 ? ' over' : pct > 90 ? ' warn' : '');

    /* 섹션 점프 바 */
    secBarEl.innerHTML = info.groups.map(function (g) {
      return '<button type="button" class="pl-sec-chip" data-jump="' + esc(g.key) + '"><span>' + esc(g.title) + '</span><span class="sc-n">' + g.activeCount + '장</span><span class="sc-t">' + fmtSec(g.totalSec) + '</span></button>';
    }).join('');
  }

  function syncToolbarUI() {
    $('[data-cfg="pace"]').value = String(st.pace);
    $('[data-cfg="targetMin"]').value = String(st.targetMin);
    root.querySelectorAll('[data-grp="viewMode"] button').forEach(function (b) { b.classList.toggle('on', b.dataset.val === st.viewMode); });
    root.querySelectorAll('[data-grp="scope"] button').forEach(function (b) { b.classList.toggle('on', b.dataset.val === st.scope); });
    $('[data-flt="caution"]').classList.toggle('on', !!st.onlyCaution);
    $('[data-flt="media"]').classList.toggle('on', !!st.onlyMedia);
    $('.pl-search').value = st.query || '';
    listEl.classList.toggle('is-outline', st.viewMode === 'outline');
  }

  /* ── 행 필터링 ── */
  function rowMatches(r) {
    if (st.scope === 'main' && r.inApx) return false;
    if (st.scope === 'appendix' && !r.inApx) return false;
    if (st.scope === 'changed') {
      if (r.it.kind === 'new') return true;
      var s = BY_ID[r.it.id].s;
      var moved = (r.inApx && BY_ID[s.id].idx < APX_ORIG_IDX) || (!r.inApx && BY_ID[s.id].idx >= APX_ORIG_IDX);
      if (!isSlideEdited(s) && !moved) return false;
    }
    if (r.it.kind === 'slide') {
      var sl = BY_ID[r.it.id].s;
      if (st.onlyCaution && !(sl.caution && sl.caution.length)) return false;
      if (st.onlyMedia && !hasMedia(sl)) return false;
    } else {
      if (st.onlyCaution || st.onlyMedia) return false;
    }
    var q = (st.query || '').trim().toLowerCase();
    if (q) {
      if (r.it.kind === 'new') {
        var nHay = [r.it.title, r.it.body, r.it.notes, r.it.memo].join(' ').toLowerCase();
        if (nHay.indexOf(q) < 0) return false;
      } else {
        var sd = BY_ID[r.it.id].s, o = ov(sd.id);
        var hay = [sd.id, sd.short, sd.title, screenSummary(sd), effectiveNotes(sd), o.memo || '', (sd.caution || []).join(' ')].join(' ').toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
    }
    return true;
  }

  function insertBar(pos) {
    var d = document.createElement('div');
    d.className = 'pl-insert';
    d.innerHTML = '<button type="button" data-insert="' + pos + '">+ 여기에 새 장표 추가</button>';
    return d;
  }

  function autoGrow(ta) {
    ta.style.height = 'auto';
    ta.style.height = Math.max(ta.classList.contains('pl-notes-ta') ? 92 : 36, ta.scrollHeight + 2) + 'px';
  }

  var thumbQueue = [];
  function flushThumbs() {
    thumbQueue.forEach(function (job) {
      var box = job.thumb, sl = job.sl;
      var w = box.clientWidth;
      if (w > 0) {
        sl.style.transform = 'scale(' + (w / W) + ')';
        if (sl.dataset.fitted !== '1') {
          BCI.fitFigures(sl);
          sl.querySelectorAll('.widget').forEach(function (h) {
            if (!h._w) h._w = BCI.widgets[h.dataset.widget](h);
            h._w.still();
          });
        }
      }
    });
  }
  window.addEventListener('resize', function () {
    flushThumbs();
    if (modalEl && modalEl._rescale) modalEl._rescale();
  });

  function renderAll() {
    syncToolbarUI();
    updateSavedBadge();
    var info = analyzePlan();
    updateHeaderMetrics(info);

    listEl.innerHTML = '';
    thumbQueue = [];
    var lastGroupKey = null;
    var visibleRows = info.rows.filter(rowMatches);

    if (!visibleRows.length) {
      listEl.innerHTML = '<div style="padding:48px 20px;text-align:center;color:var(--mute);background:var(--paper);border:1px solid var(--rule);border-radius:10px;">조건에 맞는 장표가 없습니다. 필터나 검색어를 비워 보세요.</div>';
      return;
    }

    var groupMap = {};
    info.groups.forEach(function (g) { groupMap[g.key] = g; });

    visibleRows.forEach(function (r, vi) {
      if (r.groupKey !== lastGroupKey) {
        lastGroupKey = r.groupKey;
        var g = groupMap[r.groupKey];
        var secHd = document.createElement('div');
        secHd.className = 'pl-sec-head' + (g.isApx ? ' is-apx' : '');
        secHd.id = 'grp-' + g.key;
        secHd.innerHTML = '<h2>' + esc(g.title) + '</h2><div class="pl-sec-meta"><span>' + g.activeCount + '장</span><span>' + fmtSec(g.totalSec) + '</span></div>';
        listEl.appendChild(secHd);
        if (vi === 0) listEl.appendChild(insertBar(r.pos));
      }

      var card = buildRow(r, info);
      listEl.appendChild(card);
      listEl.appendChild(insertBar(r.pos + 1));
    });

    requestAnimationFrame(function () {
      flushThumbs();
      listEl.querySelectorAll('textarea').forEach(autoGrow);
    });
  }

  function buildRow(r, info) {
    var it = r.it, isNew = it.kind === 'new';
    var card = document.createElement('article');
    card.dataset.pos = String(r.pos);
    card.draggable = true;

    if (isNew) {
      card.className = 'pl-row is-new' + (r.inApx ? ' is-apx' : '') + (it.status === 'cut' ? ' st-cut' : '');
      if (st.viewMode === 'outline') {
        card.innerHTML =
          '<div class="pl-outline-line">' +
          '<span class="pl-drag" title="끌어서 순서 바꾸기">⠿</span>' +
          '<span class="pl-num">새</span>' +
          '<span class="pl-outline-title">' + esc(it.title || '(새 장표 구상)') + '</span>' +
          '<span class="pl-outline-snip">' + esc(it.notes || it.body || '내용을 입력하려면 스토리보드 보기로 전환하세요') + '</span>' +
          '<span class="pl-time-pill">' + fmtSec(r.t.totalSec) + '</span>' +
          '<div class="pl-mv-grp">' +
          '<button type="button" data-mv="-1">▲</button><button type="button" data-mv="1">▼</button>' +
          '<button type="button" data-del-new="1">삭제</button>' +
          '</div></div>';
        return card;
      }

      card.innerHTML =
        '<div class="pl-left">' +
        '<div class="pl-meta"><span class="pl-num">새 장표</span><span class="pl-badge">' + esc(r.groupTitle) + '</span>' +
        '<span class="pl-time-pill">' + (r.t.cut ? '제외됨' : fmtSec(r.t.totalSec) + ' <small>누적 ' + fmtClock(r.cumAfter) + '</small>') + '</span></div>' +
        '<div class="pl-new-box"><input type="text" data-new-f="title" placeholder="새 장표 제목 (무엇을 말하는 장표인가)" value="' + esc(it.title || '') + '">' +
        '<textarea data-new-f="body" placeholder="화면에 들어갈 자료·그림·핵심 글...">' + esc(it.body || '') + '</textarea></div>' +
        '<div class="pl-ctrl">' +
        '<label class="pl-media-row">예상 시간(초) <input type="number" min="0" step="10" data-new-f="estSec" value="' + esc(it.estSec != null ? it.estSec : 60) + '"></label>' +
        '<div class="pl-mv-grp"><span class="pl-drag" title="끌어서 이동">⠿</span><button type="button" data-mv="-1">▲</button><button type="button" data-mv="1">▼</button><button type="button" data-del-new="1">삭제</button></div>' +
        '</div></div>' +
        '<div class="pl-right">' +
        '<div class="pl-r-head"><h3>새로 넣을 장표 구상</h3></div>' +
        '<div class="pl-script-box"><div class="pl-script-top"><b>읽을 말 (대본 초안)</b><span class="pl-chars">' + charCount(it.notes || '') + '자</span></div>' +
        '<textarea class="pl-notes-ta" data-new-f="notes" placeholder="이 장표에서 말로 풀 내용...">' + esc(it.notes || '') + '</textarea></div>' +
        '<textarea class="pl-memo-ta" data-new-f="memo" placeholder="메모: 어디서 자료를 가져올지, 왜 필요한지...">' + esc(it.memo || '') + '</textarea>' +
        '</div>';
      return card;
    }

    var s = BY_ID[it.id].s, o = ov(s.id), stVal = o.status || '';
    var title = (s.short || s.title || s.id).replace(/\*\*/g, '');
    var notes = effectiveNotes(s), origNotes = s.notes || '';
    var notesDirty = o.notes !== undefined && o.notes !== origNotes;
    var mediaStr = mediaLabelText(s);

    card.className = 'pl-row' +
      (r.inApx ? ' is-apx' : '') +
      (s.layout === 'section' ? ' is-section-slide' : '') +
      (stVal ? ' st-' + stVal : '');
    card.dataset.id = s.id;

    if (st.viewMode === 'outline') {
      var snip = (notes || '').replace(/\s+/g, ' ').trim();
      card.innerHTML =
        '<div class="pl-outline-line">' +
        '<span class="pl-drag" title="끌어서 순서 바꾸기">⠿</span>' +
        '<span class="pl-num">' + esc(r.noLabel) + '</span>' +
        '<span class="pl-id">' + esc(s.id) + '</span>' +
        '<span class="pl-outline-title">' + esc(title) + '</span>' +
        (mediaStr ? '<span class="pl-badge media">' + esc(mediaStr) + '</span>' : '') +
        (notesDirty ? '<span class="pl-badge edited">대본 수정</span>' : '') +
        ((o.memo || '').trim() ? '<span class="pl-outline-memo" title="' + esc(o.memo) + '">' + esc(o.memo) + '</span>' : '') +
        '<span class="pl-outline-snip">' + esc(snip || screenSummary(s)) + '</span>' +
        '<span class="pl-time-pill">' + (r.t.cut ? '제외' : fmtSec(r.t.totalSec)) + (r.inApx || r.t.cut ? '' : ' <small>' + fmtClock(r.cumAfter) + '</small>') + '</span>' +
        '<div class="pl-status-grp">' +
        statusBtns(stVal) +
        '</div>' +
        '<div class="pl-mv-grp">' +
        '<button type="button" data-mv="-1" title="앞으로">▲</button>' +
        '<button type="button" data-mv="1" title="뒤로">▼</button>' +
        (s.id !== APX_ID ? '<button type="button" data-apx="' + (r.inApx ? 'toMain' : 'toApx') + '">' + (r.inApx ? '↗ 본편' : '부록 ↘') + '</button>' : '') +
        '</div></div>';
      return card;
    }

    var sumText = screenSummary(s);
    var mSec = effectiveMediaSec(s);
    card.innerHTML =
      '<div class="pl-left">' +
      '<div class="pl-meta">' +
      '<span class="pl-num">' + esc(r.noLabel) + '</span>' +
      '<span class="pl-id">' + esc(s.id) + '</span>' +
      '<span class="pl-badge">' + esc(r.groupTitle) + '</span>' +
      (mediaStr ? '<span class="pl-badge media">' + esc(mediaStr) + '</span>' : '') +
      (notesDirty ? '<span class="pl-badge edited">대본 수정</span>' : '') +
      '<span class="pl-time-pill">' + (r.t.cut ? '제외됨 (-' + fmtSec(r.t.totalSec) + ')' : fmtSec(r.t.totalSec) + (r.inApx ? '' : ' <small>누적 ' + fmtClock(r.cumAfter) + '</small>')) + '</span>' +
      '</div>' +
      '<div class="pl-thumb" data-zoom="' + esc(s.id) + '" title="누르면 크게 보고 영상·시연을 재생할 수 있습니다">' +
      '<span class="pl-thumb-zoom">크게 보기 / 재생 ↗</span>' +
      (stVal === 'cut' ? '<div class="pl-cut-veil">빼기 후보</div>' : '') +
      '</div>' +
      '<div class="pl-ctrl">' +
      '<div class="pl-status-grp">' + statusBtns(stVal) + '</div>' +
      '<div class="pl-mv-grp">' +
      '<span class="pl-drag" title="끌어서 순서 바꾸기">⠿</span>' +
      '<button type="button" data-mv="-1" title="앞으로">▲</button>' +
      '<button type="button" data-mv="1" title="뒤로">▼</button>' +
      (s.id !== APX_ID ? '<button type="button" data-apx="' + (r.inApx ? 'toMain' : 'toApx') + '">' + (r.inApx ? '↗ 본편으로' : '부록으로 ↘') + '</button>' : '') +
      '</div></div>' +
      (hasMedia(s) || mSec > 0 ? '<div class="pl-media-row"><span>영상·시연 시간(초)</span><input type="number" min="0" step="5" data-media-sec="1" value="' + mSec + '"></div>' : '') +
      '</div>' +
      '<div class="pl-right">' +
      '<div class="pl-r-head"><h3>' + esc(title) + '</h3>' + (s.kicker ? '<span class="pl-kicker">' + esc(String(s.kicker).replace(/\*\*/g, '')) + '</span>' : '') + '</div>' +
      (sumText ? '<div class="pl-screen-summary"><b>화면 글:</b> ' + esc(sumText) + '</div>' : '') +
      (s.caution && s.caution.length ? '<ul class="pl-caution">' + s.caution.map(function (c) { return '<li>' + BCI.md(c) + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="pl-script-box">' +
      '<div class="pl-script-top"><b>읽을 말 (대본)</b>' +
      (notesDirty ? '<button type="button" class="pl-mini-btn" data-toggle-orig="1">원문 보기</button><button type="button" class="pl-mini-btn" data-revert-notes="1">원문 되돌리기</button>' : '') +
      '<span class="pl-chars">' + r.t.chars + '자 · ~' + fmtSec(r.t.speakSec) + '</span></div>' +
      '<textarea class="pl-notes-ta' + (notesDirty ? ' dirty' : '') + '" data-notes="1" placeholder="이 장표에서 읽을 말...">' + esc(notes) + '</textarea>' +
      (notesDirty && o.showOrig ? '<div class="pl-orig-box"><b>초안 4 원문:</b>\n' + esc(origNotes || '(없음)') + '</div>' : '') +
      '</div>' +
      '<textarea class="pl-memo-ta' + ((o.memo || '').trim() ? ' filled' : '') + '" data-memo="1" placeholder="메모 (왜 넣는지 / 뭘 뺄지·더할지 / 다음 장표 연결 멘트)">' + esc(o.memo || '') + '</textarea>' +
      '</div>';

    var thumb = card.querySelector('.pl-thumb');
    var sl = BCI.renderSlide(s, { index: BY_ID[s.id].idx, total: SLIDES.length, sections: SECTIONS, slides: SLIDES, meta: META, sectionStarts: ORIG_SECTION_STARTS });
    thumb.insertBefore(sl, thumb.firstChild);
    thumbQueue.push({ thumb: thumb, sl: sl });
    return card;
  }

  function statusBtns(cur) {
    return [
      ['', '유지'],
      ['cut', '빼기'],
      ['boost', '보강'],
      ['check', '확인']
    ].map(function (p) {
      return '<button type="button" data-st="' + p[0] + '"' + (cur === p[0] ? ' class="on"' : '') + '>' + p[1] + '</button>';
    }).join('');
  }

  /* ── 구조 변경 동작 ── */
  function moveItem(fromPos, delta) {
    var visible = analyzePlan().rows.filter(rowMatches).map(function (r) { return r.pos; });
    var vi = visible.indexOf(fromPos);
    if (vi < 0) return;
    var targetVi = vi + delta;
    if (targetVi < 0 || targetVi >= visible.length) return;
    var toPos = visible[targetVi];
    pushUndo('순서 이동');
    var moved = st.items.splice(fromPos, 1)[0];
    st.items.splice(toPos, 0, moved);
    save();
    renderAll();
  }

  function moveApx(pos, dir) {
    var info = analyzePlan();
    var it = st.items[pos];
    if (!it || it.kind !== 'slide' || it.id === APX_ID) return;
    var s = BY_ID[it.id].s;
    var label = (s.short || s.title || s.id).replace(/\*\*/g, '');
    pushUndo(dir === 'toApx' ? '부록으로 이동' : '본편으로 이동');
    st.items.splice(pos, 1);
    var apxPos = APX_ID ? st.items.findIndex(function (x) { return x.kind === 'slide' && x.id === APX_ID; }) : st.items.length;
    if (apxPos < 0) apxPos = st.items.length;

    if (dir === 'toApx') {
      st.items.splice(apxPos + 1, 0, it);
      toast('‘' + label + '’을(를) 부록으로 보냈습니다.', true);
    } else {
      var qPos = st.items.findIndex(function (x, i) { return i < apxPos && x.kind === 'slide' && (x.id === 'Q01' || x.id === 'refs'); });
      var dest = qPos >= 0 ? qPos : apxPos;
      st.items.splice(dest, 0, it);
      toast('‘' + label + '’을(를) 본편 끝(Q&A 앞)으로 가져왔습니다.', true);
    }
    save();
    renderAll();
  }

  /* ── 이벤트 연결 ── */
  root.addEventListener('click', function (e) {
    var tg = e.target;
    if (tg.closest('[data-undo]')) { undo(); return; }

    var cfg = tg.closest('[data-grp] button');
    if (cfg) {
      st[cfg.parentElement.dataset.grp] = cfg.dataset.val;
      save(); renderAll(); return;
    }

    var flt = tg.closest('[data-flt]');
    if (flt) {
      var k = flt.dataset.flt === 'caution' ? 'onlyCaution' : 'onlyMedia';
      st[k] = !st[k];
      save(); renderAll(); return;
    }

    var jump = tg.closest('[data-jump]');
    if (jump) {
      var gKey = jump.dataset.jump;
      var el = document.getElementById('grp-' + gKey);
      if (!el && gKey === APX_ID && st.scope === 'main') {
        st.scope = 'all'; save(); renderAll();
        el = document.getElementById('grp-' + gKey);
      }
      if (el) {
        var topH = ($('.pl-top') ? $('.pl-top').offsetHeight : 160) + 12;
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - topH, behavior: 'smooth' });
      }
      return;
    }

    var act = tg.closest('[data-act]');
    if (act) {
      var a = act.dataset.act;
      if (a === 'copy') {
        var md = buildMarkdownSummary();
        openExportModal('발표 구성 정리본 (복사용)', md);
        try { navigator.clipboard.writeText(md); toast('정리본을 클립보드에 복사했습니다.'); } catch (err) { }
      } else if (a === 'save') {
        var blob = new Blob([JSON.stringify(st, null, 2)], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var dl = document.createElement('a');
        dl.href = url; dl.download = 'yongsan-brain-ai-plan.json'; dl.click();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        toast('작업 파일을 저장했습니다.');
      } else if (a === 'load') {
        fileIn.click();
      } else if (a === 'print') {
        window.print();
      } else if (a === 'reset') {
        if (confirm('이 화면에서 고친 대본, 빼기 표시, 새 장표, 순서 변경을 모두 지우고 초안 4 상태로 되돌릴까요?')) {
          pushUndo('초기화');
          st.items = defaultOrder();
          st.overrides = {};
          save(); renderAll();
          toast('초안 4 상태로 되돌렸습니다.', true);
        }
      }
      return;
    }

    var ins = tg.closest('[data-insert]');
    if (ins) {
      var pos = Number(ins.dataset.insert);
      pushUndo('새 장표 추가');
      st.items.splice(pos, 0, { kind: 'new', uid: 'new_' + (st.nextUid++), title: '', body: '', notes: '', memo: '', estSec: 60 });
      save(); renderAll();
      return;
    }

    var row = tg.closest('.pl-row');
    if (!row) return;
    var rPos = Number(row.dataset.pos), rId = row.dataset.id;

    var zoom = tg.closest('[data-zoom]');
    if (zoom) { openSlideModal(zoom.dataset.zoom); return; }

    var stBtn = tg.closest('[data-st]');
    if (stBtn && rId) {
      pushUndo('상태 변경');
      var o = ov(rId, true);
      o.status = stBtn.dataset.st;
      save(); renderAll();
      return;
    }

    var mv = tg.closest('[data-mv]');
    if (mv) { moveItem(rPos, Number(mv.dataset.mv)); return; }

    var apx = tg.closest('[data-apx]');
    if (apx) { moveApx(rPos, apx.dataset.apx); return; }

    if (tg.closest('[data-del-new]')) {
      pushUndo('새 장표 삭제');
      st.items.splice(rPos, 1);
      save(); renderAll();
      toast('새 장표 카드를 지웠습니다.', true);
      return;
    }

    if (tg.closest('[data-toggle-orig]') && rId) {
      var o2 = ov(rId, true); o2.showOrig = !o2.showOrig;
      save(); renderAll(); return;
    }

    if (tg.closest('[data-revert-notes]') && rId) {
      pushUndo('대본 원문 복원');
      var o3 = ov(rId, true); delete o3.notes; o3.showOrig = false;
      save(); renderAll();
      toast('이 장표의 대본을 초안 4 원문으로 되돌렸습니다.', true);
      return;
    }
  });

  root.addEventListener('change', function (e) {
    var tg = e.target;
    if (tg.matches('[data-cfg]')) {
      st[tg.dataset.cfg] = Number(tg.value);
      save(); renderAll(); return;
    }
    if (tg === fileIn && tg.files && tg.files[0]) {
      var rd = new FileReader();
      rd.onload = function () {
        try {
          var loaded = JSON.parse(rd.result);
          if (!loaded || !Array.isArray(loaded.items)) throw new Error('형식 오류');
          pushUndo('파일 불러오기');
          st = Object.assign(freshState(), loaded);
          reconcileItems();
          save(); renderAll();
          toast('저장된 기획 보드를 불러왔습니다.', true);
        } catch (err) {
          alert('올바른 기획 보드 .json 파일이 아닙니다.');
        }
        fileIn.value = '';
      };
      rd.readAsText(tg.files[0]);
    }
  });

  /* 타이핑 중에는 전체를 다시 그리지 않고 현재 행 시간과 상단 합계만 즉시 갱신 */
  root.addEventListener('input', function (e) {
    var tg = e.target;
    if (tg.classList.contains('pl-search')) {
      st.query = tg.value;
      save(); renderAll();
      var box = $('.pl-search'); box.focus(); box.setSelectionRange(box.value.length, box.value.length);
      return;
    }
    var row = tg.closest('.pl-row');
    if (!row) return;
    var rPos = Number(row.dataset.pos), rId = row.dataset.id;

    if (tg.matches('[data-new-f]')) {
      var item = st.items[rPos]; if (!item) return;
      var fk = tg.dataset.newF;
      item[fk] = fk === 'estSec' ? Math.max(0, Number(tg.value) || 0) : tg.value;
      if (tg.tagName === 'TEXTAREA') autoGrow(tg);
      var nc = row.querySelector('.pl-chars'); if (nc) nc.textContent = charCount(item.notes || '') + '자';
      save();
      var infoN = analyzePlan();
      updateHeaderMetrics(infoN);
      var nr = infoN.rows[rPos];
      if (nr) row.querySelector('.pl-time-pill').innerHTML = fmtSec(nr.t.totalSec) + ' <small>누적 ' + fmtClock(nr.cumAfter) + '</small>';
      return;
    }

    if (!rId) return;
    var s = BY_ID[rId].s, o = ov(rId, true);
    if (tg.matches('[data-notes]')) {
      o.notes = tg.value;
      autoGrow(tg);
      var dirty = o.notes !== (s.notes || '');
      tg.classList.toggle('dirty', dirty);
      var tNow = itemTimes({ kind: 'slide', id: rId });
      row.querySelector('.pl-chars').textContent = tNow.chars + '자 · ~' + fmtSec(tNow.speakSec);
      save();
      var infoS = analyzePlan();
      updateHeaderMetrics(infoS);
      var sr = infoS.rows[rPos];
      if (sr && !sr.t.cut) row.querySelector('.pl-time-pill').innerHTML = fmtSec(sr.t.totalSec) + (sr.inApx ? '' : ' <small>누적 ' + fmtClock(sr.cumAfter) + '</small>');
    } else if (tg.matches('[data-memo]')) {
      o.memo = tg.value;
      autoGrow(tg);
      tg.classList.toggle('filled', !!o.memo.trim());
      save();
    } else if (tg.matches('[data-media-sec]')) {
      o.mediaSec = Math.max(0, Number(tg.value) || 0);
      save();
      var infoM = analyzePlan();
      updateHeaderMetrics(infoM);
      var mr = infoM.rows[rPos];
      if (mr && !mr.t.cut) row.querySelector('.pl-time-pill').innerHTML = fmtSec(mr.t.totalSec) + (mr.inApx ? '' : ' <small>누적 ' + fmtClock(mr.cumAfter) + '</small>');
    }
  });

  /* ── 끌어서 순서 바꾸기 (Drag & Drop) ── */
  var dragFromPos = null;
  listEl.addEventListener('dragstart', function (e) {
    if (e.target && /^(TEXTAREA|INPUT)$/.test(e.target.tagName)) { e.preventDefault(); return; }
    var row = e.target.closest('.pl-row');
    if (!row) return;
    dragFromPos = Number(row.dataset.pos);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(dragFromPos));
  });
  listEl.addEventListener('dragover', function (e) {
    var row = e.target.closest('.pl-row');
    if (!row || dragFromPos == null) return;
    e.preventDefault();
    listEl.querySelectorAll('.drag-over').forEach(function (x) { x.classList.remove('drag-over'); });
    row.classList.add('drag-over');
  });
  listEl.addEventListener('dragleave', function (e) {
    var row = e.target.closest('.pl-row');
    if (row) row.classList.remove('drag-over');
  });
  listEl.addEventListener('drop', function (e) {
    var row = e.target.closest('.pl-row');
    listEl.querySelectorAll('.drag-over').forEach(function (x) { x.classList.remove('drag-over'); });
    if (!row || dragFromPos == null) return;
    e.preventDefault();
    var toPos = Number(row.dataset.pos);
    var from = dragFromPos; dragFromPos = null;
    if (from === toPos) return;
    pushUndo('끌어서 순서 이동');
    var moved = st.items.splice(from, 1)[0];
    var insertAt = from < toPos ? toPos - 1 : toPos;
    st.items.splice(insertAt, 0, moved);
    save(); renderAll();
  });
  listEl.addEventListener('dragend', function () {
    dragFromPos = null;
    listEl.querySelectorAll('.drag-over').forEach(function (x) { x.classList.remove('drag-over'); });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modalEl) { closeModal(); e.preventDefault(); }
    if ((e.key === 'd' || e.key === 'D') && modalEl) {
      modalEl.querySelectorAll('.widget').forEach(function (h) { if (h._w) h._w.action(); });
    }
  });

  renderAll();

  /* 해시(#S19 등)로 들어오면 해당 장표로 스크롤 */
  var hashId = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
  if (hashId) {
    var targetRow = listEl.querySelector('.pl-row[data-id="' + CSS.escape(hashId) + '"]');
    if (!targetRow && st.scope === 'main' && BY_ID[hashId]) {
      st.scope = 'all'; save(); renderAll();
      targetRow = listEl.querySelector('.pl-row[data-id="' + CSS.escape(hashId) + '"]');
    }
    if (targetRow) setTimeout(function () {
      var topH = ($('.pl-top') ? $('.pl-top').offsetHeight : 160) + 12;
      window.scrollTo({ top: targetRow.getBoundingClientRect().top + window.scrollY - topH, behavior: 'auto' });
    }, 60);
  }
})();
