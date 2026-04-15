/* ==========================================================
   FAQ.JS — Accordion + sidebar scroll highlight
   ========================================================== */

(function () {

  window.toggleFaq = function (el) {
    var item   = el.closest('.faq-item');
    var isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(function (i) {
      i.classList.remove('open');
    });
    if (!isOpen) item.classList.add('open');
  };

  var categories = document.querySelectorAll('.faq-category');
  var navLinks   = document.querySelectorAll('.faq-nav a');

  if (categories.length && navLinks.length) {
    window.addEventListener('scroll', function () {
      var current = '';
      categories.forEach(function (cat) {
        if (window.scrollY >= cat.offsetTop - 120) current = cat.id;
      });
      navLinks.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
      });
    });
  }

})();
