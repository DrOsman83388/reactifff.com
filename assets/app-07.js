
(function(){
  var DATA = RX_DATA.DATA, TR = RX_DATA.TR, ORG = RX_DATA.ORG, CTRL = RX_DATA.CTRL, NINO = RX_DATA.NINO, NORG1 = RX_DATA.NORG1, NORG2 = RX_DATA.NORG2, NORG3 = RX_DATA.NORG3, NORG4 = RX_DATA.NORG4;
  var GROUP = 'https://reactifff.com', WM_TEXT = 'https://reactifff.com', KEY = 'ctq_joined_v1';
  var $ = function(id){ return document.getElementById(id); };
  var side=$('ctqSide'), bd=$('ctqBd'), list=$('ctqList'), view=$('ctqView'), frame=$('ctqFrame'),
      gate=$('ctqGate'), go=$('ctqGo'), vtitle=$('ctqVtitle'), vprev=$('ctqVprev'), vnext=$('ctqVnext');
  var flat = [], cur = -1, pending = -1, pendingAct = null, what = 'problems', goReady = false, GID = 180668237, vkInit = false, token = 0, viewOpen = false, trStart = 0, orgStart = 0, finStart = 0, ctrlStart = 0;

  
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
    '.rno-copy-wrap{margin:0 0 22px}.rno-don{max-width:520px;margin:20px auto 8px;padding:16px 18px;border-radius:14px;background:#f4fcfb;border:1.5px solid #8cc3ca;text-align:center;color:#0a2a33}.rno-don h4{margin:0 0 6px;font-size:19px;font-weight:700;color:#0f2b33}.rno-don p{margin:0 0 14px;font-size:15.5px;line-height:1.45;color:#1e3a44}.rno-don a{display:inline-block;padding:10px 22px;border-radius:10px;background:#ffdd2d;border:1px solid #e6c200;color:#0f172a!important;font-weight:700;font-size:15.5px;text-decoration:none!important}.rno-don a:hover{background:#fcc521}' +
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
  ml.parentNode.insertBefore(copyWrap, ml);var donWrap=d.createElement('div');donWrap.id='rnoDonateWrap';donWrap.className='rno-don';donWrap.innerHTML='<h4>💛 Was this helpful?</h4><p>If you enjoy what we do and our materials help you prepare for your chemistry exams, we would truly appreciate any support to help develop the project. Thank you for being with us!</p><a href="https://t.me/tribute/app?startapp=dXYe" target="_blank" rel="noopener noreferrer">Thank the authors</a>';ml.parentNode.insertBefore(donWrap,ml);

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
        var hid = ['rnoCopyWrap', 'rnoDonateWrap', 'restartBtn', 'mistakesLink'].map(function (id) { return $(id); }).filter(Boolean);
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
  function inject(h){
    h = h.replace(/<div class=['"]sub['"]>\s*<a href=['"]https:\/\/vk\.ru\/reactiff['"]>[^<]*<\/a>\s*<\/div>/g, '');
    h = h.replace(/<footer class="foot">[\s\S]*?<\/footer>/g, '');
    h = h.replace(/\s*<div class=["']link-corner["']>[\s\S]*?<\/div>/g, '');
    h = h.replace(/<a[^>]*oge_ege_ximia[^>]*>[\s\S]*?<\/a>/g, '');
    var bi = h.search(/<body[^>]*>/i);
    if(bi > -1){
      var rest = h.slice(bi), m = /<(?:div class=["']wrap["']|main)(?=[\s>])[^>]*>/i.exec(rest);
      if(!m) m = /<body[^>]*>/i.exec(rest);
      var at = bi + m.index + m[0].length;
      h = h.slice(0, at) + VKLINK + h.slice(at);
    }
    h = h.replace('</head>', IFRAME_CSS + '</head>');
    var k = h.lastIndexOf('</body>'), w = rnoTag(h) + '<div id="ctq-wm"></div>';
    return k < 0 ? h + w : h.slice(0, k) + w + h.slice(k);
  }

  
  function isField(e){ var n = e.target && e.target.nodeName; return n === 'INPUT' || n === 'TEXTAREA'; }
  function guard(doc, active){
    ['copy','cut'].forEach(function(ev){ doc.addEventListener(ev, function(e){
      if(!active() || isField(e)) return; e.preventDefault();
      try{ var st = ''; try{ st = String(doc.getSelection ? doc.getSelection() : ''); }catch(q){} e.clipboardData.setData('text/plain', (st ? st + '\n\n' : '') + 'Source: Dr Osman (https://reactifff.com/drosmann) \u00a9 2026'); }catch(x){}
    }, true); });
    ['contextmenu','dragstart','selectstart'].forEach(function(ev){ doc.addEventListener(ev, function(e){
      if(active() && !isField(e)) e.preventDefault();
    }, true); });
    doc.addEventListener('keydown', function(e){
      if(!active()) return;
      var k = (e.key || '').toLowerCase(), c = e.ctrlKey || e.metaKey;
      if(c && k === 'p' && viewOpen && cur >= 0 && flat[cur] && flat[cur].pr){ e.preventDefault(); e.stopPropagation(); printWork(cur); return; }
      var bad = e.key === 'F12' || e.key === 'PrintScreen' ||
        (c && ['u','s','p'].indexOf(k) > -1) ||
        (c && e.shiftKey && ['i','j','c'].indexOf(k) > -1) ||
        (c && !isField(e) && ['c','x','a'].indexOf(k) > -1);
      if(bad){ e.preventDefault(); e.stopPropagation(); }
    }, true);
  }
  guard(document, function(){ return viewOpen || gate.classList.contains('on'); });

  
  function printSource(h){
    var m = /<script type="text\/plain" id="printDoc">([A-Za-z0-9+\/=]*)<\/script>/.exec(h);
    if(!m) return h;
    try{
      var bin = atob(m[1]), u = new Uint8Array(bin.length);
      for(var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      return new TextDecoder('utf-8').decode(u);
    }catch(e){ return h; }
  }
  async function unpack(src){
    var res = await fetch(src);
    if(!res.ok) throw new Error('HTTP ' + res.status);
    var b64 = (await res.text()).trim();
    var bin = atob(b64), u = new Uint8Array(bin.length);
    for(var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    var s = new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'));
    return await new Response(s).text();
  }

  
  var total = 0;
  function addTest(x, topicName){
    var i = flat.length; flat.push({topic: topicName, label: x.label, title: x.title, data: x.d, q: x.q}); total++;
    return i;
  }
  function testBtn(x, topicName, parent){
    var i = addTest(x, topicName);
    var b = document.createElement('button'); b.type = 'button'; b.textContent = x.label.replace('Test ', ''); b.title = x.title; b.dataset.i = i;
    b.onclick = function(){ request(i); };
    parent.appendChild(b);
  }
  DATA.forEach(function(t, ti){
    var box = document.createElement('div'); box.className = 'ctq-topic';
    var hb = document.createElement('button'); hb.type = 'button'; hb.className = 'ctq-th';
    var cnt = t.groups ? t.groups.length : t.tests.length;
    hb.innerHTML = '<span class="ctq-tn"></span><span class="ctq-tc">' + cnt + '</span><span class="ctq-ch">▾</span>';
    hb.firstChild.textContent = t.name;
    box.appendChild(hb);
    if(t.groups){
      var gl = document.createElement('div'); gl.className = 'ctq-groups';
      t.groups.forEach(function(g){
        var row = document.createElement('div'); row.className = 'ctq-grp';
        var gb = document.createElement('button'); gb.type = 'button'; gb.className = 'ctq-gh';
        gb.innerHTML = '<span class="ctq-gn"></span><span class="ctq-ga">→</span>';
        gb.firstChild.textContent = g.name; gb.title = g.name;
        row.appendChild(gb);
        if(g.tests.length === 1){
          var gi = addTest(g.tests[0], g.name); gb.dataset.i = gi;
          gb.onclick = function(){ request(gi); };
        } else {
          var gg = document.createElement('div'); gg.className = 'ctq-gtests';
          g.tests.forEach(function(x){ testBtn(x, g.name, gg); });
          row.appendChild(gg);
          gb.onclick = function(){ row.classList.toggle('open'); };
        }
        gl.appendChild(row);
      });
      box.appendChild(gl);
    } else {
      var grid = document.createElement('div'); grid.className = 'ctq-tests';
      t.tests.forEach(function(x){ testBtn(x, t.name, grid); });
      box.appendChild(grid);
    }
    hb.onclick = function(){
      var open = box.classList.contains('open');
      Array.prototype.forEach.call(list.children, function(c){ c.classList.remove('open'); });
      if(!open) box.classList.add('open');
    };
    list.appendChild(box);
  });
  trStart = flat.length;
  var trList = $('trList'), trSide = $('trSide'), orgList = $('orgList'), orgSide = $('orgSide');
  TR.forEach(function(t){
    var i = flat.length; flat.push({topic: 'Trainers', label: t.name, ru: t.ru, title: t.name, data: t.d, q: t.q, raw: true});
    var b = document.createElement('button'); b.type = 'button'; b.className = 'tr-item'; b.textContent = t.name; b.title = t.name; b.dataset.i = i;
    b.onclick = function(){ request(i); }; trList.appendChild(b);
  });
  orgStart = flat.length;
  ORG.forEach(function(t){
    var i = flat.length; flat.push({topic: 'Organic Chemistry', label: t.name, title: t.title, data: t.d, q: t.q, org: true, raw: !!t.raw}); if(!t.raw) total++;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'tr-item'; b.textContent = t.name; b.title = t.title; b.dataset.i = i;
    b.onclick = function(){ request(i); }; orgList.appendChild(b);
  });
  $('orgSub').textContent = '' + ORG.filter(function(t){ return !t.raw; }).length + ' tests · on 50 questions';
  finStart = flat.length;
  var finList = $('finList'), finSide = $('finSide');
  function finDl(path, fname){
    try{
      var a = document.createElement('a'); a.href = encodeURI(path); a.download = fname; a.rel = 'noopener';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    }catch(e){}
  }
  (function(){ var st = document.createElement('style'); st.textContent = '#finList .ctq-gtests button.fin-pdf{flex:1 0 100%;height:auto;min-height:36px;padding:8px 12px;text-align:left;font-size:.88rem;line-height:1.3}'; document.head.appendChild(st); })();
  function finGroup(name, arr, isCtrl, pdfFile, pdfName, printable){
    var row = document.createElement('div'); row.className = 'ctq-grp';
    var gb = document.createElement('button'); gb.type = 'button'; gb.className = 'ctq-gh';
    gb.innerHTML = '<span class="ctq-gn"></span><span class="ctq-ga">→</span>';
    gb.firstChild.textContent = name; gb.title = name;
    row.appendChild(gb);
    var gg = document.createElement('div'); gg.className = 'ctq-gtests';
    arr.forEach(function(t, k){
      var i = flat.length, f = {topic: name, label: t.name, title: t.title, data: t.d, q: t.q, fin: true, pr: printable ? 1 : 0, pdf: t.p || ''};
      if(isCtrl) f.ctrl = true;
      flat.push(f);
      var b = document.createElement('button'); b.type = 'button'; b.textContent = String(k + 1); b.title = t.title; b.dataset.i = i;
      b.onclick = function(){ request(i); }; gg.appendChild(b);
    });
    if(pdfFile){ var pb = document.createElement('button'); pb.type = 'button'; pb.className = 'fin-pdf'; pb.textContent = '⬇ Download PDF (all 5 test)';
      pb.onclick = function(){ printAll(arr); }; gg.appendChild(pb); }
    row.appendChild(gg);
    gb.onclick = function(){ row.classList.toggle('open'); };
    finList.appendChild(row);
  }
  ctrlStart = flat.length;
  finGroup('Final Tests on general chemistry', CTRL, true, 'Final Test on general chemistry.pdf', 'Final Test on general chemistry.pdf', true);
  finGroup('Final Tests tests Inorganic Chemistry (Variants 1–5)', NINO, true, 'Final Test Inorganic Chemistry.pdf', 'Final Test Inorganic Chemistry.pdf', true);
  finGroup('Final Test on Hydrocarbons', NORG1, true, 'Final Test on Hydrocarbons.pdf', 'Final Test on Hydrocarbons.pdf', true);
  finGroup('Final Test on Oxygen-Containing Compounds', NORG2, true, 'Final Test on Oxygen-Containing Compounds.pdf', 'Final Test on Oxygen-Containing Compounds.pdf', true);
  finGroup('Final Test on Nitrogen-Containing Compounds', NORG3, true, 'Final Test on Nitrogen-Containing Compounds.pdf', 'Final Test on Nitrogen-Containing Compounds.pdf', true);
  finGroup('Comprehensive summary test on Organic chemistry', NORG4, true, 'Comprehensive summary test on Organic chemistry.pdf', 'Comprehensive summary test on Organic chemistry.pdf', true);
  $('finSub').textContent = '6 sections · summary tests';
  $('trSub').textContent = '' + TR.length + ' trainers · interactive flashcards';
  $('ctqSub').textContent = DATA.length + ' topics · ' + total + ' problem sets';
  
  var tasksTotal = 0, trainersTotal = 0; flat.forEach(function(f){ var n = (f.q > 0 ? f.q : 1); if(f.raw) trainersTotal += n; else tasksTotal += n; });
  Array.prototype.forEach.call(document.querySelectorAll('.js-site-count'), function(el){ el.innerHTML = '<span class="sc-line">Problems — ' + tasksTotal.toLocaleString('ru-RU') + '</span><span class="sc-line">Trainers — ' + trainersTotal.toLocaleString('ru-RU') + '</span>'; });

  function offAll(){ side.classList.remove('on'); trSide.classList.remove('on'); orgSide.classList.remove('on'); finSide.classList.remove('on'); }
  function openSide(){ offAll(); side.classList.add('on'); bd.classList.add('on'); try{ rxRefresh(); }catch(e){} }
  function openOrg(){ offAll(); orgSide.classList.add('on'); bd.classList.add('on'); try{ rxRefresh(); }catch(e){} }
  function openTr(){ offAll(); trSide.classList.add('on'); bd.classList.add('on'); try{ rxRefresh(); }catch(e){} }
  function openFin(){ offAll(); finSide.classList.add('on'); bd.classList.add('on'); try{ rxRefresh(); }catch(e){} }
  function closeSide(){ offAll(); bd.classList.remove('on'); try{ rxRefresh(); }catch(e){} }
  $('ctqFab').onclick = openSide; $('ctqSideX').onclick = closeSide; bd.onclick = closeSide;
  $('trFab').onclick = reqTr; $('trSideX').onclick = closeSide;
  $('orgFab').onclick = openOrg; $('orgSideX').onclick = closeSide;
  $('finFab').onclick = openFin; $('finSideX').onclick = closeSide;
  window.ctqOpenSide = openSide; window.trOpenSide = reqTr; window.orgOpenSide = openOrg;

  
  function joined(){ try{ return localStorage.getItem(KEY) === '1'; }catch(e){ return false; } }
  var joinedNow = joined();
  function setWhat(w){
    what = w;
    var p = $('ctqGateP'), h = $('ctqHint');
    if(p) p.innerHTML = 'To open ' + w + ', join our Telegram channel @reactifff:<br/><b>reactifff.com</b>';
    if(h) h.textContent = 'Click 'Subscribe' — access will unlock automatically. If you are already subscribed, click the button below.';
    if(goReady) go.textContent = 'I'm already subscribed — unlock ' + w;
  }
  
  function request(i){ show(i); }
  function reqTr(){ openTr(); }
  var goTimer = null;
  function startTimer(){
    if(goReady || goTimer) return;
    var n = 2; go.disabled = true; go.textContent = 'Already subscribed? Please wait ' + n + ' with…';
    goTimer = setInterval(function(){
      n--; if(n > 0){ go.textContent = 'Already subscribed? Please wait ' + n + ' with…'; return; }
      clearInterval(goTimer); goTimer = null; goReady = true; go.disabled = false; go.textContent = 'I'm already subscribed — unlock ' + what;
    }, 1000);
  }
  function grant(){
    try{ localStorage.setItem(KEY, '1'); }catch(e){}
    joinedNow = true; gate.classList.remove('on');
    if(pendingAct){ var a = pendingAct; pendingAct = null; a(); }
    else if(pending >= 0) show(pending);
    pending = -1;
  }
  function initVkWidget(){ return;
    if(vkInit) return;
    var s = document.createElement('script'); s.src = 'https://reactifff.com/js/api/openapi.js?169'; s.async = true;
    s.onload = function(){
      try{
        VK.init({apiId: 111, onlyWidgets: true});
        VK.Widgets.Group('ctqVkw', {mode: 3, width: '280', color3: '00C6E6'}, GID);
        VK.Observer.subscribe('widgets.groups.joined', function(){ if(gate.classList.contains('on')) grant(); });
        vkInit = true;
      }catch(e){}
    };
    document.head.appendChild(s);
  }
  function openGate(){ gate.classList.add('on'); startTimer(); initVkWidget(); }
  go.onclick = grant;
  $('ctqGateX').onclick = function(){ gate.classList.remove('on'); pending = -1; pendingAct = null; };

  
  frame.addEventListener('load', function(){ try{ guard(frame.contentDocument, function(){ return true; }); }catch(e){} });
  
  var FITMIN = 0.5, fitRaf = 0;
  function fitDoc(){
    try{
      var d = frame.contentDocument; if(!d || !d.body || !viewOpen) return;
      var f = flat[cur]; if(!f) return;
      var de = d.documentElement, H = frame.clientHeight, W = frame.clientWidth; if(!H || !W) return;
      var st = d.getElementById('ctq-fit');
      if(!st){ st = d.createElement('style'); st.id = 'ctq-fit'; (d.head || de).appendChild(st); }
      var COMPACT = 'body{padding-top:8px!important;padding-bottom:10px!important}.card,.panel{padding-top:14px!important;padding-bottom:12px!important}.progress-rail{margin-bottom:10px!important}header.top,.header{margin-bottom:8px!important}h1{margin-top:0!important}';
      var hh = function(z){ de.style.zoom = z; return d.body.getBoundingClientRect().height; };
      st.textContent = ''; de.style.zoom = '';
      
      var base = 1, sw = de.scrollWidth;
      if(sw > W + 1){
        base = Math.max(0.4, W / sw * 0.995);
        for(var j = 0; j < 3; j++){ de.style.zoom = base; sw = de.scrollWidth; if(sw <= W + 1 || base <= 0.4) break; base = Math.max(0.4, base * W / sw * 0.995); }
      }
      var z = base;
      
      if(!f.raw){
        var h = hh(base);
        if(h > H){
          st.textContent = COMPACT;
          z = Math.min(base, Math.max(FITMIN, base * H / hh(base) * 0.99));
          for(var k = 0; k < 4; k++){ h = hh(z); if(h <= H || z <= FITMIN) break; z = Math.max(FITMIN, z * H / h * 0.99); }
        }
        if(h > H + 1){ st.textContent = ''; z = base; }  
      }
      de.style.zoom = z < 1 ? z : '';
    }catch(e){}
  }
  function scheduleFit(){ if(fitRaf) return; fitRaf = requestAnimationFrame(function(){ fitRaf = 0; fitDoc(); }); }
  window.addEventListener('resize', scheduleFit);
  window.addEventListener('orientationchange', function(){ setTimeout(scheduleFit, 300); });
  frame.addEventListener('load', function(){
    try{
      var d = frame.contentDocument, w = frame.contentWindow;
      scheduleFit(); setTimeout(scheduleFit, 300); setTimeout(scheduleFit, 1000);
      if(d && d.body && w.MutationObserver) new w.MutationObserver(scheduleFit).observe(d.body, {childList: true, subtree: true, attributes: true, characterData: true});
      if(d && d.fonts && d.fonts.ready) d.fonts.ready.then(scheduleFit);
    }catch(e){}
  });
  async function show(i){
    if(i < 0 || i >= flat.length) return;
    cur = i; var f = flat[i], my = ++token;
    vtitle.textContent = f.topic + ((f.label === 'Test' || f.label === 'Problems' || f.label === 'Problems') ? '' : ' · ' + f.label);
    var lo = f.ctrl ? ctrlStart : f.fin ? finStart : f.org ? orgStart : f.raw ? trStart : 0, hi = f.ctrl ? flat.length - 1 : f.fin ? ctrlStart - 1 : f.org ? finStart - 1 : f.raw ? orgStart - 1 : trStart - 1;
    vprev.disabled = i <= lo; vnext.disabled = i >= hi;
    vprintBtn.style.display = f.pr ? '' : 'none'; vpdfBtn.style.display = f.pr ? '' : 'none';
    Array.prototype.forEach.call(document.querySelectorAll('#ctqList .ctq-tests button, #ctqList .ctq-gtests button, #ctqList .ctq-gh[data-i], #trList .tr-item, #orgList .tr-item, #finList .ctq-gtests button'), function(b){ b.classList.toggle('cur', +b.dataset.i === i); });
    viewOpen = true; view.classList.add('on'); document.documentElement.style.overflow = 'hidden'; rxOnShow();
    if(typeof DecompressionStream === 'undefined'){
      frame.srcdoc = '<p style="font:18px Times New Roman,serif;padding:24px">Please update your browser to load problems.</p>'; return;
    }
    frame.srcdoc = '<p style="font:18px Times New Roman,serif;padding:24px">Loading…</p>';
    var html;
    try{ html = await unpack(f.data); }
    catch(e){
      if(my === token) frame.srcdoc = '<p style="font:18px Times New Roman,serif;padding:24px">Failed to load problems. Check your internet connection and try again.</p>';
      return;
    }
    if(my !== token) return;
    frame.srcdoc = f.raw ? withUnify(withRno(html)) : inject(html);
  }
  function closeView(){
    viewOpen = false; view.classList.remove('on'); document.documentElement.style.overflow = '';
    frame.srcdoc = ''; token++; rxRefresh();
  }
  vprev.onclick = function(){ if(!vprev.disabled) show(cur - 1); };
  vnext.onclick = function(){ if(!vnext.disabled) show(cur + 1); };
  $('ctqVx').onclick = closeView;
  
  var PRINT_CSS = '<style>@page{size:A4;margin:14mm 14mm 18mm;@bottom-right{content:counter(page);font:10pt "Times New Roman",Times,"Liberation Serif",serif;color:#000}}html,body{display:block!important}*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}#ctq-wm{position:fixed;top:0;left:0;right:0;bottom:0;pointer-events:none;z-index:2147483647;background-repeat:repeat;background-image:' + WM + '}</style>';
  var vprintBtn = $('ctqVprint'), vpdfBtn = $('ctqVpdf');
  async function printWork(i){
    var f = flat[i]; if(!f || !f.pr) return;
    var h = await unpack(f.data);
    h = inject(printSource(h)).replace(IFRAME_CSS, function(){ return PRINT_CSS; });
    var ifr = document.createElement('iframe');
    ifr.setAttribute('aria-hidden', 'true'); ifr.setAttribute('title', 'Print');
    ifr.style.cssText = 'position:fixed;left:-9999px;top:0;width:210mm;height:297mm;border:0;opacity:0;pointer-events:none';
    ifr.onload = function(){
      setTimeout(function(){
        try{ ifr.contentWindow.focus(); ifr.contentWindow.print(); }catch(e){}
        setTimeout(function(){ if(ifr.parentNode) ifr.parentNode.removeChild(ifr); }, 120000);
      }, 500);
    };
    ifr.srcdoc = h; document.body.appendChild(ifr);
  }
  
  async function printAll(arr){
    var docs = await Promise.all(arr.map(function(t){ return unpack(t.d).then(printSource); }));
    var first = docs[0], bi = first.search(/<body[^>]*>/i);
    var head = first.slice(0, bi) + '<body>';
    var bodies = docs.map(function(h, k){
      var a = h.search(/<body[^>]*>/i), z = h.lastIndexOf('</body>');
      var inner = h.slice(h.indexOf('>', a) + 1, z < 0 ? h.length : z);
      return '<div' + (k ? ' style="break-before:page"' : '') + '>' + inner + '</div>';
    }).join('');
    var h = inject(head + bodies + '</body></html>').replace(IFRAME_CSS, function(){ return PRINT_CSS; });
    var ifr = document.createElement('iframe');
    ifr.setAttribute('aria-hidden', 'true'); ifr.setAttribute('title', 'Print');
    ifr.style.cssText = 'position:fixed;left:-9999px;top:0;width:210mm;height:297mm;border:0;opacity:0;pointer-events:none';
    ifr.onload = function(){
      setTimeout(function(){
        try{ ifr.contentWindow.focus(); ifr.contentWindow.print(); }catch(e){}
        setTimeout(function(){ if(ifr.parentNode) ifr.parentNode.removeChild(ifr); }, 120000);
      }, 500);
    };
    ifr.srcdoc = h; document.body.appendChild(ifr);
  }
  vprintBtn.onclick = function(){ printWork(cur); };
  vpdfBtn.onclick = function(){
    var f = flat[cur]; if(!f || !f.pr) return;
    
    if(f.pdf && window.fetch && /^https?:/i.test(location.protocol)){
      fetch(encodeURI(f.pdf), {method: 'HEAD'}).then(function(r){ if(r && r.ok) finDl(f.pdf, f.title + '.pdf'); else printWork(cur); }, function(){ printWork(cur); });
    } else { printWork(cur); }
  };

  
  var VB_SITE = window.location.origin + '/', VB_GROUP = window.location.origin;
  var vbCache = new Map(), vbBusy = false;
  var vbOv = $('vbOv'), vbGrid = $('vbGrid'), vbSt = $('vbSt'), vbCnt = $('vbCnt');

  
  function vbArr(h, name){
    var m = new RegExp('(?:const|let|var)\\s+' + name + '\\s*=\\s*\\[').exec(h); if(!m) return null;
    var i = m.index + m[0].length - 1, depth = 0, str = false, esc = false;
    for(var j = i; j < h.length; j++){
      var ch = h.charAt(j);
      if(str){ if(esc) esc = false; else if(ch === '\\') esc = true; else if(ch === '"') str = false; continue; }
      if(ch === '"') str = true;
      else if(ch === '[') depth++;
      else if(ch === ']'){ depth--; if(!depth){ try{ return JSON.parse(h.slice(i, j + 1)); }catch(e){ return null; } } }
    }
    return null;
  }
  function vbConst(h, name){
    var m = new RegExp('(?:const|let|var)\\s+' + name + '\\s*=\\s*').exec(h); if(!m) return null;
    var i = m.index + m[0].length, q = '', out = [], isArr = h.charAt(i) === '[';
    for(var j = i; j < h.length; j++){
      var ch = h.charAt(j);
      if(q){ if(ch === '\\'){ j++; continue; } if(ch === q){ out.push(h.slice(i, j + 1)); q = ''; } continue; }
      if(ch === '"' || ch === "'"){ q = ch; i = j; continue; }
      if(!isArr && (ch === ';' || ch === '\n')) break;
      if(isArr && ch === ']') break;
    }
    var vals = out.map(function(t){
      if(t.charAt(0) === '"'){ try{ return JSON.parse(t); }catch(e){ return t.slice(1, -1); } }
      return t.slice(1, -1).replace(/\\'/g, "'");
    });
    return isArr ? vals : vals.join('');
  }
  function vbTxt(h){ try{ return (new DOMParser().parseFromString('<body>' + h + '</body>', 'text/html').body.textContent || '').replace(/\s+/g, ' ').trim(); }catch(e){ return ''; } }
  function vbSub(s){ return s.replace(/([A-Za-z\)\]])(\d+)/g, '$1<sub>$2</sub>'); }

  
  function vbOptList(opts, labels){
    return opts.map(function(t, i){ return '<div class="op"><span class="ol">' + labels[i] + ')</span><span class="ot">' + t + '</span></div>'; }).join('');
  }
  function vbAnsTable(labels){
    return '<table class="at"><tr>' + labels.map(function(l){ return '<th>' + l + '</th>'; }).join('') + '</tr><tr>' + labels.map(function(){ return '<td>&nbsp;</td>'; }).join('') + '</tr></table>';
  }
  function vbQ(c){
    var h = '<div class="tq">' + c.q + '</div>';
    if(c.eq) h += '<div class="te">' + c.eq + '</div>';
    h += '<div class="ol-box">' + vbOptList(c.opts || [], (c.opts || []).map(function(_, i){ return String(i + 1); })) + '</div>';
    h += '<div class="ans">Answer: <span class="ln"></span></div>';
    return h;
  }
  function vbCard(c, ctx){
    var parts = [];
    if(c.hint) parts.push(c.hint); if(c.text) parts.push(c.text); if(c.q) parts.push(c.q);
    if(!parts.length && ctx.hint) parts.push(ctx.hint);
    var rows = c.items || c.rows || null, objItems = false;
    if(rows && rows.length && typeof rows[0] === 'object'){ rows = rows.map(function(x){ return x.front || ''; }); objItems = true; }
    var opts = c.opts || [];
    var ordering = !!(rows && rows.length > 1 && rows.every(function(r){ return vbTxt(r) === vbTxt(rows[0]); }));
    if(ordering){
      parts = parts.map(function(p){ return p.replace(/:\s*for each position in series[^<]*$/, '.'); });
      rows = null;
    }
    var h = '<div class="tq">' + parts.join('</div><div class="tq">') + '</div>';
    if(c.scheme) h += '<div class="sch">' + c.scheme + '</div>';
    if(c.eq) h += '<div class="te">' + c.eq + '</div>';
    var letters = c.letters || ctx.letters || ['A', 'B', 'C', 'D', 'E', 'F'];
    if(!rows || !rows.length){
      h += '<div class="ol-box">' + vbOptList(opts, opts.map(function(_, i){ return String(i + 1); })) + '</div>';
      h += '<div class="ans">Answer: <span class="ln"></span>' + (ordering ? ' <span class="nt">(enter the numbers in correct order)</span>' : '') + '</div>';
      return h;
    }
    var rowLab = rows.map(function(_, i){ return objItems ? String(i + 1) : (letters[i] || String(i + 1)); });
    var optLab = objItems ? opts.map(function(_, i){ return (ctx.letters || ['A', 'B', 'C', 'D', 'E'])[i] || String(i + 1); }) : opts.map(function(_, i){ return String(i + 1); });
    var redundant = rows.every(function(r, i){ return vbTxt(r) === rowLab[i]; });
    if(redundant){
      h += '<div class="ol-box">' + vbOptList(opts, optLab) + '</div>';
      h += '<div class="ans">Answer:' + vbAnsTable(rowLab) + '</div>';
      return h;
    }
    var l1 = c.l1 || c.L || (!objItems && ctx.labs && ctx.labs[0]) || (objItems ? 'Reactions' : ''), l2 = c.l2 || c.R || (objItems ? (c.col || (ctx.labs && ctx.labs[ctx.labs.length - 1]) || '') : (ctx.labs && ctx.labs[1]) || '');
    var left = rows.map(function(r, i){
      var t = vbTxt(r), lab = rowLab[i];
      var skip = !/^\d+$/.test(lab) && new RegExp('(^|\\s)' + lab.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$').test(t);
      return '<div class="op"><span class="ol">' + (skip ? '' : lab + ')') + '</span><span class="ot">' + r + '</span></div>';
    }).join('');
    h += '<table class="mt">' + ((l1 || l2) ? '<tr><th>' + l1 + '</th><th>' + l2 + '</th></tr>' : '') + '<tr><td>' + left + '</td><td>' + vbOptList(opts, optLab) + '</td></tr></table>';
    h += '<div class="ans">Enter the selected letters/numbers into the table ' + (objItems ? 'letters' : 'digits') + ' with answercorresponding ' + (objItems ? 'numbers' : 'letters') + ':' + vbAnsTable(rowLab) + '</div>';
    return h;
  }
  function vbChain(line){
    var rows = line.split('|').map(function(r){
      var p = r.split(/\s*>(?:\{([^}]*)\})?\s*/), h = '';
      for(var k = 0; k < p.length; k += 2){
        h += '<span class="cs">' + vbSub(p[k]) + '</span>';
        if(k + 1 < p.length){ var l = vbSub(p[k + 1] || '') || '&nbsp;'; h += '<span class="ca"><i>' + l + '</i><u></u></span>'; }
      }
      return '<div class="cr">' + h + '</div>';
    }).join('');
    return '<div class="tq">Write balanced chemical equations for the following reaction sequence. Use structural formulas for organic compounds.</div>' + rows;
  }
  function vbClean(el){
    Array.prototype.forEach.call(el.querySelectorAll('details,button,script,.btns,.panel,.num,.nav'), function(x){ x.parentNode && x.parentNode.removeChild(x); });
    var n = el.querySelector('span.n'); if(n && n.parentNode) n.parentNode.removeChild(n);
    var s = el.querySelector('strong'); if(s && /^Problem\s*\d+\.?$/.test(s.textContent.trim())) s.parentNode.removeChild(s);
    var b = el.querySelector('p.t > b'); if(b && /^\[\d+\]$/.test(b.textContent.trim())) b.parentNode.removeChild(b);
    return el.innerHTML.trim();
  }
  
  function vbExtract(h){
    var out = [], Q = vbArr(h, 'Q'), C = vbArr(h, 'CARDS');
    var ctx = { hint: vbConst(h, 'HINT') || '', letters: vbConst(h, 'LETTERS') || vbConst(h, 'LET') || null, labs: [] };
    var re = /class="col-label"[^>]*>([^<]*)</g, m; while((m = re.exec(h))) ctx.labs.push(m[1].trim());
    if(Q && Q.length){ Q.forEach(function(q){ out.push(vbQ(q)); }); return out; }
    if(C && C.length){ C.forEach(function(c){ out.push(vbCard(c, ctx)); }); return out; }
    var D = /const D=`([\s\S]*?)`/.exec(h);
    if(D){ D[1].split('\n').forEach(function(l){ if(l.trim()) out.push(vbChain(l)); }); return out; }
    var doc = new DOMParser().parseFromString(h, 'text/html');
    var nodes = doc.querySelectorAll('#src > .blk'), list = [];
    if(nodes.length){ Array.prototype.forEach.call(nodes, function(b){ if(b.querySelector('p.t')) list.push(b); }); }
    else list = Array.prototype.slice.call(doc.querySelectorAll('section.task, div.task'));
    list.forEach(function(el){ var c = el.cloneNode(true), t = vbClean(c); if(t) out.push('<div class="st">' + t + '</div>'); });
    return out;
  }
  async function vbPick(n){
    var d = DATA[n - 1], tests = [];
    (d.tests || []).forEach(function(t){ tests.push(t); });
    (d.groups || []).forEach(function(g){ g.tests.forEach(function(t){ tests.push(t); }); });
    for(var tries = 0; tries < 8 && tests.length; tries++){
      var tot = 0; tests.forEach(function(t){ tot += (t.q > 0 ? t.q : 1); });
      var r = Math.random() * tot, t = tests[0];
      for(var k = 0; k < tests.length; k++){ r -= (tests[k].q > 0 ? tests[k].q : 1); if(r < 0){ t = tests[k]; break; } }
      var list = vbCache.get(t);
      if(!list){ list = vbExtract(await unpack(t.d)); vbCache.set(t, list); }
      if(list.length) return list[Math.floor(Math.random() * list.length)];
    }
    return '<div class="tq">Problem temporarily unavailable.</div>';
  }

  
  var VB_WM = 'url("data:image/svg+xml;utf8,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='460' height='300'><g transform='rotate(-30 230 150)' font-family='Times New Roman,serif' font-size='21' font-style='italic' fill='rgba(0,0,0,0.14)' text-anchor='middle'><text x='230' y='138'>" + VB_SITE.replace(/^https?:\/\
  var VB_CSS = '@page{size:A4;margin:14mm 14mm 18mm;@bottom-right{content:counter(page);font:10pt "Times New Roman",Times,"Liberation Serif",serif;color:#000}}' +
    '.wmf{position:fixed;top:0;left:0;right:0;bottom:0;pointer-events:none;z-index:2147483647;background-repeat:repeat;background-image:' + VB_WM + '}' +
    '.pg{position:relative;width:210mm;height:296mm;padding:14mm 14mm 18mm;overflow:hidden;break-after:page;page-break-after:always}.pg:last-child{break-after:auto;page-break-after:auto}' +
    '.pg .wm{position:absolute;top:0;left:0;right:0;bottom:0;pointer-events:none;z-index:50;background-repeat:repeat;background-image:' + VB_WM + '}' +
    '.pg .pn{position:absolute;right:14mm;bottom:8mm;font:10pt \"Times New Roman\",Times,\"Liberation Serif\",serif;color:#000;z-index:60}' +
    '*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
    'html,body{margin:0;padding:0;background:#fff;color:#000;font-family:"Times New Roman",Times,"Liberation Serif",serif;font-size:12.5pt;line-height:1.35}' +
    'sub,sup{line-height:0;font-size:75%}' +
    '.hd{text-align:center;margin:0 0 14px;padding-bottom:8px;border-bottom:1px solid #000}' +
    '.hd h1{font-size:19pt;margin:0 0 4px;font-weight:700}.hd .meta{font-size:11.5pt;margin:0 0 6px}' +
    '.hd .lk{font-size:12pt;margin:2px 0}.hd a{color:#0000ee;font-style:italic;text-decoration:underline}' +
    '.tk{display:flex;gap:10px;margin:0 0 12px;break-inside:avoid;page-break-inside:avoid}' +
    '.tn{font-weight:700;min-width:26px;font-size:13pt}.tb{flex:1;min-width:0}' +
    '.tq{margin:0 0 5px;text-align:justify}.te{margin:2px 0 6px;text-align:center}' +
    '.st p{margin:0 0 5px;text-align:justify}.st ol{margin:3px 0 3px 22px;padding:0}.st li{margin:0 0 2px}' +
    '.op{display:flex;gap:6px;margin:0 0 2px;align-items:baseline}.ol{min-width:20px;flex:none}.ot{flex:1;min-width:0}' +
    '.mt{width:100%;border-collapse:collapse;margin:2px 0 6px}.mt th{text-align:left;font-weight:700;padding:2px 6px 3px 0;border-bottom:1px solid #000;width:50%}' +
    '.mt td{vertical-align:top;padding:4px 10px 0 0;width:50%}' +
    '.ans{margin:6px 0 0}.ln{display:inline-block;min-width:150px;border-bottom:1px solid #000;vertical-align:baseline}.nt{font-size:11pt}' +
    '.at{border-collapse:collapse;margin:4px 0 0}.at th,.at td{border:1px solid #000;min-width:34px;height:24px;text-align:center;padding:1px 6px;font-weight:700}.at td{font-weight:400}' +
    '.sch{text-align:center;margin:4px 0 8px;line-height:2.4}' +
    '.arrow-wrap{display:inline-flex;flex-direction:column;align-items:center;margin:0 8px;vertical-align:middle;line-height:1.15}' +
    '.arrow-wrap .arrow-label{font-size:.8em;padding:0 6px 3px;white-space:nowrap}' +
    '.arrow-wrap .arrow-symbol{display:block;width:100%;min-width:32px;height:1.5px;background:currentColor;position:relative;font-size:0;margin-bottom:6px}' +
    '.arrow-wrap .arrow-symbol::after{content:"";position:absolute;right:0;top:-3.5px;border-top:4px solid transparent;border-bottom:4px solid transparent;border-left:7px solid currentColor}' +
    '.cr{display:flex;flex-wrap:wrap;align-items:center;margin:3px 0 3px;font-size:12.5pt;line-height:1.6}.cs{white-space:nowrap}' +
    '.ca{display:inline-flex;flex-direction:column;align-items:stretch;text-align:center;min-width:70px;margin:0 8px}' +
    '.ca i{font-style:normal;font-size:10pt;line-height:1.25;white-space:nowrap;padding:0 2px}' +
    '.ca u{display:block;height:0;border-top:1.5px solid #000;position:relative;margin:2px 0;text-decoration:none}' +
    '.ca u::after{content:"";position:absolute;right:-1px;top:-5px;border-left:8px solid #000;border-top:4px solid transparent;border-bottom:4px solid transparent}';
  function vbDoc(nums, items, full){
    var meta = full ? 'Problems No.1–34 · random test' : 'Selected problems: ' + nums.join(', ') + ' · random selection';
    var h = '<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><title>Chemistry Practice Exam</title><style>' + VB_CSS + '</style></head><body><div class="wmf"></div>' +
      '<div class="hd"><h1>Chemistry Practice Exam</h1><div class="meta">' + meta + '</div>' +
      '<div class="lk">Website: <a href="' + VB_SITE + '">' + VB_SITE + '</a></div>' +
      '<div class="lk">Chemistry Study Channel: <a href="' + VB_GROUP + '">' + VB_GROUP + '</a></div></div>';
    items.forEach(function(t, i){ h += '<div class="tk"><div class="tn">' + nums[i] + '.</div><div class="tb">' + t + '</div></div>'; });
    return h + '</body></html>';
  }
  
  function vbPaginate(doc){
    var body = doc.body, hd = body.querySelector('.hd'), tks = Array.prototype.slice.call(body.querySelectorAll(':scope > .tk'));
    if(!hd || !tks.length) return;
    function mm(v){ var d = doc.createElement('div'); d.style.cssText = 'position:absolute;visibility:hidden;width:1px;height:' + v + 'mm'; body.appendChild(d); var h = d.getBoundingClientRect().height; body.removeChild(d); return h; }
    var avail = mm(264) - mm(6);
    var meas = doc.createElement('div'); meas.className = 'pg'; meas.style.height = 'auto'; meas.style.overflow = 'visible';
    body.appendChild(meas);
    var els = [hd].concat(tks);
    els.forEach(function(e){ meas.appendChild(e); });
    function outer(e){ var cs = doc.defaultView.getComputedStyle(e); return e.getBoundingClientRect().height + (parseFloat(cs.marginTop) || 0) + (parseFloat(cs.marginBottom) || 0); }
    var pages = [[]], used = 0;
    els.forEach(function(e){
      var h = outer(e);
      if(used + h > avail && pages[pages.length - 1].length){ pages.push([]); used = 0; }
      pages[pages.length - 1].push(e); used += h;
    });
    body.removeChild(meas);
    pages.forEach(function(list, i){
      var pg = doc.createElement('div'); pg.className = 'pg';
      list.forEach(function(e){ pg.appendChild(e); });
      var wm = doc.createElement('div'); wm.className = 'wm'; pg.appendChild(wm);
      var pn = doc.createElement('div'); pn.className = 'pn'; pn.textContent = String(i + 1); pg.appendChild(pn);
      body.appendChild(pg);
    });
    var wf = body.querySelector('.wmf'); if(wf) wf.parentNode.removeChild(wf);
    var st = doc.createElement('style'); st.textContent = '@page{size:A4;margin:0;@bottom-right{content:none}}'; doc.head.appendChild(st);
  }
  function vbPrint(html){
    var ifr = document.createElement('iframe');
    ifr.setAttribute('aria-hidden', 'true'); ifr.setAttribute('title', 'Print');
    ifr.style.cssText = 'position:fixed;left:-9999px;top:0;width:210mm;height:297mm;border:0;opacity:0;pointer-events:none';
    ifr.onload = function(){
      try{ vbPaginate(ifr.contentDocument); }catch(e){}
      setTimeout(function(){
        try{ ifr.contentWindow.focus(); ifr.contentWindow.print(); }catch(e){}
        setTimeout(function(){ if(ifr.parentNode) ifr.parentNode.removeChild(ifr); }, 120000);
      }, 500);
    };
    ifr.srcdoc = html; document.body.appendChild(ifr);
  }
  async function vbBuild(nums){
    if(vbBusy) return;
    if(!nums.length){ vbSt.textContent = 'Please select at least one problem.'; return; }
    if(typeof DecompressionStream === 'undefined'){ vbSt.textContent = 'Please update your browser to generate a test.'; return; }
    vbBusy = true; vbOv.classList.add('busy'); vbSt.textContent = 'Generating test...…';
    try{
      var items = [];
      for(var i = 0; i < nums.length; i++) items.push(await vbPick(nums[i]));
      vbPrint(vbDoc(nums, items, nums.length === 34));
      vbSt.textContent = 'Ready. In the print dialog, select 'Save as PDF».';
    }catch(e){ vbSt.textContent = 'Failed to generate test. Please try again.'; }
    vbBusy = false; vbOv.classList.remove('busy');
  }
  function vbSelected(){ return Array.prototype.map.call(vbGrid.querySelectorAll('button.on'), function(b){ return +b.dataset.n; }); }
  function vbCount(){ vbCnt.textContent = 'Selected: ' + vbSelected().length + ' of 34'; }
  for(var vbi = 1; vbi <= 34; vbi++){
    (function(n){
      var b = document.createElement('button'); b.type = 'button'; b.className = 'on'; b.dataset.n = n; b.textContent = n;
      b.title = DATA[n - 1] ? DATA[n - 1].name : 'No.' + n;
      b.onclick = function(){ b.classList.toggle('on'); vbCount(); };
      vbGrid.appendChild(b);
    })(vbi);
  }
  vbCount();
  function vbOpen(){ vbSt.textContent = ''; vbOv.classList.add('on'); }
  function vbClose(){ vbOv.classList.remove('on'); }
  $('vbFab').onclick = vbOpen; $('vbX').onclick = vbClose;
  vbOv.addEventListener('click', function(e){ if(e.target === vbOv) vbClose(); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && vbOv.classList.contains('on')) vbClose(); });
  $('vbAll').onclick = function(){ Array.prototype.forEach.call(vbGrid.children, function(b){ b.classList.add('on'); }); vbCount(); };
  $('vbNone').onclick = function(){ Array.prototype.forEach.call(vbGrid.children, function(b){ b.classList.remove('on'); }); vbCount(); };
  $('vbRandom').onclick = function(){ var all = []; for(var k = 1; k <= 34; k++) all.push(k); vbBuild(all); };
  $('vbBuild').onclick = function(){ vbBuild(vbSelected()); };
  window.vbOpen = vbOpen;

  
  var CTA = { trainersNeeded: 1, tasksNeeded: 1, hideDays: 3 };
  var RXK = 'rx_cta_v1', rxMem = null, rxMax = 0, rxTrDone = false, rxResult = false;
  function rxLoad(){
    var o = null;
    try{ o = JSON.parse(localStorage.getItem(RXK) || 'null'); }catch(e){}
    if(!o || typeof o !== 'object') o = rxMem || {};
    o.trainersDone = Array.isArray(o.trainersDone) ? o.trainersDone : [];
    o.tasksDone = Array.isArray(o.tasksDone) ? o.tasksDone : [];
    o.hidden = !!o.hidden; o.subscribed = !!o.subscribed;
    o.lastShownAt = o.lastShownAt || null; o.closedAt = o.closedAt || null; o.closes = o.closes | 0;
    try{ if(localStorage.getItem(KEY) === '1') o.subscribed = true; }catch(e){}
    return o;
  }
  var rxSt = rxLoad();
  function rxSave(){ rxMem = rxSt; try{ localStorage.setItem(RXK, JSON.stringify(rxSt)); }catch(e){} }
  function rxEligible(){
    if(rxSt.subscribed) return false;
    if(rxSt.trainersDone.length < CTA.trainersNeeded && rxSt.tasksDone.length < CTA.tasksNeeded) return false;
    if(rxSt.closes >= 2) return false;
    if(rxSt.closedAt && Date.now() - rxSt.closedAt < CTA.hideDays * 864e5) return false;
    return true;
  }
  function rxMark(kind, id){
    var a = kind === 'tr' ? rxSt.trainersDone : rxSt.tasksDone;
    if(a.indexOf(id) >= 0) return;
    a.push(id); rxSave();
  }
  var RX_HTML = '<div class="rx-cta-text"><b>Continue on our Telegram channel</b><span>Fresh flashcards, exam traps, and worked solutions — free on Telegram.</span></div>'
    + '<div class="rx-cta-actions"><a class="rx-cta-btn" data-a="vk" href="https://reactifff.com" target="_blank" rel="noopener">Subscribe to reactifff.com</a>'
    + '<button class="rx-cta-link" data-a="sub" type="button">I'm already subscribed</button></div>'
    + '<button class="rx-cta-x" data-a="x" type="button" aria-label="Close"><span aria-hidden="true">×</span></button>';
  var RX_HTML_SIDE = '<div class="rx-cta-text"><b>Continue on our Telegram channel</b><span>Fresh flashcards, exam traps, and worked solutions — free on Telegram.</span></div>'
    + '<div class="rx-cta-w"></div>'
    + '<div class="rx-cta-actions"><a class="rx-cta-btn" data-a="vk" href="https://reactifff.com" target="_blank" rel="noopener">Subscribe to reactifff.com</a>'
    + '<a class="rx-cta-alt" data-a="vk" href="https://reactifff.com" target="_blank" rel="noopener">Open Telegram Channel</a>'
    + '<button class="rx-cta-link" data-a="sub" type="button">I'm already subscribed</button></div>'
    + '<button class="rx-cta-x" data-a="x" type="button" aria-label="Close"><span aria-hidden="true">×</span></button>';
  var rxEls = [$('rxCtaV'), $('rxCtaS1'), $('rxCtaS2'), $('rxCtaS3'), $('rxCtaS4')];
  rxEls.forEach(function(el, ix){
    if(!el) return;
    el.innerHTML = ix === 0 ? RX_HTML : RX_HTML_SIDE;
    if(ix > 0) el.setAttribute('data-w', '1');
    el.addEventListener('click', function(e){
      var t = e.target && e.target.closest ? e.target.closest('[data-a]') : null;
      if(!t) return;
      var a = t.getAttribute('data-a');
      if(a === 'vk'){ rxSt.closedAt = Date.now(); rxSave(); setTimeout(rxRefresh, 0); }
      else if(a === 'sub'){ rxSt.subscribed = true; rxSt.hidden = true; try{ localStorage.setItem(KEY, '1'); }catch(x){} rxSave(); rxRefresh(); }
      else if(a === 'x'){ rxSt.closes++; rxSt.closedAt = Date.now(); rxSt.hidden = true; rxSave(); rxRefresh(); }
    });
  });
  var RX_GID = 180668237, rxVkState = 0, rxVkQ = [];
  function rxJoined(){
    if(rxSt.subscribed) return;
        rxSt.subscribed = true; rxSt.hidden = true;
    try{ localStorage.setItem(KEY, '1'); }catch(e){}
    rxSave(); rxRefresh();
  }
  function rxVk(cb){
    if(rxVkState === 2){ cb(); return; }
    rxVkQ = []; return;
    if(rxVkState === 1) return;
    rxVkState = 1;
    var sc = document.createElement('script');
    sc.src = 'https://reactifff.com/js/api/openapi.js?169'; sc.async = true;
    sc.onload = function(){
      try{ VK.init({apiId: 111, onlyWidgets: true}); VK.Observer.subscribe('widgets.groups.joined', rxJoined); rxVkState = 2; }
      catch(e){ rxVkState = 0; rxVkQ = []; return; }
      rxVkQ.splice(0).forEach(function(f){ try{ f(); }catch(e){} });
    };
    sc.onerror = function(){ rxVkState = 0; rxVkQ = []; };
    document.head.appendChild(sc);
  }
  function rxWidget(el){
    if(el._w) return; el._w = true;
    var box = el.querySelector('.rx-cta-w'); if(!box) return;
    var wid = 'rxVkw' + Math.random().toString(36).slice(2, 8); box.id = wid;
    rxVk(function(){
      try{
        var w = Math.max(200, Math.min(280, el.clientWidth - 32));
        VK.Widgets.Group(wid, {mode: 3, width: String(w), color3: '00C6E6'}, RX_GID);
        el.classList.add('rx-w-ok');
      }catch(e){}
    });
  }
  function rxSet(el, on){
    if(!el) return;
    if(on){
      if(!el._on){ el._on = true; el.hidden = false; rxSt.lastShownAt = Date.now(); rxSave(); if(el.getAttribute('data-w')) rxWidget(el); }
    }else if(el._on || !el.hidden){ el._on = false; el.hidden = true; }
  }
  function rxRefresh(){
    var ok = rxEligible(), f = flat[cur];
    rxSet(rxEls[0], ok && viewOpen && !!f && (f.raw ? rxTrDone : rxResult));
    rxSet(rxEls[1], ok && !viewOpen && side.classList.contains('on'));
    rxSet(rxEls[2], ok && !viewOpen && trSide.classList.contains('on'));
    rxSet(rxEls[3], ok && !viewOpen && orgSide.classList.contains('on'));
    rxSet(rxEls[4], ok && !viewOpen && finSide.classList.contains('on'));
  }
  function rxOnShow(){ rxMax = 0; rxTrDone = false; rxResult = false; rxRefresh(); }
  function rxTick(){
    var f = flat[cur], d = null;
    try{ d = frame.contentDocument; }catch(e){ return; }
    if(!f || !d || !d.body) return;
    if(f.raw){
      var p = d.getElementById('progressText'), m = p && /(\d+)\D+(\d+)/.exec(p.textContent || '');
      if(m){
        rxMax = Math.max(rxMax, +m[1]);
        if(+m[2] > 0 && rxMax / +m[2] >= 0.8){ rxTrDone = true; rxMark('tr', f.topic + '|' + (f.label || '')); }
      }
    }else{
      var fc = d.getElementById('finalCard');
      if(fc && fc.style.display === 'block'){ rxResult = true; rxMark('task', f.topic + '|' + (f.label || '')); }
    }
    rxRefresh();
  }
  frame.addEventListener('load', function(){
    try{
      var d = frame.contentDocument; if(!d) return;
      d.addEventListener('click', function(e){
        var f = flat[cur]; if(!f || f.raw) return;
        var b = e.target && e.target.closest ? e.target.closest('#nextBtn') : null;
        if(b && !b.disabled){ rxMark('task', f.topic + '|' + (f.label || '')); setTimeout(rxTick, 50); }
      }, true);
    }catch(e){}
  });
  setInterval(function(){ if(viewOpen) rxTick(); }, 700);

  document.addEventListener('keydown', function(e){
    if(e.key !== 'Escape') return;
    if(gate.classList.contains('on')) $('ctqGateX').click();
    else if(viewOpen) closeView();
    else if(side.classList.contains('on') || trSide.classList.contains('on') || orgSide.classList.contains('on') || finSide.classList.contains('on')) closeSide();
  });
})();