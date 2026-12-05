(function () {
  if (window.lucide) {
    window.lucide.createIcons();
  } else {
    console.error('Lucide failed to load; service card icons are unavailable.');
  }

  var header = document.querySelector('.site-header');
  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.menu');
  var topButton = document.querySelector('.top');

  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 10) }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  topButton.addEventListener('click', function (e) {
    e.preventDefault();
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false') }
  });

  /* reveal on scroll, with a small stagger inside grids */
  document.querySelectorAll('.grid,.stats,.rgrid').forEach(function (g) {
    g.querySelectorAll('.rv').forEach(function (el, i) { el.style.setProperty('--d', (i % 3) * 0.1 + 's') });
  });
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      var n = e.target.querySelector('[data-count]'); if (n) count(n);
    });
  }, { threshold: .15 }) : null;
  document.querySelectorAll('.rv').forEach(function (el) { io ? io.observe(el) : el.classList.add('in') });

  /* animated counters (final text is already in the HTML) */
  function count(el) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var end = +el.dataset.count, t0 = null, dur = 1600;
    function step(t) {
      t0 = t0 || t; var p = Math.min((t - t0) / dur, 1), v = Math.floor(end * (1 - Math.pow(1 - p, 3)));
      el.textContent = v.toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(step); else el.textContent = end.toLocaleString('en-US');
    }
    requestAnimationFrame(step);
  }

  /* highlight nav link for in-page sections */
  var links = [].slice.call(document.querySelectorAll('.menu a[href^="#"]'));
  var secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')) });
  window.addEventListener('scroll', function () {
    var y = window.scrollY + 120, cur = -1;
    secs.forEach(function (s, i) { if (s && s.offsetTop <= y) cur = i });
    links.forEach(function (a, i) { a.classList.toggle('active', i === cur) });
    var home = document.querySelector('.menu a[href="index.html"]');
    if (home) home.classList.toggle('active', cur === -1);
  }, { passive: true });
})();
