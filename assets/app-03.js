
  (function () {
    var grid = document.querySelector('.reviews-grid-real');
    var wrap = document.getElementById('revMoreWrap');
    var btn = document.getElementById('revMoreBtn');
    if (!grid || !wrap || !btn) return;
    var expanded = false;

    function total() { return grid.querySelectorAll('.review-card-real').length; }

    function apply() {
      var kids = Array.prototype.slice.call(grid.children);
      kids.forEach(function (k) { k.classList.remove('rev-hidden'); });
      if (expanded) { wrap.style.display = ''; return; }
      var cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length || 1;
      var limit = cols * 2, shown = 0, cut = false, any = false;
      kids.forEach(function (k) {
        if (cut) { k.classList.add('rev-hidden'); any = true; return; }
        if (k.classList.contains('review-card-real')) {
          if (shown >= limit) { cut = true; k.classList.add('rev-hidden'); any = true; }
          else shown++;
        }
      });
      wrap.style.display = any ? '' : 'none';
    }

    btn.addEventListener('click', function () {
      expanded = !expanded;
      btn.textContent = expanded ? 'Collapse reviews' : 'Show all reviews';
      btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      apply();
      if (window.setupReviewClamps) window.setupReviewClamps();
      if (!expanded) document.getElementById('reviews').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    var t;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(apply, 150); });
    btn.textContent = 'Show all reviews';
    apply();
  })();
  