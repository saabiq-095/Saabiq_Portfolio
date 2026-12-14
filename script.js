
(function () {
  var routes = ['home', 'about', 'projects', 'experience', 'contact'];
  var root = document.documentElement;
  var views = Array.prototype.slice.call(document.querySelectorAll('.view'));
  var links = Array.prototype.slice.call(document.querySelectorAll('#nav a'));
  var header = document.querySelector('header.site');
  var menuBtn = document.getElementById('menu');

  // Fill these in to show GitHub, LinkedIn and per-project code links.
  var LINKS = { github: '', linkedin: '' };
  var REPOS = { portfolio: '', showroom: '', payroll: '' };

  function route(first) {
    var r = location.hash.slice(1);
    if (routes.indexOf(r) === -1) r = 'home';
    views.forEach(function (v) { v.hidden = v.getAttribute('data-view') !== r; });
    links.forEach(function (a) {
      if (a.getAttribute('data-route') === r) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    header.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    if (!first) window.scrollTo({ top: 0, behavior: 'instant' });
  }
  window.addEventListener('hashchange', function () { route(false); });
  route(true);

  menuBtn.addEventListener('click', function () {
    var open = header.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  // theme
  var sys = window.matchMedia('(prefers-color-scheme: dark)');
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') root.setAttribute('data-theme', saved);
  } catch (e) {}
  document.getElementById('theme').addEventListener('click', function () {
    var cur = root.getAttribute('data-theme') || (sys.matches ? 'dark' : 'light');
    var next = cur === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // project filters
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip-filter'));
  var projs = Array.prototype.slice.call(document.querySelectorAll('.proj'));
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      var f = c.getAttribute('data-f');
      chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
      projs.forEach(function (p) {
        var tags = p.getAttribute('data-tags').split(' ');
        p.hidden = !(f === 'all' || tags.indexOf(f) !== -1);
      });
    });
  });

  // copy buttons
  var toast = document.getElementById('toast');
  var timer;
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove('show'); }, 2400);
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (b) {
    b.addEventListener('click', function () {
      var el = document.getElementById(b.getAttribute('data-copy'));
      var text = b.getAttribute('data-value') || el.textContent.trim();
      function fallback() {
        var r = document.createRange();
        r.selectNodeContents(el);
        var s = window.getSelection();
        s.removeAllRanges();
        s.addRange(r);
        say('Selected. Press Ctrl+C or Cmd+C to copy.');
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { say('Copied'); }, fallback);
      } else { fallback(); }
    });
  });

  // optional links
  var box = document.getElementById('extra-links');
  [['GitHub', LINKS.github], ['LinkedIn', LINKS.linkedin]].forEach(function (p) {
    if (!p[1]) return;
    var a = document.createElement('a');
    a.href = p[1]; a.textContent = p[0] + ' ↗'; a.className = 'btn btn-ghost';
    a.target = '_blank'; a.rel = 'noopener';
    box.appendChild(a);
  });
  box.hidden = !box.children.length;
  Array.prototype.forEach.call(document.querySelectorAll('[data-repo]'), function (el) {
    var u = REPOS[el.getAttribute('data-repo')];
    if (!u) { el.hidden = true; return; }
    var a = document.createElement('a');
    a.href = u; a.textContent = 'View code ↗'; a.className = 'btn btn-ghost btn-sm';
    a.target = '_blank'; a.rel = 'noopener';
    el.appendChild(a);
  });
})();
