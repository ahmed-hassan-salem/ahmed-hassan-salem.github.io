(function () {
  var root = document.documentElement;
  var dict = window.I18N || {};

  function t(key) {
    var lang = root.lang === 'ar' ? 'ar' : 'en';
    return (dict[lang] && dict[lang][key]) || (dict.en && dict.en[key]) || '';
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function pick(v) {
    if (!v) return '';
    if (typeof v === 'string') return v;
    return v[root.lang] || v.en || '';
  }

  function storeLink(href, label, sub) {
    var a = el('a', 'store');
    a.href = href; a.target = '_blank'; a.rel = 'noopener';
    a.appendChild(el('small', '', sub));
    a.appendChild(el('span', '', label));
    return a;
  }

  function renderApps() {
    var grid = document.getElementById('appsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    var apps = window.APPS || [];

    if (!apps.length) {
      var c = el('div', 'app-card soon');
      var ic = el('div', 'app-icon placeholder', '📱');
      c.appendChild(ic);
      c.appendChild(el('h3', '', t('apps.soonTitle')));
      c.appendChild(el('p', '', t('apps.soonText')));
      grid.appendChild(c);
      return;
    }

    apps.forEach(function (app) {
      var card = el('article', 'app-card');
      var head = el('div', 'app-head');
      if (app.icon) {
        var img = el('img', 'app-icon');
        img.src = app.icon; img.alt = ''; img.loading = 'lazy'; img.width = 64; img.height = 64;
        head.appendChild(img);
      } else {
        head.appendChild(el('div', 'app-icon placeholder', (pick(app.name) || '?').charAt(0)));
      }
      head.appendChild(el('h3', '', pick(app.name)));
      card.appendChild(head);
      if (app.desc) card.appendChild(el('p', '', pick(app.desc)));
      if (app.tech && app.tech.length) {
        var ul = el('ul', 'chips small');
        app.tech.forEach(function (x) { ul.appendChild(el('li', '', x)); });
        card.appendChild(ul);
      }
      var links = el('div', 'stores');
      if (app.playStore) links.appendChild(storeLink(app.playStore, 'Google Play', 'GET IT ON'));
      if (app.appStore) links.appendChild(storeLink(app.appStore, 'App Store', 'Download on the'));
      if (app.github) {
        var g = el('a', 'text-link', t('apps.github'));
        g.href = app.github; g.target = '_blank'; g.rel = 'noopener';
        links.appendChild(g);
      }
      if (links.children.length) card.appendChild(links);
      grid.appendChild(card);
    });
  }

  function applyLang(lang) {
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (n) {
      var v = t(n.getAttribute('data-i18n'));
      if (v) n.textContent = v;
    });
    document.title = t('meta.title');
    var btn = document.getElementById('langToggle');
    btn.textContent = t('lang.switch');
    btn.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    renderApps();
  }

  document.getElementById('langToggle').addEventListener('click', function () {
    var next = root.lang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('lang', next);
    applyLang(next);
  });

  document.getElementById('themeToggle').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  // "Download CV" opens the print dialog; the print stylesheet turns the page into a clean CV.
  document.getElementById('cvBtn').addEventListener('click', function () { window.print(); });

  var yt = (window.SITE || {}).youtube;
  if (yt) {
    ['youtubeLink', 'youtubeBtn'].forEach(function (id) {
      var a = document.getElementById(id);
      if (a) { a.href = yt; a.hidden = false; }
    });
  }

  document.getElementById('year').textContent = new Date().getFullYear();

  applyLang(root.lang === 'ar' ? 'ar' : 'en');
})();
