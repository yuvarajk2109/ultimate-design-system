// Sidebar: collapses to a rail when inline, slides in and out when it is an off-canvas panel.
// A button with data-yk21w-sidebar-toggle="<sidebar id>" controls it. The CSS says which mode applies
// through the --yk21w-sidebar-mode property, so the behaviour never measures the screen.
(function () {
  var KEY = 'yk21w-sidebar-collapsed';
  var bound = false;

  function mode(sidebar) {
    return getComputedStyle(sidebar).getPropertyValue('--yk21w-sidebar-mode').trim() || 'inline';
  }

  function sidebarFor(button) {
    var id = button.getAttribute('data-yk21w-sidebar-toggle');
    if (id) return document.getElementById(id);
    var app = button.closest('.yk21w-app');
    return app ? app.querySelector(':scope > .yk21w-sidebar') : null;
  }

  function sync(sidebar) {
    var overlay = mode(sidebar) === 'overlay';
    var expanded = overlay ? sidebar.hasAttribute('data-open') : !sidebar.hasAttribute('data-collapsed');
    var label = overlay ? (expanded ? 'Close navigation' : 'Open navigation') : expanded ? 'Collapse sidebar' : 'Expand sidebar';
    document.querySelectorAll('[data-yk21w-sidebar-toggle]').forEach(function (b) {
      if (sidebarFor(b) !== sidebar) return;
      b.setAttribute('aria-expanded', String(expanded));
      b.setAttribute('aria-label', label);
      var tip = b.parentElement.querySelector('.yk21w-tooltip-content');
      if (tip) tip.textContent = label;
    });
  }

  function close(sidebar) {
    sidebar.removeAttribute('data-open');
    sync(sidebar);
  }

  function toggle(sidebar) {
    if (mode(sidebar) === 'overlay') {
      sidebar.toggleAttribute('data-open');
    } else {
      sidebar.toggleAttribute('data-collapsed');
      window.yk21w.store.set(KEY, sidebar.hasAttribute('data-collapsed') ? '1' : '0');
    }
    sync(sidebar);
  }

  window.yk21w.sidebar = { toggle: toggle, close: close };

  window.yk21w.register('sidebar', function (root) {
    root.querySelectorAll('.yk21w-sidebar').forEach(function (s) {
      if (s.hasAttribute('data-yk21w-remember') && window.yk21w.store.get(KEY) === '1') s.setAttribute('data-collapsed', '');
      sync(s);
      // The sidebar switches between rail and drawer as its shell resizes; keep the button label in step.
      var app = s.closest('.yk21w-app');
      if (app && !app._yk21wWatched) {
        app._yk21wWatched = true;
        var last = mode(s);
        new ResizeObserver(function () {
          var now = mode(s);
          if (now === last) return;
          last = now;
          s.removeAttribute('data-open');
          sync(s);
        }).observe(app);
      }
    });
    if (bound) return;
    bound = true;

    document.addEventListener('click', function (e) {
      var button = e.target.closest('[data-yk21w-sidebar-toggle]');
      if (button) {
        var s = sidebarFor(button);
        if (s) toggle(s);
        return;
      }
      var backdrop = e.target.closest('.yk21w-app-backdrop');
      if (backdrop) {
        var open = backdrop.parentElement.querySelector(':scope > .yk21w-sidebar[data-open]');
        if (open) close(open);
        return;
      }
      var item = e.target.closest('.yk21w-sidebar a[href]');
      if (item) {
        var side = item.closest('.yk21w-sidebar');
        if (side && mode(side) === 'overlay') close(side);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      document.querySelectorAll('.yk21w-sidebar[data-open]').forEach(close);
    });
  });
})();
