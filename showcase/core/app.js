// Showcase shell: renders the app frame, routes #/<mode>/<page>, filters search and switches theme and mode.
(function () {
  var S = window.Showcase;
  var icon = S.icon;
  var THEME_KEY = 'yk21w-showcase-theme';
  var MODE_KEY = 'yk21w-showcase-mode';
  var state = { mode: 'design', page: '', query: '' };

  var bySection = {};
  S.sections.forEach(function (sec) {
    bySection[sec.id] = S.pages
      .filter(function (p) { return p.section === sec.id; })
      .sort(function (a, b) { return a.title.localeCompare(b.title); });
  });

  function href(pageId, mode) {
    return '#/' + (mode || state.mode) + '/' + (pageId || '');
  }

  function find(id) {
    return S.pages.filter(function (p) { return p.id === id; })[0];
  }

  function matches(page, q) {
    if (!q) return true;
    var hay = (page.title + ' ' + (page.keywords || '') + ' ' + (page.kind || '')).toLowerCase();
    return q.toLowerCase().split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  // ---- Shell ----
  function shell() {
    var modeToggles = S.modes
      .map(function (m) {
        return (
          '<label class="yk21w-toggle"><input type="radio" name="sc-mode" value="' + m.id + '"' +
          (m.id === state.mode ? ' checked' : '') + '>' + m.title + '</label>'
        );
      })
      .join('');

    var nav = '<div class="yk21w-sidebar-group">' + navItem({ id: '', title: 'Home', icon: 'home' }) + '</div>';
    S.sections.forEach(function (sec) {
      nav +=
        '<div class="yk21w-sidebar-group" data-section="' + sec.id + '">' +
        '<h2 class="yk21w-sidebar-group-title">' + sec.title + '</h2>' +
        bySection[sec.id].map(navItem).join('') +
        '</div>';
    });

    document.body.insertAdjacentHTML(
      'afterbegin',
      '<div class="yk21w-app">' +
        '<header class="yk21w-header">' +
        S.iconButton('menu', 'Collapse sidebar', { place: 'bottom', wrap: 'yk21w-header-menu', attrs: 'data-yk21w-sidebar-toggle="sc-sidebar" aria-controls="sc-sidebar"' }) +
        '<a class="yk21w-header-brand" href="#/" data-home>yk21-web</a>' +
        '<div class="yk21w-header-actions">' +
        '<div class="yk21w-search sc-header-search"><div class="yk21w-search-field">' + icon('search') +
        '<input class="yk21w-input" type="search" id="sc-search" placeholder="Search" aria-label="Search the showcase" autocomplete="off">' +
        '</div></div>' +
        S.iconButton('moon', 'Switch to dark mode', { place: 'bottom', attrs: 'id="sc-theme"' }) +
        '</div>' +
        '</header>' +
        '<aside class="yk21w-sidebar" id="sc-sidebar" data-yk21w-remember aria-label="Showcase navigation">' +
        '<div class="yk21w-sidebar-header yk21w-sidebar-hide-collapsed"><fieldset class="yk21w-toggle-group sc-mode" aria-label="Mode">' + modeToggles + '</fieldset></div>' +
        '<nav class="yk21w-sidebar-content" id="sc-nav">' + nav + '</nav>' +
        '</aside>' +
        '<div class="yk21w-app-backdrop"></div>' +
        '<main class="yk21w-app-main" id="sc-main" tabindex="-1"></main>' +
        '</div>' +
        commandPalette()
    );
  }

  // Ctrl or Cmd with K opens a palette of every page.
  function commandPalette() {
    var opts = '';
    S.sections.forEach(function (sec) {
      opts += '<li class="yk21w-listbox-group-label" role="presentation" data-group-label>' + sec.title + '</li>';
      bySection[sec.id].forEach(function (p) {
        opts +=
          '<li class="yk21w-option" role="option" data-page-option="' + p.id + '" data-keywords="' + S.escape((p.keywords || '') + ' ' + sec.title) + '">' +
          icon(p.icon || 'layout') + p.title + (p.kind ? '<span class="yk21w-option-hint">' + p.kind + '</span>' : '') + '</li>';
      });
    });
    return (
      '<dialog class="yk21w-dialog yk21w-command" id="sc-cmd" data-yk21w-command data-shortcut="k" aria-label="Go to page">' +
      '<div class="yk21w-command-search">' + icon('search') +
      '<input class="yk21w-input" role="combobox" aria-expanded="true" aria-controls="sc-cmd-list" aria-autocomplete="list" autocomplete="off" placeholder="Go to a token, component or layout" aria-label="Search pages"></div>' +
      '<ul class="yk21w-listbox" id="sc-cmd-list" role="listbox" aria-label="Pages">' + opts + '</ul>' +
      '<div class="yk21w-command-footer"><span><kbd class="yk21w-kbd">Enter</kbd>Open</span><span><kbd class="yk21w-kbd">Esc</kbd>Close</span></div>' +
      '</dialog>'
    );
  }

  function navItem(p) {
    return (
      '<span class="yk21w-tooltip yk21w-tooltip-end" data-page="' + p.id + '">' +
      '<a class="yk21w-sidebar-item" href="' + href(p.id) + '" data-page-link="' + p.id + '">' +
      icon(p.icon || 'layout') + '<span class="yk21w-sidebar-label">' + p.title + '</span></a>' +
      '<span class="yk21w-tooltip-content" role="tooltip">' + p.title + '</span></span>'
    );
  }

  function syncNav() {
    document.querySelectorAll('[data-page-link]').forEach(function (a) {
      var id = a.getAttribute('data-page-link');
      a.setAttribute('href', href(id));
      if (id === state.page) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.querySelector('[data-home]').setAttribute('href', href(''));
    document.querySelectorAll('input[name="sc-mode"]').forEach(function (r) {
      r.checked = r.value === state.mode;
    });
    var q = state.query;
    document.querySelectorAll('#sc-nav [data-page]').forEach(function (el) {
      var p = find(el.getAttribute('data-page'));
      el.hidden = !!p && !matches(p, q);
    });
    document.querySelectorAll('#sc-nav [data-section]').forEach(function (g) {
      g.hidden = !g.querySelector('[data-page]:not([hidden])');
    });
  }

  // ---- Pages ----
  function renderHome(main) {
    var q = state.query;
    var html =
      '<div class="yk21w-page yk21w-page-wide sc-page">' +
      '<h1>yk21-web Design System</h1>' +
      '<div class="yk21w-input-group sc-home-search">' + icon('search') +
      '<input class="yk21w-input yk21w-input-lg" type="search" id="sc-home-search" placeholder="Search tokens, components and layouts" aria-label="Search" autocomplete="off" value="' + S.escape(q) + '"></div>';
    var any = false;
    S.sections.forEach(function (sec) {
      var list = bySection[sec.id].filter(function (p) { return matches(p, q); });
      if (!list.length) return;
      any = true;
      html +=
        '<section class="sc-block"><h2>' + sec.title + '</h2><div class="yk21w-grid yk21w-grid-sm">' +
        list
          .map(function (p) {
            return (
              '<a class="yk21w-card yk21w-card-interactive sc-home-card" href="' + href(p.id) + '">' +
              '<span class="sc-home-card-icon">' + icon(p.icon || 'layout') + '</span>' +
              '<span class="sc-home-card-title">' + p.title + '</span>' +
              (p.kind ? '<span class="yk21w-text-xs yk21w-muted">' + p.kind + '</span>' : '') +
              '</a>'
            );
          })
          .join('') +
        '</div></section>';
    });
    if (!any) {
      html +=
        '<div class="yk21w-empty"><div class="yk21w-empty-icon">' + icon('search') + '</div>' +
        '<h2>Nothing Matches</h2><p>Try a shorter search, or browse the sidebar.</p></div>';
    }
    main.innerHTML = html + '</div>';
    var input = main.querySelector('#sc-home-search');
    input.addEventListener('input', function () {
      setQuery(input.value, true);
    });
  }

  function codePanel(page, block) {
    if (state.mode === 'design') return '';
    var set = (S.snippets[state.mode] || {})[page.id] || {};
    var code = set[block.id];
    var name = state.mode === 'angular' ? 'Angular' : 'Vue';
    // CSS pages have no framework component: the usage is the markup itself.
    if (!code && page.kind === 'CSS') code = { lang: 'html', code: S.markup(block.html) };
    if (!code || (typeof code === 'object' && !code.code)) return '';
    if (typeof code === 'object' && code.lang === 'html') name = 'HTML';
    var lang = typeof code === 'object' ? code.lang : state.mode;
    var text = typeof code === 'object' ? code.code : code;
    return (
      '<figure class="yk21w-code" data-yk21w-code data-lang="' + lang + '"><div class="yk21w-code-header">' + icon('code') +
      '<span class="yk21w-code-title">' + name + '</span>' +
      S.iconButton('copy', 'Copy code', { size: 'yk21w-button-sm', attrs: 'data-yk21w-code-copy' }) +
      '</div><pre><code>' + S.escape(text) + '</code></pre></figure>'
    );
  }

  function renderPage(main, page) {
    var notes = state.mode === 'design' ? S.notes[page.id] : null;
    var html = '<div class="yk21w-page yk21w-page-wide sc-page"><h1>' + page.title + '</h1>';
    (page.blocks || []).forEach(function (b) {
      html +=
        '<section class="sc-block" id="' + page.id + '-' + b.id + '">' +
        (b.title ? '<h2>' + b.title + '</h2>' : '') +
        '<div class="sc-preview' + (b.plain ? ' sc-preview-plain' : '') + (b.stack ? ' sc-preview-stack' : '') + (b.center ? ' sc-preview-center' : '') + '">' + b.html + '</div>' +
        codePanel(page, b) +
        '</section>';
    });
    if (notes && notes.length) {
      html += '<section class="sc-block"><h2>Usage</h2><ul class="sc-notes">' +
        notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul></section>';
    }
    main.innerHTML = html + '</div>';
    if (page.mount) page.mount(main);
  }

  function render() {
    var main = document.getElementById('sc-main');
    var page = find(state.page);
    if (page) renderPage(main, page);
    else renderHome(main);
    document.title = (page ? page.title + ' ' : '') + 'yk21-web Design System';
    main.scrollTop = 0;
    window.yk21w.init(main);
    syncNav();
  }

  // ---- Routing, search, theme and mode ----
  function parse() {
    var parts = location.hash.replace(/^#\/?/, '').split('/');
    var mode = parts[0];
    if (!S.modes.some(function (m) { return m.id === mode; })) {
      mode = window.yk21w.store.get(MODE_KEY) || 'design';
      parts = [mode].concat(parts.filter(Boolean));
    }
    state.mode = mode;
    state.page = parts[1] || '';
    window.yk21w.store.set(MODE_KEY, mode);
  }

  function setQuery(q, fromHome) {
    state.query = q;
    var header = document.getElementById('sc-search');
    if (header.value !== q) header.value = q;
    if (state.page && !fromHome) {
      location.hash = href('');
      return;
    }
    if (fromHome) {
      syncNav();
      var main = document.getElementById('sc-main');
      var input = main.querySelector('#sc-home-search');
      var pos = input.selectionStart;
      renderHome(main);
      var again = main.querySelector('#sc-home-search');
      again.focus();
      again.setSelectionRange(pos, pos);
    } else {
      render();
    }
  }

  function currentTheme() {
    var set = document.documentElement.getAttribute('data-theme');
    if (set) return set;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function syncThemeButton() {
    var dark = currentTheme() === 'dark';
    var btn = document.getElementById('sc-theme');
    var label = dark ? 'Switch to light mode' : 'Switch to dark mode';
    btn.setAttribute('aria-label', label);
    btn.innerHTML = icon(dark ? 'sun' : 'moon');
    btn.nextElementSibling.textContent = label;
  }

  S.keepDemoLinks(window.yk21w.toast);
  shell();
  parse();
  render();
  syncThemeButton();

  window.addEventListener('hashchange', function () {
    parse();
    render();
  });

  document.getElementById('sc-search').addEventListener('input', function (e) {
    setQuery(e.target.value, false);
  });
  document.getElementById('sc-search').addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var first = S.pages.filter(function (p) { return matches(p, state.query); })[0];
    if (first) location.hash = href(first.id);
  });

  document.getElementById('sc-theme').addEventListener('click', function () {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    window.yk21w.store.set(THEME_KEY, next);
    syncThemeButton();
    var page = find(state.page);
    if (page && page.onTheme) page.onTheme(document.getElementById('sc-main'));
  });

  document.getElementById('sc-cmd').addEventListener('yk21w-command', function (e) {
    var opt = e.target.closest('[data-page-option]');
    if (opt) location.hash = href(opt.getAttribute('data-page-option'));
  });

  document.querySelector('.sc-mode').addEventListener('change', function (e) {
    location.hash = href(state.page, e.target.value);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) {
      e.preventDefault();
      document.getElementById('sc-search').focus();
    }
  });
})();
