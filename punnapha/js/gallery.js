/* ==========================================================
   GALLERY.JS — Grid filter + Lightbox
   ========================================================== */

(function () {

  var currentIndex = 0;
  var visibleItems = [];

  function buildIndex() {
    visibleItems = Array.from(document.querySelectorAll('.masonry-item')).filter(function (el) {
      return el.style.display !== 'none';
    });
  }

  function showLb() {
    var item = visibleItems[currentIndex];
    if (!item) return;
    document.getElementById('lb-img').src             = item.querySelector('img').src;
    document.getElementById('lb-caption').textContent = item.dataset.caption || '';
    document.getElementById('lb-counter').textContent = (currentIndex + 1) + ' / ' + visibleItems.length;
  }

  function openLb(item) {
    buildIndex();
    currentIndex = visibleItems.indexOf(item);
    showLb();
    document.getElementById('lightbox').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLb() {
    document.getElementById('lightbox').classList.remove('open');
    document.body.style.overflow = '';
  }

  function lbNext() {
    currentIndex = (currentIndex + 1) % visibleItems.length;
    showLb();
  }

  function lbPrev() {
    currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    showLb();
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('.filter-btn')) {
      var btn = e.target.closest('.filter-btn');
      document.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var filter = btn.dataset.filter;
      document.querySelectorAll('.masonry-item').forEach(function (item) {
        item.style.display = (filter === 'all' || item.dataset.cat === filter) ? '' : 'none';
      });
      buildIndex();
      return;
    }
    if (e.target.closest('.masonry-item'))                   { openLb(e.target.closest('.masonry-item')); return; }
    if (e.target.closest('.lb-arrow[data-dir="next"]'))      { lbNext(); return; }
    if (e.target.closest('.lb-arrow[data-dir="prev"]'))      { lbPrev(); return; }
    if (e.target.closest('.lb-close'))                       { closeLb(); return; }
    if (e.target.id === 'lightbox')                          { closeLb(); }
  });

  document.addEventListener('keydown', function (e) {
    var lb = document.getElementById('lightbox');
    if (!lb || !lb.classList.contains('open')) return;
    if (e.key === 'Escape')     closeLb();
    if (e.key === 'ArrowRight') lbNext();
    if (e.key === 'ArrowLeft')  lbPrev();
  });

  buildIndex();

})();
