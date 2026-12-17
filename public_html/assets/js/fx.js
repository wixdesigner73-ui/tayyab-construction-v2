/* Progressive-enhancement animations only. All content, links, forms, menus and SEO live in the HTML;
   with JavaScript off the page is complete and identical, just without motion. */
(function () {
  'use strict';
  function start() {
  var d = document, de = d.documentElement, w = window;
  var reduce = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = w.matchMedia && w.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var raf = w.requestAnimationFrame || function (f) { return setTimeout(f, 16); };

  /* scroll progress bar */
  var bar = d.querySelector('.sbar i');
  function progress() {
    var h = de.scrollHeight - w.innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, w.pageYOffset / h) : 0) + ')';
  }

  de.classList.add('fx');

  var inView = function (el) { var r = el.getBoundingClientRect(); return r.top < w.innerHeight * 0.95 && r.bottom > 0; };
  var hasIO = 'IntersectionObserver' in w;

  /* fade-up reveal + word-by-word headings + image zoom, triggered on entering the viewport */
  var revealSel = '.sec-head,.scard,.kcard,.wcard,.wimg,.tcard,.pp,.bcard,.steps li,.sd-block,.scope2>*,.faq-s-copy,.cta-box,.stat-band-in,.about-h-copy,.about-h-img,.cat-copy';
  var zoomSel = '.pp-img img,.about-fig img,.sd-hero-img img,.kcard-img img';
  var wordSel = '.sec-head h2,.cta-box h2,.about-h-copy h2';

  if (!reduce && hasIO) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    var off = function (sel) { return $$(sel).filter(function (el) { return !inView(el); }); }; /* read pass first, then write: avoids layout thrash */
    var rv = off(revealSel), zm = off(zoomSel), wd = off(wordSel), st = off('.stat-n');
    rv.forEach(function (el) { el.classList.add('fx-r'); io.observe(el); });
    zm.forEach(function (el) { el.classList.add('fx-z'); io.observe(el); });

    wd.forEach(function (h) {
      if (h.children.length) return;
      var words = h.textContent.trim().split(/\s+/); if (words.length < 2) return;
      h.setAttribute('aria-label', h.textContent.trim());
      h.textContent = '';
      words.forEach(function (t, i) {
        var o = d.createElement('span'), n = d.createElement('span');
        o.className = 'wd'; o.setAttribute('aria-hidden', 'true'); n.textContent = t; n.style.setProperty('--i', i);
        o.appendChild(n); h.appendChild(o); if (i < words.length - 1) h.appendChild(d.createTextNode(' '));
      });
      h.classList.add('fx-w'); io.observe(h);
    });

    /* count-up for the stat numbers (real values are already in the HTML) */
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; cio.unobserve(e.target);
        var el = e.target, to = parseInt(el.getAttribute('data-to'), 10), t0 = null, dur = 1600;
        (function step(t) {
          if (t0 === null) t0 = t; var k = Math.min(1, (t - t0) / dur);
          el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + el.getAttribute('data-sfx');
          if (k < 1) raf(step);
        })(performance.now());
      });
    }, { threshold: 0.4 });
    var sw = st.map(function (el) { return el.offsetWidth; });
    st.forEach(function (el, i) {
      var m = el.textContent.trim().match(/^(\d+)(\D*)$/), n = m ? parseInt(m[1], 10) : NaN;
      if (isNaN(n)) return;
      el.style.display = 'inline-block'; el.style.minWidth = sw[i] + 'px';
      el.setAttribute('data-to', n); el.setAttribute('data-sfx', m[2]); el.textContent = '0' + m[2]; cio.observe(el);
    });
  }

  /* parallax on hero / page-hero backgrounds */
  var px = reduce ? [] : $$('.hero-bg,.phero-bg');
  function parallax() {
    px.forEach(function (el) {
      var p = el.parentElement.getBoundingClientRect(); if (p.bottom < 0 || p.top > w.innerHeight) return;
      var y = Math.max(0, -p.top) * 0.18;
      el.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0) scale(1.06)';
    });
  }

  var tick = false;
  function onScroll() { if (tick) return; tick = true; raf(function () { tick = false; progress(); parallax(); }); }
  w.addEventListener('scroll', onScroll, { passive: true }); w.addEventListener('resize', onScroll);
  progress();

  /* magic cursor + magnetic buttons (mouse devices only) */
  if (fine && !reduce) {
    var c = d.createElement('div'); c.className = 'cursor'; c.setAttribute('aria-hidden', 'true'); c.innerHTML = '<i></i>'; d.body.appendChild(c);
    var x = -100, y = -100, cx = -100, cy = -100;
    (function loop() { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; c.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)'; raf(loop); })();
    var btns = $$('.btn');
    w.addEventListener('mousemove', function (e) {
      x = e.clientX; y = e.clientY; c.classList.add('on');
      btns.forEach(function (b) {
        var r = b.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        var near = Math.hypot(dx, dy) < Math.max(r.width, 90) * 0.75;
        b.style.transform = near ? 'translate(' + (dx * 0.22).toFixed(1) + 'px,' + (dy * 0.3).toFixed(1) + 'px)' : '';
      });
    }, { passive: true });
    w.addEventListener('mouseover', function (e) { c.classList.toggle('big', !!(e.target.closest && e.target.closest('a,button,input,select,textarea,summary'))); }, { passive: true });
    de.addEventListener('mouseleave', function () { c.classList.remove('on'); });
    w.addEventListener('mousedown', function () { c.classList.add('press'); });
    w.addEventListener('mouseup', function () { c.classList.remove('press'); });
  }
  }
  /* footer accordions: collapsed on phones, always open on desktop (runs immediately, footer is below the fold) */
  var fa = Array.prototype.slice.call(document.querySelectorAll('.ftr-acc'));
  if (fa.length && window.matchMedia) {
    var mq = window.matchMedia('(max-width: 767px)');
    var sync = function () { fa.forEach(function (a) { a.open = !mq.matches; }); };
    sync();
    if (mq.addEventListener) mq.addEventListener('change', sync);
  }
  var go = function () { if (window.requestIdleCallback) window.requestIdleCallback(start, { timeout: 300 }); else setTimeout(start, 200); };
  if (document.readyState === 'complete') go(); else window.addEventListener('load', go);
})();
