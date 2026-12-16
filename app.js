(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* reveal on scroll */
  var items = [].slice.call(document.querySelectorAll('.rv'));
  if (!('IntersectionObserver' in window) || reduce) {
    root.classList.add('reveal-all');
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 4, 3) * 60 + 'ms';
      io.observe(el);
    });
  }

  /* sticky header state */
  var top = document.querySelector('.top');
  var onScroll = function () {
    if (window.scrollY > 12) top.classList.add('stuck'); else top.classList.remove('stuck');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* mobile sheet */
  var btn = document.getElementById('menuBtn');
  var sheet = document.getElementById('sheet');
  if (btn && sheet) {
    btn.addEventListener('click', function () {
      var open = sheet.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    sheet.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        sheet.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* scrollspy */
  var navLinks = [].slice.call(document.querySelectorAll('nav.main a'));
  var targets = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window && targets.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach(function (t) { spy.observe(t); });
  }

  /* certificate lightbox */
  var tiles = [].slice.call(document.querySelectorAll('.tile[data-src]'));
  var lb = document.getElementById('lb');
  var lbImg = document.getElementById('lbImg');
  var lbTitle = document.getElementById('lbTitle');
  var lbMeta = document.getElementById('lbMeta');
  var lbWho = document.getElementById('lbWho');
  var lbLang = document.getElementById('lbLang');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');
  var lbClose = document.getElementById('lbClose');
  var idx = 0, showingAr = false, lastFocus = null;

  function paint() {
    var t = tiles[idx];
    if (!t) return;
    var ar = t.getAttribute('data-ar');
    var src = showingAr && ar ? ar : t.getAttribute('data-src');
    lbImg.src = src;
    document.getElementById('lbOpen').href = src;
    lbImg.alt = t.getAttribute('data-title') + ', ' + t.getAttribute('data-issuer');
    lbTitle.textContent = t.getAttribute('data-title');
    lbMeta.textContent = t.getAttribute('data-issuer') + ' · ' + t.getAttribute('data-date');
    lbWho.textContent = (idx + 1) + ' of ' + tiles.length;
    if (ar) {
      lbLang.hidden = false;
      lbLang.textContent = showingAr ? 'English' : 'Arabic';
      lbLang.setAttribute('aria-pressed', showingAr ? 'true' : 'false');
    } else {
      lbLang.hidden = true;
      lbLang.setAttribute('aria-pressed', 'false');
    }
  }

  function open(i) {
    idx = i; showingAr = false; lastFocus = document.activeElement;
    paint();
    lb.hidden = false;
    requestAnimationFrame(function () { lb.classList.add('open'); });
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function close() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(function () { lb.hidden = true; }, 260);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function step(d) {
    idx = (idx + d + tiles.length) % tiles.length;
    showingAr = false;
    paint();
  }

  tiles.forEach(function (t, i) {
    t.addEventListener('click', function () { open(i); });
  });
  lbClose.addEventListener('click', close);
  lbPrev.addEventListener('click', function () { step(-1); });
  lbNext.addEventListener('click', function () { step(1); });
  lbLang.addEventListener('click', function () { showingAr = !showingAr; paint(); });
  lb.addEventListener('click', function (e) {
    if (e.target === lb || e.target.classList.contains('lb-stage')) close();
  });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  /* current year guard for the footer */
  var yr = new Date().getFullYear();
  if (yr > 2026) {
    var f = document.querySelector('footer .mono');
    if (f) f.textContent = f.textContent.replace('2026', String(yr));
  }
})();
