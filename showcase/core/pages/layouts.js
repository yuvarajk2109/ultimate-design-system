// Layout pages. Frames can be dragged narrower to watch each layout adapt.
(function () {
  var S = window.Showcase;
  var i = S.icon;
  var resizeHint = '<p class="yk21w-muted yk21w-text-xs sc-hint">Drag the bottom right corner of the frame to resize it.</p>';

  function miniApp(id) {
    return (
      '<div class="yk21w-app">' +
      '<header class="yk21w-header">' +
      S.iconButton('menu', 'Collapse sidebar', { place: 'bottom', wrap: 'yk21w-header-menu', attrs: 'data-yk21w-sidebar-toggle="' + id + '" aria-controls="' + id + '"' }) +
      '<a class="yk21w-header-brand" href="#">Acme</a>' +
      '<nav class="yk21w-header-nav"><a class="yk21w-header-link" href="#" aria-current="page">Overview</a><a class="yk21w-header-link" href="#">Reports</a><a class="yk21w-header-link" href="#">Billing</a></nav>' +
      '<div class="yk21w-header-actions">' + S.iconButton('bell', 'Notifications', { place: 'bottom' }) + '</div>' +
      '</header>' +
      '<aside class="yk21w-sidebar" id="' + id + '" aria-label="Demo navigation"><nav class="yk21w-sidebar-content"><div class="yk21w-sidebar-group">' +
      [['home', 'Dashboard'], ['folder', 'Projects'], ['users', 'Team'], ['settings', 'Settings']]
        .map(function (n, k) {
          return '<span class="yk21w-tooltip yk21w-tooltip-end"><a class="yk21w-sidebar-item" href="#"' + (k === 0 ? ' aria-current="page"' : '') + '>' + i(n[0] === 'users' ? 'user' : n[0]) + '<span class="yk21w-sidebar-label">' + n[1] + '</span></a><span class="yk21w-tooltip-content" role="tooltip">' + n[1] + '</span></span>';
        })
        .join('') +
      '</div></nav></aside>' +
      '<div class="yk21w-app-backdrop"></div>' +
      '<main class="yk21w-app-main"><div class="yk21w-page"><div class="yk21w-grid"><div class="sc-box">Content</div><div class="sc-box">Content</div><div class="sc-box">Content</div></div></div></main>' +
      '</div>'
    );
  }

  S.add({
    id: 'app-shell',
    section: 'layouts',
    title: 'App Shell',
    icon: 'layout',
    kind: 'CSS',
    keywords: 'app shell frame layout page structure',
    blocks: [{ id: 'default', title: 'Header, Sidebar and Content', plain: true, stack: true, html: resizeHint + '<div class="sc-frame">' + miniApp('sc-demo-side-1') + '</div>' }],
  });

  S.add({
    id: 'footer',
    section: 'layouts',
    title: 'Footer',
    icon: 'layout',
    kind: 'CSS',
    keywords: 'footer bottom links copyright',
    blocks: [
      {
        id: 'columns',
        title: 'Columns',
        plain: true,
        stack: true,
        html:
          resizeHint +
          '<div class="sc-frame"><footer class="yk21w-footer"><div class="yk21w-footer-columns">' +
          [['Product', ['Features', 'Pricing', 'Changelog']], ['Company', ['About', 'Careers', 'Press']], ['Support', ['Help centre', 'Contact', 'Status']]]
            .map(function (c) { return '<div class="yk21w-footer-column"><h3>' + c[0] + '</h3>' + c[1].map(function (l) { return '<a href="#">' + l + '</a>'; }).join('') + '</div>'; })
            .join('') +
          '</div><div class="yk21w-footer-bottom"><span>Acme Limited</span><span>Privacy and terms</span></div></footer></div>',
      },
    ],
  });

  S.add({
    id: 'grid',
    section: 'layouts',
    title: 'Grid',
    icon: 'grid',
    kind: 'CSS',
    keywords: 'grid columns responsive auto fit',
    blocks: [
      {
        id: 'auto',
        title: 'As Many Columns as Fit',
        plain: true,
        stack: true,
        html:
          resizeHint +
          ['yk21w-grid-sm', '', 'yk21w-grid-lg']
            .map(function (g, n) {
              return '<p class="sc-token-name">' + ['yk21w-grid-sm 160px', 'yk21w-grid 240px', 'yk21w-grid-lg 320px'][n] + '</p><div class="sc-frame" style="padding:var(--yk21w-space-4)"><div class="yk21w-grid ' + g + '">' + '<div class="sc-box">Item</div>'.repeat(6) + '</div></div>';
            })
            .join(''),
      },
    ],
  });

  S.add({
    id: 'header',
    section: 'layouts',
    title: 'Header',
    icon: 'layout',
    kind: 'CSS',
    keywords: 'header navigation top bar brand',
    blocks: [
      {
        id: 'default',
        title: 'Brand, Navigation and Actions',
        plain: true,
        stack: true,
        html:
          resizeHint +
          '<div class="sc-frame"><header class="yk21w-header">' +
          S.iconButton('menu', 'Open navigation', { place: 'bottom', wrap: 'yk21w-header-menu' }) +
          '<a class="yk21w-header-brand" href="#">Acme</a>' +
          '<nav class="yk21w-header-nav"><a class="yk21w-header-link" href="#" aria-current="page">Overview</a><a class="yk21w-header-link" href="#">Reports</a><a class="yk21w-header-link" href="#">Billing</a></nav>' +
          '<div class="yk21w-header-actions"><div class="yk21w-search sc-header-search"><div class="yk21w-search-field">' + i('search') + '<input class="yk21w-input" type="search" placeholder="Search" aria-label="Search"></div></div>' +
          S.iconButton('bell', 'Notifications', { place: 'bottom' }) + '</div></header></div>',
      },
    ],
  });

  S.add({
    id: 'page',
    section: 'layouts',
    title: 'Page',
    icon: 'file',
    kind: 'CSS',
    keywords: 'page container width gutter narrow wide',
    blocks: [
      {
        id: 'widths',
        title: 'Widths',
        plain: true,
        stack: true,
        html: [['yk21w-page-narrow', '640px'], ['yk21w-page', '1024px'], ['yk21w-page-wide', '1280px']]
          .map(function (w) {
            return '<div class="sc-frame" style="resize:none"><div class="yk21w-page ' + (w[0] === 'yk21w-page' ? '' : w[0]) + '" style="padding-block:var(--yk21w-space-3)"><div class="sc-box">' + w[0] + ' up to ' + w[1] + '</div></div></div>';
          })
          .join(''),
      },
    ],
  });

  S.add({
    id: 'sidebar',
    section: 'layouts',
    title: 'Sidebar',
    icon: 'sidebar',
    kind: 'Component',
    keywords: 'sidebar navigation rail drawer collapse off canvas',
    blocks: [
      {
        id: 'collapse',
        title: 'Collapse and Off Canvas',
        plain: true,
        stack: true,
        html: '<p class="yk21w-muted yk21w-text-xs sc-hint">The menu button in the header collapses the sidebar into a rail. Drag the frame below 768px and the same button opens it as a panel.</p><div class="sc-frame">' + miniApp('sc-demo-side-2') + '</div>',
      },
    ],
  });

  S.add({
    id: 'stack',
    section: 'layouts',
    title: 'Stack',
    icon: 'list',
    kind: 'CSS',
    keywords: 'stack spacing vertical horizontal row column gap',
    blocks: [
      {
        id: 'vertical',
        title: 'Vertical',
        html: '<div class="yk21w-stack sc-w-full">' + '<div class="sc-box">Item</div>'.repeat(3) + '</div>',
      },
      {
        id: 'row',
        title: 'Row That Wraps',
        html: '<div class="yk21w-stack yk21w-stack-row sc-w-full">' + '<div class="sc-box" style="width:120px">Item</div>'.repeat(8) + '</div>',
      },
    ],
  });
})();
