(function(){
  var GROUP = 'https://reactifff.com', WM_TEXT = 'https://reactifff.com', KEY = 'ctq_joined_v1';
  var WM = 'url("data:image/svg+xml;utf8,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='417' height='269'><text x='208' y='134' text-anchor='middle' transform='rotate(-30 208 134)' font-family='Times New Roman,serif' font-size='21' font-style='italic' fill='rgba(0,0,0,0.14)'>" + WM_TEXT + "</text></svg>") + '")';
  var UNIFY_CSS = "html{--rx-q:calc(2 * clamp(11.9px,1.54vw,14px));--rx-o:calc(1.3 * var(--rx-q))}html body #quizCard .qtext,html body #quizCard #qText,html body #quizCard .eq,html body #part2Card .task>p,html body section.task>p,html body section.task li,html body section.task ol.q li,html body div.task p.t,html body .blk p.t,html body .blk ol li,html body .card-front .label,html body #L .s{font-size:var(--rx-q)!important}html body #quizCard:has(.rxn-row) #qHint{font-size:var(--rx-q)!important}html body #quizCard:not(:has(.rxn-row)) .opt{font-size:var(--rx-o)!important;line-height:1.4!important}html body #quizCard:has(.rxn-row) .opt{font-size:clamp(23.4px,2.964vw,26.52px)!important;line-height:1.4!important}html body #quizCard:has(.rxn-row) .rxn-row .rxn-eq{font-size:clamp(24.96px,3.12vw,28.08px)!important;line-height:1.4!important}html body #quizCard:has(.rxn-row) .rxn-row .rxn-num{font-size:24.96px!important;width:37.44px!important;height:37.44px!important;flex:0 0 37.44px!important}html body #quizCard:has(.rxn-row) .opt .letter{font-size:23.4px!important;width:37.44px!important;height:37.44px!important;flex:0 0 37.44px!important}html body #quizCard:has(.rxn-row) .rxn-row .rxn-answer{font-size:23.4px!important;min-width:40.56px!important;height:40.56px!important}html body sub,html body sup{font-size:75%!important;line-height:0!important}html body sub{vertical-align:sub!important}html body sup{vertical-align:super!important}";
  function withUnify(h){ var t = '<style id="rx-unify">' + UNIFY_CSS + '</style>', k = h.indexOf('</head>'); return k < 0 ? t + h : h.slice(0, k) + t + h.slice(k); }
  var IFRAME_CSS = '<style>html,body,body *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important}input,textarea{-webkit-user-select:text!important;user-select:text!important}#ctq-wm{position:fixed;top:0;left:0;right:0;bottom:0;pointer-events:none;z-index:2147483647;background-repeat:repeat;background-image:' + WM + '}' + UNIFY_CSS + '@media print{body{display:none!important}}</style>';
  var VKLINK = '';
  
var RNO_FN = function rnoOverlay(){
  'use strict';
  
  var d = document;
  var $ = function (id) { return d.getElementById(id); };
  var fc = $('finalCard'), mb = $('mistakesBtn'), ml = $('mistakesLink');
  if (!fc || !mb || !ml || window.__rnoInit) return;
  window.__rnoInit = true;

  var root = d.documentElement;
  var st = { first: null, done: 0, pending: false, verdict: '' };   

  
  function gAnswers() { try { return (typeof answers !== 'undefined' && answers) ? answers : null; } catch (e) { return null; } }
  function gReview()  { try { return (typeof reviewMode !== 'undefined') ? !!reviewMode : false; } catch (e) { return false; } }
  function gLetters() { try { return (typeof LETTERS !== 'undefined') ? LETTERS : null; } catch (e) { return null; } }
  function gHint()    { try { return (typeof HINT !== 'undefined') ? HINT : ''; } catch (e) { return ''; } }
  function gData() {
    try {
      if (typeof ITEMS !== 'undefined' && typeof CARDS !== 'undefined') return { k: 'items', a: ITEMS, cards: CARDS };
      if (typeof QUESTIONS !== 'undefined') return { k: 'org', a: QUESTIONS };
      if (typeof REACTIONS !== 'undefined') return { k: 'tr', a: REACTIONS };
      if (typeof Q !== 'undefined') return { k: 'q', a: Q };
      if (typeof CARDS !== 'undefined') return { k: 'cards', a: CARDS };
    } catch (e) {}
    return null;
  }
  function isOk(r) { return r.ok !== undefined ? !!r.ok : !!r.isCorrect; }

  
  var SUB = { '0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉','+':'₊','-':'₋','−':'₋','=':'₌','(':'₍',')':'₎','a':'ₐ','e':'ₑ','o':'ₒ','x':'ₓ','h':'ₕ','k':'ₖ','l':'ₗ','m':'ₘ','n':'ₙ','p':'ₚ','s':'ₛ','t':'ₜ' };
  var SUP = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','-':'⁻','−':'⁻','=':'⁼','(':'⁽',')':'⁾','n':'ⁿ','i':'ⁱ' };
  function conv(s, map) {
    var o = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      if (c === ' ') { o += c; continue; }
      if (map[c]) o += map[c]; else return s;
    }
    return o;
  }
  function plain(h) {
    if (h === null || h === undefined) return '';
    var t;
    try { t = new DOMParser().parseFromString('<body>' + String(h) + '</body>', 'text/html').body; }
    catch (e) { return String(h).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(); }
    var l, i;
    l = t.querySelectorAll('sub'); for (i = 0; i < l.length; i++) l[i].textContent = conv(l[i].textContent, SUB);
    l = t.querySelectorAll('sup'); for (i = 0; i < l.length; i++) l[i].textContent = conv(l[i].textContent, SUP);
    l = t.querySelectorAll('.arrow-wrap');
    for (i = 0; i < l.length; i++) {
      var lab = l[i].querySelector('.arrow-label'), sy = l[i].querySelector('.arrow-symbol');
      var lt = lab ? lab.textContent.replace(/\s+/g, ' ').trim() : '';
      l[i].textContent = ' ' + (lt ? '–(' + lt + ')' : '–') + (sy ? sy.textContent.trim() : '→') + ' ';
    }
    l = t.querySelectorAll('br'); for (i = 0; i < l.length; i++) l[i].parentNode.replaceChild(d.createTextNode(' '), l[i]);
    l = t.querySelectorAll('img'); for (i = 0; i < l.length; i++) l[i].parentNode.replaceChild(d.createTextNode(' ' + (l[i].getAttribute('alt') || '[figure]') + ' '), l[i]);
    return t.textContent.replace(/\s+/g, ' ').trim();
  }

  
  function optText(c, i) { return (c && c.opts && c.opts[i] !== undefined && c.opts[i] !== null) ? plain(c.opts[i]) : '?'; }
  function numList(arr) { return arr.slice().sort(function (a, b) { return a - b; }); }
  function pickList(c, arr, base, ordered) {
    var a = ordered ? arr.slice() : numList(arr);
    if (!a.length) return ['—'];
    return [a.map(function (n) { return (n + 1 - base) + ') ' + optText(c, n - base); }).join(ordered ? ' → ' : '; ')];
  }
  
  function describe(D, i, rec) {
    var c = D.a[i], out = { q: '', chosen: [] };
    if (D.k === 'q') {                               
      out.q = plain(c.q) + (c.eq ? ' ' + plain(c.eq) : '');
      out.chosen = pickList(c, rec.sel || [], 1, !!c.ord);
    } else if (D.k === 'org') {                      
      out.q = plain(c.q);
      out.chosen = pickList(c, rec.selected || [], 0, false);
    } else if (D.k === 'tr') {                       
      out.q = plain(c.front);
      out.chosen = [plain(rec.chosen !== undefined ? rec.chosen : (isOk(rec) ? c.correct : c.wrong))];
    } else if (D.k === 'items') {                    
      var card = D.cards[c.card] || {}, L = gLetters() || [];
      out.q = plain(c.front);
      var x0 = rec.choice;
      out.chosen = [(x0 === null || x0 === undefined) ? '—' : ((L[x0] || (x0 + 1)) + ') ' + optText(card, x0))];
    } else {                                         
      var items = c.items || c.rows;
      var t = c.q || c.text || c.scheme || c.hint || gHint();
      out.q = plain(t);
      if (items) {                                   
        var LT = gLetters() || ['A', 'B', 'C', 'D', 'E', 'F'];
        var sel = rec.sel || [];
        out.chosen = items.map(function (it, k) {
          var lab = (c.letters && c.letters[k]) ? c.letters[k] : (LT[k] || (k + 1));
          var x = sel[k];
          return lab + ' → ' + ((x === null || x === undefined) ? '—' : (x + 1) + ') ' + optText(c, x));
        });
      } else {
        out.chosen = pickList(c, rec.sel || [], 0, !!c.ord);
      }
    }
    return out;
  }

  
  function el(p, tag, cls, html) {
    var e = d.createElement(tag); e.className = cls || ''; if (html !== undefined && html !== null) e.innerHTML = html; p.appendChild(e); return e;
  }
  function gVar(n) {
    try {
      if (n === 'set') return typeof HINT_SET !== 'undefined' ? HINT_SET : '';
      if (n === 'ord') return typeof HINT_ORD !== 'undefined' ? HINT_ORD : '';
      return typeof HINT_ROWS !== 'undefined' ? HINT_ROWS : '';
    } catch (e) { return ''; }
  }
  function markOpt(list, label, html, wrong) {
    var o = el(list, 'div', 'rno-opt');
    el(o, 'b', '', label + ') '); el(o, 'span', '', html);
    if (wrong) el(o, 'b', 'rno-mark', ' ✗');
  }
  
  function full(D, qi, recs) {
    var box = d.createElement('div'); box.className = 'rno-item';
    var rec = recs[qi], c = D.a[qi], L = gLetters() || ['A', 'B', 'C', 'D', 'E', 'F'];
    el(box, 'div', 'rno-num', (D.k === 'items' ? 'Problem No.' + (c.card + 1) : 'Question No.' + (qi + 1)));
    function text(h, cls) { if (h && typeof h === 'string') el(box, 'div', cls || 'rno-q', h); }
    if (D.k === 'tr') {
      text(c.front);
      var list = el(box, 'div', 'rno-opts');
      (rec.opts || [c.correct, c.wrong]).forEach(function (o, k) {
        markOpt(list, L[k] || (k + 1), o, o === rec.chosen);
      });
      return box;
    }
    if (D.k === 'items') {
      var card = D.cards[c.card] || {};
      text(card.hint); if (card.col) text(card.col, 'rno-cap');
      var opts = el(box, 'div', 'rno-opts');
      (card.opts || []).forEach(function (o, k) { markOpt(opts, L[k] || (k + 1), o, false); });
      D.a.forEach(function (it, i) {
        if (it.card !== c.card) return;
        var r = recs[i], bad = r && !isOk(r), row = el(box, 'div', 'rno-row', it.front);
        if (bad) { var x = r.choice; el(row, 'b', 'rno-mark', ' ' + ((x === null || x === undefined) ? '—' : (L[x] || (x + 1))) + ' ✗'); }
      });
      return box;
    }
    var items = c.items || c.rows, one = D.k === 'q' ? 1 : 0;
    if (D.k === 'org') el(box, 'div', 'rno-q').textContent = c.q;
    else {
      if (typeof c.hint === 'string') text(c.hint);
      else if (c.hint && !items) text(gVar(c.ord ? 'ord' : 'set'));
      else if (c.t === 'rows') text(gVar('rows'));
      else if (items && !c.q && !c.text) text(gHint());
      if (D.k === 'q') text(gVar(c.ord ? 'ord' : 'set'));
      text(c.q); text(c.text); text(c.scheme); text(c.eq);
    }
    var sel = (D.k === 'org' ? rec.selected : rec.sel) || [];
    var labels = D.k === 'org' ? L : null;
    function oLab(k) { return c.optL ? c.optL[k] : (labels ? (labels[k] || (k + 1)) : (k + 1)); }
    if (items) {
      var lt = c.l1 || c.L, rt = c.l2 || c.R;
      if (lt) text(lt, 'rno-cap');
      items.forEach(function (it, k) {
        var x = sel[k], bad = x !== c.ans[k];
        var row = el(box, 'div', 'rno-row');
        el(row, 'b', '', (c.rowL ? c.rowL[k] : (c.letters ? c.letters[k] : (L[k] || (k + 1)))) + ') '); el(row, 'span', '', it);
        if (bad) el(row, 'b', 'rno-mark', ' ' + ((x === null || x === undefined) ? '—' : oLab(x)) + ' ✗');
      });
      if (rt) text(rt, 'rno-cap');
    }
    var ol = el(box, 'div', 'rno-opts');
    var right = [].concat(c.ans !== undefined ? c.ans : c.correct);
    (c.opts || []).forEach(function (o, k) {
      var pos = sel.indexOf(k + one), bad = false;
      if (!items && pos > -1) {
        bad = c.ord ? right[pos] !== k + one : right.indexOf(k + one) < 0;
      }
      markOpt(ol, oLab(k), o, bad);
    });
    return box;
  }

  
  function domStats() {
    var a = $('finalResultScore'), b = $('finalResultTotal');
    if (!a || !b) return null;
    var s = parseInt(a.textContent, 10), t = parseInt(b.textContent, 10);
    return (isFinite(s) && isFinite(t) && t > 0) ? { score: s, total: t } : null;
  }
  function snap() {
    var a = gAnswers(), D = gData();
    if (!a || !D) return null;
    var total = D.a.length, recs = [], sc = 0, i;
    for (i = 0; i < total; i++) {
      var r = a[i] ? JSON.parse(JSON.stringify(a[i])) : null;
      recs.push(r);
      if (r && isOk(r)) sc++;
    }
    var ds = domStats();
    return { recs: recs, score: ds ? ds.score : sc, total: ds ? ds.total : total };
  }
  function nowStats() {
    var a = gAnswers(), D = gData(), sc = 0, wrong = 0;
    if (!a || !D) return { score: 0, total: 0, wrong: 0 };
    for (var i = 0; i < D.a.length; i++) { if (a[i]) { if (isOk(a[i])) sc++; else wrong++; } }
    var ds = domStats();
    return { score: ds ? ds.score : sc, total: ds ? ds.total : D.a.length, wrong: wrong };
  }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }

  
  var css = d.createElement('style');
  css.id = 'rno-css';
  css.textContent =
    'html.rno-off #mistakesLink{display:none!important}' +
    '#mistakesCount{display:none!important}' +
    '.rno-copy-wrap{margin:0 0 22px}' +
    '.rno-report{box-sizing:border-box;width:100%;text-align:left;margin:20px 0 22px;padding:18px 4px 4px;border-top:1px solid rgba(0,0,0,.25);font-family:\'Times New Roman\',Times,serif;color:#000;line-height:1.4}' +
    '.rno-sec{margin:0 0 20px}' +
    '.rno-sec-h{font-size:22px;font-weight:700;margin:0 0 10px}' +
    '.rno-item{margin:0 0 14px;font-size:19px}' +
    '.rno-q{margin:0 0 4px}' +
    '.rno-a{margin:0 0 0 18px;font-style:italic}' +
    '.rno-num{font-weight:700;margin:0 0 14px}' +
    '.rno-cap{font-weight:700;margin:6px 0 2px}' +
    '.rno-opts{margin:6px 0 0}' +
    '.rno-opt,.rno-row{margin:0 0 3px;padding:2px 8px;border:2px solid transparent;border-radius:6px}' +
    '#rnoVerdict{font-size:24px;font-weight:700;text-align:center;margin:8px 0 14px}' +
    '.rno-mark{color:#b00020;font-weight:700}' +
    '.rno-item img{max-width:100%;height:auto}' +
    '.rno-item{overflow-wrap:anywhere}' +
    '.rno-none{font-size:19px;font-style:italic;margin:0}' +
    '.rno-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#000;color:#fff;border-radius:10px;padding:12px 20px;font-family:\'Times New Roman\',Times,serif;font-size:16px;z-index:2147482500;max-width:calc(100% - 32px);text-align:center;box-shadow:0 6px 24px rgba(0,0,0,.3)}';
  (d.head || root).appendChild(css);

  
  
  mb.innerHTML = 'Review Mistakes<span id="mistakesCount" style="display:none">0</span>';

  var report = d.createElement('div');
  report.id = 'rnoReport'; report.className = 'rno-report';
  ml.parentNode.insertBefore(report, ml);

  var copyWrap = d.createElement('p');
  copyWrap.className = 'rno-copy-wrap'; copyWrap.id = 'rnoCopyWrap';
  copyWrap.innerHTML = '<button class="btn primary" id="rnoCopy" type="button">Copy Result</button>';
  ml.parentNode.insertBefore(copyWrap, ml);

  function addDiv(parent, cls, text) {
    var e = d.createElement('div'); e.className = cls; e.textContent = text; parent.appendChild(e); return e;
  }
  
  function section(title, sc, tot, wrong, recs, emptyText) {
    var D = gData(), box = d.createElement('div');
    box.className = 'rno-sec';
    addDiv(box, 'rno-sec-h', title + ': ' + sc + ' of ' + tot + ' (' + pct(sc, tot) + '%)');
    if (!wrong.length) { addDiv(box, 'rno-none', emptyText); return box; }
    var seen = {};
    wrong.forEach(function (qi) {
      if (st.done > 0) {   
        if (D.k === 'items') { if (seen[D.a[qi].card]) return; seen[D.a[qi].card] = 1; }
        box.appendChild(full(D, qi, recs)); return;
      }
      var o = describe(D, qi, recs[qi]);
      var it = d.createElement('div'); it.className = 'rno-item';
      addDiv(it, 'rno-q', 'Question No.' + (qi + 1) + '. ' + o.q);
      o.chosen.forEach(function (s, k) { addDiv(it, 'rno-a', (k === 0 ? 'Student answer: ' : '') + s); });
      box.appendChild(it);
    });
    return box;
  }
  function renderReport() {
    var D = gData(), f = st.first, i;
    report.innerHTML = '';
    if (!D || !f) { report.style.display = 'none'; return; }
    report.style.display = 'block';
    var w1 = [];
    for (i = 0; i < D.a.length; i++) if (f.recs[i] && !isOk(f.recs[i])) w1.push(i);
    report.appendChild(section('Score before mistake review', f.score, f.total, w1, f.recs, 'There were no incorrect answers.'));
    if (st.done > 0) {
      var a = gAnswers() || [], cur = nowStats(), w2 = [];
      for (i = 0; i < D.a.length; i++) if (a[i] && !isOk(a[i])) w2.push(i);
      report.appendChild(section('Score after mistake review', cur.score, cur.total, w2, a, 'All mistakes have been corrected.'));
    }
  }

  
  var vd = d.createElement('p'); vd.id = 'rnoVerdict'; vd.hidden = true;
  var sub = $('finalSub');
  if (sub) sub.parentNode.insertBefore(vd, sub.nextSibling); else ml.parentNode.insertBefore(vd, report);
  function grade() {
    var s = nowStats();
    if (!s.total) return '';
    if (s.score >= s.total) return 'Perfect';
    if (s.score * 100 >= 90 * s.total) return 'Excellent result';
    if (s.score * 100 >= 80 * s.total) return 'Passed';
    return 'Not passed — please review the study notes thoroughly';
  }
  function refresh() {
    vd.textContent = st.verdict; vd.hidden = !st.verdict;
    var s = nowStats();
    root.classList.toggle('rno-off', s.wrong === 0 || st.done > 0);   
    renderReport();
  }
  function finalVisible() { return getComputedStyle(fc).display !== 'none'; }
  function onFinal() {
    if (!finalVisible()) return;
    if (!st.first && !gReview()) st.first = snap();   
    if (st.pending && !gReview()) { st.done++; st.pending = false; st.verdict = grade(); }   
    refresh();
  }
  new MutationObserver(onFinal).observe(fc, { attributes: true, attributeFilter: ['style'], subtree: true });

  
  fc.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('#mistakesBtn, #rnoCopy, #restartBtn') : null;
    if (!t) return;
    if (t.id === 'restartBtn') { st.verdict = ''; vd.hidden = true; return; }
    if (t.id === 'rnoCopy') { e.preventDefault(); e.stopImmediatePropagation(); copyResult(); return; }
    
    if (!st.first && !gReview()) st.first = snap();
    var s = nowStats();
    if (s.wrong === 0 || st.done > 0) { e.preventDefault(); e.stopImmediatePropagation(); refresh(); return; }
    st.pending = true;
  }, true);

  
  function inlineStyles(o, c) {
    var cs = getComputedStyle(o), t = '', i;
    for (i = 0; i < cs.length; i++) t += cs[i] + ':' + cs.getPropertyValue(cs[i]) + ';';
    c.setAttribute('style', t);
  }
  function pseudo(o, c, which) {
    var ps = getComputedStyle(o, which), ct = ps.content;
    if (!ct || ct === 'none' || ct === 'normal') return;
    var sp = d.createElement('span'), t = '', i;
    for (i = 0; i < ps.length; i++) t += ps[i] + ':' + ps.getPropertyValue(ps[i]) + ';';
    sp.setAttribute('style', t);
    sp.textContent = (ct.charAt(0) === '"') ? ct.slice(1, -1) : '';
    if (which === '::before') c.insertBefore(sp, c.firstChild); else c.appendChild(sp);
  }
  function makePng() {
    return new Promise(function (resolve, reject) {
      try {
        var hid = ['rnoCopyWrap', 'restartBtn', 'mistakesLink'].map(function (id) { return $(id); }).filter(Boolean);
        var prev = hid.map(function (n) { var v = n.getAttribute('style'); n.style.setProperty('display', 'none', 'important'); return v; });
        var W = fc.offsetWidth, H = fc.offsetHeight;
        var os = [fc].concat([].slice.call(fc.querySelectorAll('*')));
        var clone = fc.cloneNode(true);
        var cs = [clone].concat([].slice.call(clone.querySelectorAll('*')));
        for (var i = 0; i < os.length; i++) { inlineStyles(os[i], cs[i]); }
        for (i = 0; i < os.length; i++) { pseudo(os[i], cs[i], '::before'); pseudo(os[i], cs[i], '::after'); }
        for (i = 0; i < os.length; i++) {   
          if (os[i].tagName !== 'IMG' || !os[i].naturalWidth) continue;
          try { var ic = d.createElement('canvas'); ic.width = os[i].naturalWidth; ic.height = os[i].naturalHeight; ic.getContext('2d').drawImage(os[i], 0, 0); cs[i].setAttribute('src', ic.toDataURL()); } catch (e) {}
        }
        hid.forEach(function (n, k) { if (prev[k] === null) n.removeAttribute('style'); else n.setAttribute('style', prev[k]); });   
        [].forEach.call(clone.querySelectorAll('.attempt-row, .attempt-row *'), function (n) { n.style.whiteSpace = 'nowrap'; });
        clone.style.margin = '0'; clone.style.width = W + 'px'; clone.style.height = H + 'px'; clone.style.boxSizing = 'border-box'; clone.style.display = 'block';
        var wrap = d.createElement('div');
        wrap.setAttribute('style', 'background:#fff;width:' + W + 'px');
        wrap.appendChild(clone);
        var xml = new XMLSerializer().serializeToString(wrap);
        var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '"><foreignObject x="0" y="0" width="100%" height="100%">' +
          '<div xmlns="http://www.w3.org/1999/xhtml" style="background:#fff;width:' + W + 'px">' + xml + '</div></foreignObject></svg>';
        var img = new Image();
        img.onload = function () {
          try {
            var k = Math.min(2, 16000 / H, Math.sqrt(16000000 / (W * H))), cv = d.createElement('canvas');
            cv.width = Math.max(1, Math.round(W * k)); cv.height = Math.max(1, Math.round(H * k));
            var cx = cv.getContext('2d');
            cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height);
            cx.scale(k, k); cx.drawImage(img, 0, 0, W, H);
            cv.toBlob(function (b) { if (b) resolve(b); else reject(new Error('blob')); }, 'image/png');
          } catch (e) { reject(e); }
        };
        img.onerror = function () { reject(new Error('img')); };
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      } catch (e) { reject(e); }
    });
  }
  function toast(msg) {
    var old = d.querySelector('.rno-toast'); if (old) old.parentNode.removeChild(old);
    var t = d.createElement('div'); t.className = 'rno-toast'; t.textContent = msg;
    d.body.appendChild(t);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 5000);
  }
  function saveBlob(b) {
    var u = URL.createObjectURL(b), a = d.createElement('a');
    a.href = u; a.download = 'result.png'; d.body.appendChild(a); a.click(); d.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(u); }, 2000);
  }
  var copying = false;
  function copyResult() {
    if (copying) return;
    copying = true;
    var btn = $('rnoCopy'), label = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = 'Copying...…'; }
    var finish = function () { copying = false; if (btn) { btn.disabled = false; btn.textContent = label; } };
    var p = makePng();
    var viaClip;
    try {
      viaClip = (navigator.clipboard && navigator.clipboard.write && window.ClipboardItem)
        ? navigator.clipboard.write([new ClipboardItem({ 'image/png': p })])
        : Promise.reject(new Error('no clipboard'));
    } catch (e) { viaClip = Promise.reject(e); }
    viaClip.then(function () {
      toast('Result copied as image'); finish();
    }, function () {
      p.then(function (b) {
        saveBlob(b);
        toast('Could not copy — result image saved to Downloads'); finish();
      }, function () {
        toast('Could not generate result image'); finish();
      });
    });
  }

  onFinal();

};
  var RNO_TAG = '<script>(' + RNO_FN.toString() + ')();<\/script>';
  function rnoTag(h){ return (h.indexOf('id="finalCard"') > -1 && h.indexOf('id="mistakesBtn"') > -1) ? RNO_TAG : ''; }
  function withRno(h){ var t = rnoTag(h); if(!t) return h; var k = h.lastIndexOf('</body>'); return k < 0 ? h + t : h.slice(0, k) + t + h.slice(k); }
  async function unpack(src){
    var res = await fetch(src);
    if(!res.ok) throw new Error('HTTP ' + res.status);
    var b64 = (await res.text()).trim();
    var bin = atob(b64), u = new Uint8Array(bin.length);
    for(var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    var s = new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'));
    return await new Response(s).text();
  }
  var f=document.getElementById('trFrame');
  function msg(t){f.srcdoc='<p style="font:18px Times New Roman,serif;padding:24px">'+t+'</p>';}
  function fit(){try{var d=f.contentDocument.documentElement,W=f.clientWidth;d.style.zoom='';var sw=d.scrollWidth;if(sw>W+1)d.style.zoom=Math.max(0.4,W/sw*0.995);}catch(e){}}
  f.addEventListener('load',function(){fit();setTimeout(fit,300);});
  addEventListener('resize',fit);
  if(typeof DecompressionStream==='undefined'){msg('Please update your browser to load problems.');return;}
  unpack(f.dataset.src).then(function(h){
    h=withUnify(withRno(h));
    f.srcdoc=/<head[^>]*>/i.test(h)?h.replace(/<head[^>]*>/i,function(m){return m+'<base href="/">';}):'<base href="/">'+h;
  },function(){msg('Failed to load problems. Check your internet connection and refresh the page.');});
})();