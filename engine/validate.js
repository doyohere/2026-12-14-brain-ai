/* 내용 검사기. 브라우저(열 때마다)와 tools/check.mjs(터미널)가 같은 코드를 쓴다.
   errors가 하나라도 있으면 슬라이드 대신 "콘텐츠 오류" 화면이 뜬다. warnings는 콘솔에만 나온다. */
(function (root) {
  var LAYOUTS = {
    cover:    { need: ['title'] },
    section:  { need: ['title'] },
    split:    { need: ['title'] },
    sequence: { need: ['title', 'steps'] },
    compare:  { need: ['title', 'columns', 'rows'] },
    image:    { need: ['images'] },
    question: { need: ['title'] },
    timeline: { need: ['title', 'items'] },
    refs:     { need: ['title'] }
  };
  var WIDGETS = ['alpha', 'bold', 'p300'];
  var TONES = ['paper', 'dark'];

  function validate(deck, ui, refs) {
    var errors = [], warnings = [];
    function err(where, problem, fix) { errors.push({ where: where, problem: problem, fix: fix }); }
    function warn(where, problem) { warnings.push({ where: where, problem: problem }); }

    if (!deck || !Array.isArray(deck.slides) || !deck.slides.length) {
      err('content/slides.js', 'DECK.slides 배열이 없거나 비어 있습니다.', 'window.DECK = { meta, sections, slides: [...] } 형태인지, 쉼표·괄호가 빠지지 않았는지 확인하세요.');
      return { errors: errors, warnings: warnings };
    }
    var sections = deck.sections || [];
    var ids = {}, coverOf = {}, usedSection = {};

    function checkImage(img, where) {
      if (!img || typeof img.src !== 'string' || !img.src) { err(where, '이미지에 src가 없습니다.', 'src: "assets/img/파일이름" 을 적으세요.'); return; }
      if (!(img.w > 0 && img.h > 0)) err(where + ' ' + img.src, '이미지 크기(w, h)가 없습니다.', '원본 픽셀 크기를 w, h에 숫자로 적으세요. 엔진이 이 값으로 배치하고, 작은 이미지를 억지로 키우지 않습니다.');
      if (!img.credit || !String(img.credit).trim()) err(where + ' ' + img.src, '출처 표기(credit)가 비어 있습니다.', '모든 이미지는 슬라이드 안에 출처를 적어야 합니다. credit: "만든 이 · 출처" 를 채우세요.');
      if (img.embed != null && !/^https:\/\//.test(img.embed || '')) err(where + ' ' + img.src, 'embed 값이 https 주소가 아닙니다.', 'Vimeo·YouTube의 player 주소(https://…)를 적으세요. 인터넷이 없으면 나오지 않으니 가능하면 video 파일을 쓰세요.');
      ['video', 'audio'].forEach(function (k) { if (img[k] != null && (typeof img[k] !== 'string' || !img[k] || /^(https?:)?\/\//.test(img[k]))) err(where + ' ' + img.src, k + ' 값이 비었거나 인터넷 주소입니다.', '교실에서 오프라인으로 틀 수 있게 assets/' + k + '/ 에 파일을 넣고 상대 경로로 적으세요. 인터넷 영상은 links 에 적습니다.'); });
      if (/^(https?:)?\/\//.test(img.src)) err(where + ' ' + img.src, '이미지가 인터넷 주소입니다.', '교실에서 오프라인으로 열 수 있게 assets/img/ 에 내려받아 상대 경로로 적으세요.');
    }

    deck.slides.forEach(function (s, i) {
      var where = 'slides[' + i + ']' + (s && s.id ? ' (' + s.id + ')' : '');
      if (!s || typeof s !== 'object') { err(where, '장표가 객체가 아닙니다.', '{ id: "...", layout: "...", ... } 형태로 쓰세요.'); return; }
      if (!s.id) err(where, 'id가 없습니다.', '주소 해시(#id)와 발표자 화면이 이 값을 씁니다. 예: id: "S19"');
      else if (ids[s.id] != null) err(where, 'id "' + s.id + '"가 slides[' + ids[s.id] + ']와 겹칩니다.', '둘 중 하나의 id를 바꾸세요.');
      else ids[s.id] = i;
      if (/^\d+$/.test(String(s.id))) err(where, 'id가 숫자만으로 되어 있습니다.', '숫자 해시(#12)는 "12번째 장표"로 쓰이므로 id에는 글자를 섞으세요. 예: "S12"');

      var L = LAYOUTS[s.layout];
      if (!L) { err(where, '모르는 layout "' + s.layout + '" 입니다.', '쓸 수 있는 값: ' + Object.keys(LAYOUTS).join(', ')); return; }
      L.need.forEach(function (k) {
        var v = s[k];
        if (v == null || v === '' || (Array.isArray(v) && !v.length)) err(where, 'layout "' + s.layout + '"에 꼭 필요한 "' + k + '"가 없습니다.', k + ' 값을 채우세요.');
      });
      if (s.tone && TONES.indexOf(s.tone) < 0) err(where, '모르는 tone "' + s.tone + '" 입니다.', '쓸 수 있는 값: ' + TONES.join(', '));

      /* 첫 섹션 표지보다 앞에 오는 도입 장표는 section 없이 둘 수 있다(v3.1의 N01). */
      var intro = s.section == null && !Object.keys(coverOf).length;
      if (s.layout !== 'cover' && s.layout !== 'refs' && !intro) {
        if (!(s.section >= 0 && s.section < sections.length)) err(where, 'section 번호(' + s.section + ')가 DECK.sections 범위 밖입니다.', '0부터 ' + (sections.length - 1) + ' 사이 번호를 쓰세요.');
        else { usedSection[s.section] = true; if (s.layout === 'section') { if (coverOf[s.section] != null) err(where, '섹션 ' + s.section + '의 표지가 두 장입니다.', '섹션마다 layout: "section" 장표는 하나만 두세요.'); coverOf[s.section] = i; } else if (coverOf[s.section] == null) err(where, '섹션 표지보다 먼저 나옵니다.', '이 장표 앞에 section: ' + s.section + ' 인 layout: "section" 장표를 두세요.'); }
      }

      (s.images || []).forEach(function (img, j) { checkImage(img, where + ' images[' + j + ']'); });
      (s.steps || []).forEach(function (st, j) {
        if (!st.label) err(where + ' steps[' + j + ']', '단계 이름(label)이 없습니다.', 'label을 채우세요.');
        if (st.image) checkImage(st.image, where + ' steps[' + j + '].image');
      });
      if (s.hero) [].concat(s.hero).forEach(function (h, j) { checkImage(h, where + ' hero[' + j + ']'); });
      if (s.layout === 'compare') {
        (s.columns || []).forEach(function (c, j) { if (c.image) checkImage(c.image, where + ' columns[' + j + '].image'); });
        (s.rows || []).forEach(function (r, j) {
          if (!Array.isArray(r.cells) || r.cells.length !== (s.columns || []).length) err(where + ' rows[' + j + ']', '칸 수(' + (r.cells ? r.cells.length : 0) + ')가 열 수(' + (s.columns || []).length + ')와 다릅니다.', 'cells 배열의 길이를 columns와 맞추세요.');
        });
      }
      if (s.layout === 'timeline') (s.items || []).forEach(function (it, j) {
        if (!it.year || !it.name) err(where + ' items[' + j + ']', '연대기 항목에 year 또는 name이 없습니다.', '둘 다 채우세요.');
        if (it.ref && !deck.slides.some(function (x) { return x.id === it.ref; })) err(where + ' items[' + j + ']', 'ref "' + it.ref + '"에 해당하는 장표가 없습니다(끊긴 참조).', '있는 장표 id로 바꾸거나 ref를 지우세요.');
      });
      if (s.widget && WIDGETS.indexOf(s.widget) < 0) err(where, '모르는 widget "' + s.widget + '" 입니다.', '쓸 수 있는 값: ' + WIDGETS.join(', '));
      (s.links || []).forEach(function (l, j) {
        if (!l.label || !/^(https?:\/\/|assets\/)/.test(l.url || '')) err(where + ' links[' + j + ']', '링크에 label이 없거나 url이 http(s) 또는 assets/로 시작하지 않습니다.', '{ label: "…", url: "https://…", kind: "video" } 형태로 쓰세요.');
      });

      if (s.points && s.points.length > 4) warn(where, '글머리가 ' + s.points.length + '줄입니다. 화면용은 2~4줄이 좋습니다.');
      (s.points || []).forEach(function (p) { if (String(p).replace(/\*\*/g, '').length > 78) warn(where, '글머리 한 줄이 깁니다(' + String(p).length + '자): ' + String(p).slice(0, 30) + '…'); });
      if (['split', 'sequence', 'compare', 'image', 'question', 'timeline'].indexOf(s.layout) >= 0 && !s.notes && !s.mediaOnly && !(deck.meta && deck.meta.noNotes)) warn(where, '발표자 노트(notes)가 없습니다.');
    });

    sections.forEach(function (sec, i) {
      if (!usedSection[i]) err('sections[' + i + '] (' + sec.title + ')', '이 섹션에 속한 장표가 하나도 없습니다(죽은 항목).', '섹션을 지우거나 장표의 section 번호를 확인하세요.');
      else if (coverOf[i] == null) err('sections[' + i + '] (' + sec.title + ')', '섹션 표지가 없습니다.', 'layout: "section", section: ' + i + ' 인 장표를 넣으세요.');
    });

    if (ui) {
      ['hint', 'help_rows', 'error_title', 'pv_notes'].forEach(function (k) { if (ui[k] == null) err('content/ui.js', '화면 문구 "' + k + '"가 없습니다.', 'BCI.UI에 이 키를 다시 넣으세요.'); });
    }
    if (deck.slides.some(function (s) { return s.layout === 'refs'; }) && !(refs && refs.length)) err('content/refs.js', '레퍼런스 장표가 있는데 DECK_REFS가 비어 있습니다.', 'window.DECK_REFS = [{slide, text}, …] 를 채우세요.');
    return { errors: errors, warnings: warnings };
  }

  var api = { validate: validate, LAYOUTS: LAYOUTS, WIDGETS: WIDGETS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.BCI = root.BCI || {}; root.BCI.validator = api; }
})(typeof window !== 'undefined' ? window : globalThis);
