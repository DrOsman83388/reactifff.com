
(function () {
  function setup() {
    document.querySelectorAll('.review-card-real .review-body').forEach(function (b) {
      if (b.dataset.rv || b.offsetParent === null) return;
      var cs = getComputedStyle(b), lh = parseFloat(cs.lineHeight);
      if (isNaN(lh)) lh = parseFloat(cs.fontSize) * 1.72;
      var max = Math.round(lh * 5);
      if (b.scrollHeight <= max + 6) return;
      b.dataset.rv = '1';
      b.classList.add('rv-clamped'); b.style.maxHeight = max + 'px';
      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'rv-more'; btn.textContent = 'Read more ▾';
      btn.addEventListener('click', function () {
        var open = b.classList.toggle('rv-open');
        b.style.maxHeight = open ? 'none' : max + 'px';
        btn.textContent = open ? 'Collapse ▴' : 'Read more ▾';
      });
      b.parentNode.insertBefore(btn, b.nextSibling);
    });
  }
  window.setupReviewClamps = setup;
  if (document.readyState === 'complete') setup(); else window.addEventListener('load', setup);
})();