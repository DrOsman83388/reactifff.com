
(function () {
  'use strict';
  var me = document.currentScript;
  var root = document.querySelector(me.getAttribute('data-root') || '#testApp');
  var chunk = me.getAttribute('data-chunk');
  var margin = me.getAttribute('data-margin') || '300px';
  if (!root || !chunk) return;

  var pending = null;           
  var replay = null;            

 
  var seen = {};
  window.Trainer = window.Trainer || {};
  window.Trainer.preload = function (urls) {
    [].concat(urls).forEach(function (u) {
      if (!u || seen[u]) return;
      seen[u] = 1;
      var i = new Image();
      i.decoding = 'async';
      i.src = u;
    });
  };

  function load() {
    if (!pending) {
      pending = import(chunk).then(function (m) {
        if (m && m.init) m.init(root);
        return m;
      }).catch(function () { pending = null; });
    }
    return pending;
  }

 
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) {
        io.disconnect();
       
        (window.requestIdleCallback || function (f) { setTimeout(f, 1); })(load);
      }
    }, { rootMargin: margin + ' 0px' });
    io.observe(root);
  } else {
    load();                     
  }

 
  function early(e) {
    if (pending && window.__trainerReady) return;
    var t = e.target.closest && e.target.closest('.card, button, [data-action], [data-filter]');
    if (!t) return;
    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    replay = t;
    load().then(function () {
      if (replay) { replay.click(); replay = null; }
    });
  }
  root.addEventListener('click', early, true);
  root.addEventListener('keydown', early, true);
  root.addEventListener('pointerenter', function () { load(); }, { once: true });
})();