/* ==========================================================
   INCLUDES.JS — Header/footer inject, nav, reveal, hamburger
   ========================================================== */

(function () {

  function loadComponent(id, path, callback) {
    var el = document.getElementById(id);
    if (!el) return;
    fetch(path)
      .then(function (res) {
        if (!res.ok) throw new Error('Could not load ' + path);
        return res.text();
      })
      .then(function (html) {
        el.outerHTML = html;
        if (typeof callback === 'function') callback();
      })
      .catch(function (err) {
        console.warn('includes.js:', err);
      });
  }

  function setActiveNav() {
    var page = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      var href     = a.getAttribute('href');
      var hrefPage = href ? href.split('#')[0] : '';
      if (href === page || (hrefPage && hrefPage === page)) {
        a.style.color = 'var(--gold)';
      }
    });
    if (page === 'contact.html') {
      var bookBtn = document.querySelector('.nav-book');
      if (bookBtn) {
        bookBtn.style.background  = 'var(--gold)';
        bookBtn.style.color       = 'var(--white)';
      }
    }
  }

  function initNavScroll() {
    var nav = document.getElementById('navbar');
    if (!nav) return;
    function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 60); }
    window.addEventListener('scroll', onScroll);
    onScroll();
  }

  function initHamburger() {
    var btn     = document.getElementById('nav-hamburger');
    var overlay = document.getElementById('nav-mobile-overlay');
    var close   = document.getElementById('nav-mobile-close');
    if (!btn || !overlay) return;

    btn.addEventListener('click', function () {
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });

    function closeMenu() {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (close) close.addEventListener('click', closeMenu);
    overlay.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
  }

  function initLangSwitcher() {
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.lang-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
      });
    });
  }

  function initScrollReveal() {
    var elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.12 });
    elements.forEach(function (el) { observer.observe(el); });
  }

  loadComponent('site-header', 'components/header.html', function () {
    setActiveNav();
    initNavScroll();
    initHamburger();
  });

  loadComponent('site-footer', 'components/footer.html', function () {
    initLangSwitcher();
  });

  document.addEventListener('DOMContentLoaded', initScrollReveal);

})();
