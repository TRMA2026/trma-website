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
