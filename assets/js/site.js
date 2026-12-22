(function () {
  var all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  // Menu
  var toggle = document.querySelector('.nav-toggle'), nav = document.getElementById('site-nav');
  toggle.addEventListener('click', function () {
    toggle.setAttribute('aria-expanded', nav.classList.toggle('open'));
  });
  function closeMenus() {
    all('.nav-item.open').forEach(function (i) {
      i.classList.remove('open');
      i.querySelector('.nav-link').setAttribute('aria-expanded', 'false');
    });
  }
  all('.has-menu > .nav-link').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = b.parentElement.classList.contains('open');
      closeMenus();
      if (!open) { b.parentElement.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });
  document.addEventListener('click', closeMenus);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenus(); });
  // Conference photo slideshow
  all('.slides').forEach(function (box) {
    var stage = box.querySelector('.slides-stage'), slides = all('.slide', stage);
    if (slides.length < 2) return;
    // Home page photos keep the order in home_photos.yml. Elsewhere the first stays first and the rest mix.
    for (var i = box.closest('.hero') ? 0 : slides.length - 1; i > 1; i--) {
      var j = 1 + Math.floor(Math.random() * i), t = slides[i];
      slides[i] = slides[j]; slides[j] = t;
    }
    var at = 0, hover = false;
    // Home page headlines change along with the photos
    var hero = box.closest('.hero'), heads = hero ? all('.heads p', hero) : [], head = 0;
    function turn(d) {
      if (heads.length < 2) return;
      heads[head].classList.remove('on');
      head = (head + d + heads.length) % heads.length;
      heads[head].classList.add('on');
    }
    var paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var pauseBtn = box.querySelector('[data-pause]');
    function load(n) { var im = slides[(n + slides.length) % slides.length].querySelector('img'); im.loading = 'eager'; }
    function show(n) {
      slides[at].classList.remove('on');
      at = (n + slides.length) % slides.length;
      slides[at].classList.add('on');
      load(at + 1);
    }
    function mark() {
      box.classList.toggle('paused', paused);
      pauseBtn.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    }
    pauseBtn.addEventListener('click', function () { paused = !paused; mark(); });
    all('[data-go]', box).forEach(function (b) {
      b.addEventListener('click', function () { show(at + Number(b.dataset.go)); turn(Number(b.dataset.go)); paused = true; mark(); });
    });
    [box].concat(all('.heads', hero || box)).forEach(function (el) {
      el.addEventListener('mouseenter', function () { hover = true; });
      el.addEventListener('mouseleave', function () { hover = false; });
    });
    // Skip a photo that fails to load
    slides.forEach(function (s) {
      s.querySelector('img').addEventListener('error', function () {
        var k = slides.indexOf(s);
        if (k < 0 || slides.length < 2) return;
        if (k === at) show(at + 1);
        var cur = slides[at]; slides.splice(k, 1); at = slides.indexOf(cur);
      });
    });
    load(1); mark(); box.classList.add('ready');
    setInterval(function () { if (!paused && !hover && !document.hidden) { show(at + 1); turn(1); } }, 6000);
  });
  // Industry picker (without JavaScript every industry simply shows in full)
  var picker = document.querySelector('.picker');
  if (!picker) return;
  picker.classList.add('ready');
  var tabs = all('[role=tab]', picker);
  function pick(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t, n) {
    t.addEventListener('click', function () { pick(t); });
    t.addEventListener('keydown', function (e) {
      var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      var next = tabs[(n + d + tabs.length) % tabs.length];
      pick(next); next.focus();
    });
  });
  pick(tabs[0]);
})();
