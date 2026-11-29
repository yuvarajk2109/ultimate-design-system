// Component pages, second set: disclosure, navigation, data, conversation and overlays.
(function () {
  var S = window.Showcase;
  var i = S.icon;
  var tones = ['info', 'success', 'warning', 'error'];
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };

  function accordion(cls, name) {
    var items = [
      ['What is included in the plan?', 'Unlimited projects, shared workspaces and priority support.'],
      ['Can I change plans later?', 'Yes. Changes apply from the next billing period.'],
      ['Is there a free trial?', 'Every plan starts with fourteen days free.'],
    ];
    return (
      '<div class="yk21w-accordion ' + cls + ' sc-w-full">' +
      items
        .map(function (it, n) {
          return '<details class="yk21w-accordion-item"' + (name ? ' name="' + name + '"' : '') + (n === 0 ? ' open' : '') + '><summary>' + it[0] + '</summary><div class="yk21w-accordion-content">' + it[1] + '</div></details>';
        })
        .join('') +
      '</div>'
    );
  }

  S.add({
    id: 'accordion',
    section: 'components',
    title: 'Accordion',
    icon: 'chevron-down',
    kind: 'CSS',
    keywords: 'accordion expand collapse faq details disclosure',
    blocks: [
      { id: 'single', title: 'One Open at a Time', html: accordion('', 'sc-acc-1') },
      { id: 'multiple', title: 'Multiple Open', html: accordion('') },
      {
        id: 'disabled',
        title: 'Disabled Item',
        html:
          '<div class="yk21w-accordion sc-w-full"><details class="yk21w-accordion-item" name="sc-acc-3" open><summary>Account</summary><div class="yk21w-accordion-content">Name, email and password.</div></details>' +
          '<details class="yk21w-accordion-item yk21w-accordion-item-disabled" name="sc-acc-3"><summary tabindex="-1" aria-disabled="true">Billing</summary><div class="yk21w-accordion-content">Only owners can see billing.</div></details>' +
          '<details class="yk21w-accordion-item" name="sc-acc-3"><summary>Notifications</summary><div class="yk21w-accordion-content">Email and in-app alerts.</div></details></div>',
      },
      { id: 'bordered', title: 'Bordered Accordion', html: accordion('yk21w-accordion-bordered', 'sc-acc-4') },
      { id: 'separated', title: 'Bordered Items', html: accordion('yk21w-accordion-separated', 'sc-acc-5') },
    ],
  });

  S.add({
    id: 'avatar',
    section: 'components',
    title: 'Avatar',
    icon: 'user',
    kind: 'Component',
    keywords: 'avatar profile picture user initials image',
    blocks: [
      {
        id: 'sizes',
        title: 'Sizes and Fallback',
        html:
          ['yk21w-avatar-sm', '', 'yk21w-avatar-lg', 'yk21w-avatar-xl'].map(function (s) { return '<span class="yk21w-avatar ' + s + '" role="img" aria-label="Ada Lovelace">AL</span>'; }).join('') +
          '<span class="yk21w-avatar" role="img" aria-label="Broken image falls back to initials"><img src="missing-photo.jpg" alt="">GH</span>' +
          '<span class="yk21w-avatar yk21w-avatar-lg" role="img" aria-label="Unknown user">' + i('user') + '</span>',
      },
      {
        id: 'group',
        title: 'Group',
        html:
          '<div class="yk21w-avatar-group">' +
          ['AL', 'GH', 'KJ', 'MH'].map(function (n) { return '<span class="yk21w-avatar" role="img" aria-label="' + n + '">' + n + '</span>'; }).join('') +
          '<span class="yk21w-tooltip"><span class="yk21w-avatar yk21w-avatar-more" role="img" aria-label="Three more people" tabindex="0">+3</span><span class="yk21w-tooltip-content" role="tooltip">Three more people</span></span></div>',
      },
    ],
  });

  S.add({
    id: 'breadcrumb',
    section: 'components',
    title: 'Breadcrumb',
    icon: 'chevron-right',
    kind: 'CSS',
    keywords: 'breadcrumb path trail navigation',
    blocks: [
      {
        id: 'default',
        title: 'Folds When Narrow',
        plain: true,
        stack: true,
        html:
          '<p class="yk21w-muted yk21w-text-xs sc-hint">Drag the frame narrower. Below 480px the middle items fold away.</p>' +
          '<div class="sc-frame" style="padding:var(--yk21w-space-4)"><nav class="yk21w-breadcrumb" aria-label="Breadcrumb"><ol>' +
          '<li><a href="#">Home</a></li>' +
          '<li class="yk21w-breadcrumb-fold"><span class="yk21w-tooltip"><button class="yk21w-button yk21w-button-tertiary yk21w-button-icon yk21w-button-sm" aria-label="Show full path">' + i('more-horizontal') + '</button><span class="yk21w-tooltip-content" role="tooltip">Show full path</span></span></li>' +
          '<li><a href="#">Projects</a></li><li><a href="#">Website</a></li><li><a href="#">Design</a></li><li><span aria-current="page">Colour tokens</span></li></ol></nav></div>',
      },
    ],
  });

  S.add({
    id: 'bubble',
    section: 'components',
    title: 'Bubble',
    icon: 'smile',
    kind: 'CSS',
    keywords: 'bubble chat message conversation reaction',
    blocks: [
      {
        id: 'variants',
        title: 'Variants',
        stack: true,
        html:
          '<div class="yk21w-bubble">Default bubble for incoming messages.</div>' +
          '<div class="yk21w-bubble yk21w-bubble-primary" style="align-self:flex-end">Primary bubble for your own messages.</div>' +
          '<div class="yk21w-bubble yk21w-bubble-outline">Outline bubble.</div>' +
          '<div class="yk21w-bubble yk21w-bubble-subtle">Subtle bubble.</div>' +
          tones.map(function (t) { return '<div class="yk21w-bubble yk21w-bubble-' + t + '">' + cap(t) + ' bubble.</div>'; }).join(''),
      },
      {
        id: 'grouped',
        title: 'Grouped, Reactions and Collapsible',
        stack: true,
        html:
          '<div class="yk21w-bubble-group"><div class="yk21w-bubble">Morning! The draft is ready.</div><div class="yk21w-bubble">I left notes on the colour page.</div>' +
          '<div class="yk21w-bubble">The release notes are long, so here is the summary.<details><summary><span class="yk21w-bubble-more-label"></span></summary><p>Tokens now drive every component, the primary colour comes from one seed, and the showcase lists every token in both modes.</p></details></div></div>' +
          '<div class="yk21w-reactions"><button class="yk21w-reaction" aria-pressed="true">' + i('heart') + '3</button><button class="yk21w-reaction" aria-pressed="false">' + i('star') + '1</button>' +
          '<span class="yk21w-tooltip"><button class="yk21w-reaction" aria-label="Add reaction">' + i('smile') + '</button><span class="yk21w-tooltip-content" role="tooltip">Add reaction</span></span></div>',
      },
    ],
    mount: function (root) {
      root.querySelectorAll('.yk21w-reaction[aria-pressed]').forEach(function (b) {
        b.addEventListener('click', function () { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); });
      });
    },
  });

  function barChart() {
    var data = [['Jan', 32, 24], ['Feb', 44, 30], ['Mar', 38, 36], ['Apr', 56, 40], ['May', 48, 52]];
    var w = 480, h = 220, pad = 32, bw = 24;
    var step = (w - pad * 2) / data.length;
    var bars = data
      .map(function (d, n) {
        var x = pad + n * step + step / 2 - bw - 1;
        return (
          '<rect class="yk21w-data-1" x="' + x + '" y="' + (h - pad - d[1] * 3) + '" width="' + bw + '" height="' + d[1] * 3 + '" rx="4"/>' +
          '<rect class="yk21w-data-2" x="' + (x + bw + 2) + '" y="' + (h - pad - d[2] * 3) + '" width="' + bw + '" height="' + d[2] * 3 + '" rx="4"/>' +
          '<text class="yk21w-chart-label" x="' + (pad + n * step + step / 2) + '" y="' + (h - 12) + '" text-anchor="middle">' + d[0] + '</text>'
        );
      })
      .join('');
    var grid = [0, 1, 2, 3].map(function (g) { var y = h - pad - g * 48; return '<line class="yk21w-chart-grid" x1="' + pad + '" x2="' + (w - pad) + '" y1="' + y + '" y2="' + y + '"/>'; }).join('');
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Visits by month">' + grid + bars + '</svg>';
  }

  S.add({
    id: 'chart',
    section: 'components',
    title: 'Chart',
    icon: 'chart',
    kind: 'CSS',
    keywords: 'chart graph container legend data colours',
    blocks: [
      {
        id: 'container',
        title: 'Container With Legend',
        plain: true,
        html:
          '<div class="yk21w-grid yk21w-grid-lg sc-w-full">' +
          '<figure class="yk21w-chart"><div class="yk21w-chart-header"><h3>Visits</h3>' + S.iconButton('download', 'Download data', { size: 'yk21w-button-sm' }) + '</div>' +
          '<ul class="yk21w-chart-legend"><li><span class="yk21w-chart-key yk21w-data-1"></span>New</li><li><span class="yk21w-chart-key yk21w-data-2"></span>Returning</li></ul>' +
          '<div class="yk21w-chart-canvas">' + barChart() + '</div></figure>' +
          '<figure class="yk21w-chart"><div class="yk21w-chart-header"><h3>Revenue</h3></div><div class="yk21w-chart-empty">No data for this period</div></figure>' +
          '</div>',
      },
      {
        id: 'keys',
        title: 'Data Colours in Order',
        html: '<ul class="yk21w-chart-legend">' + [1, 2, 3, 4, 5, 6, 7, 8].map(function (n) { return '<li><span class="yk21w-chart-key yk21w-data-' + n + '"></span>Series ' + n + '</li>'; }).join('') + '</ul>',
      },
    ],
  });

  S.add({
    id: 'collapsible',
    section: 'components',
    title: 'Collapsible',
    icon: 'folder-open',
    kind: 'CSS',
    keywords: 'collapsible expand file tree details',
    blocks: [
      {
        id: 'files',
        title: 'File System',
        html:
          '<div class="sc-max-sm">' +
          '<details class="yk21w-collapsible" open><summary>' + i('folder') + 'src</summary><div class="yk21w-collapsible-content">' +
          '<details class="yk21w-collapsible" open><summary>' + i('folder') + 'components</summary><div class="yk21w-collapsible-content">' +
          '<div class="yk21w-collapsible-row">' + i('file') + 'button.css</div><div class="yk21w-collapsible-row">' + i('file') + 'input.css</div></div></details>' +
          '<details class="yk21w-collapsible"><summary>' + i('folder') + 'tokens</summary><div class="yk21w-collapsible-content"><div class="yk21w-collapsible-row">' + i('file') + 'palette.css</div></div></details>' +
          '<div class="yk21w-collapsible-row">' + i('file') + 'index.css</div></div></details></div>',
      },
    ],
  });

  function menuItems() {
    return (
      '<button class="yk21w-menu-item" role="menuitem">' + i('edit') + 'Rename<span class="yk21w-menu-shortcut">F2</span></button>' +
      '<button class="yk21w-menu-item" role="menuitem">' + i('copy') + 'Duplicate<span class="yk21w-menu-shortcut">Ctrl D</span></button>' +
      '<button class="yk21w-menu-item" role="menuitem" disabled>' + i('lock') + 'Lock</button>' +
      '<hr class="yk21w-menu-separator">' +
      '<p class="yk21w-menu-label">View</p>' +
      '<button class="yk21w-menu-item" role="menuitemcheckbox" aria-checked="true">Show grid</button>' +
      '<button class="yk21w-menu-item" role="menuitemcheckbox" aria-checked="false">Show rulers</button>' +
      '<hr class="yk21w-menu-separator">' +
      '<button class="yk21w-menu-item yk21w-menu-item-error" role="menuitem">' + i('trash') + 'Delete</button>'
    );
  }

  S.add({
    id: 'context-menu',
    section: 'components',
    title: 'Context Menu',
    icon: 'more-vertical',
    kind: 'Component',
    keywords: 'context menu right click actions',
    blocks: [
      {
        id: 'default',
        title: 'Right Click',
        html:
          '<div class="yk21w-context-area sc-w-full" data-yk21w-context-menu="sc-ctx">Right click anywhere in this area</div>' +
          '<div class="yk21w-menu" id="sc-ctx" popover role="menu" aria-label="Actions">' + menuItems() + '</div>',
      },
    ],
  });

  S.add({
    id: 'dialog',
    section: 'components',
    title: 'Dialog',
    icon: 'layout',
    kind: 'Component',
    keywords: 'dialog modal alert confirm sheet drawer overlay',
    blocks: [
      {
        id: 'standard',
        title: 'Standard',
        html:
          '<button class="yk21w-button" data-yk21w-dialog-open="sc-dlg-1">Edit profile</button>' +
          '<dialog class="yk21w-dialog" id="sc-dlg-1" aria-labelledby="sc-dlg-1-t"><div class="yk21w-dialog-header"><h2 id="sc-dlg-1-t">Edit Profile</h2>' +
          S.iconButton('x', 'Close', { attrs: 'data-yk21w-dialog-close' }) + '</div>' +
          '<div class="yk21w-dialog-content"><form class="yk21w-form" method="dialog" id="sc-dlg-1-f"><div class="yk21w-field"><label class="yk21w-label" for="sc-d1">Name</label><input class="yk21w-input" id="sc-d1" value="Ada Lovelace"></div>' +
          '<div class="yk21w-field"><label class="yk21w-label" for="sc-d2">Bio</label><textarea class="yk21w-textarea" id="sc-d2"></textarea></div></form></div>' +
          '<div class="yk21w-dialog-footer"><button class="yk21w-button yk21w-button-secondary" data-yk21w-dialog-close>Cancel</button><button class="yk21w-button" form="sc-dlg-1-f" value="save">Save</button></div></dialog>',
      },
      {
        id: 'alert',
        title: 'Alert Dialog',
        html:
          tones
            .map(function (t) {
              var copy = {
                info: ['Update Available', 'Version 2 is ready to install. It takes about a minute.', 'Install'],
                success: ['Payment Received', 'Your invoice has been paid in full.', 'Done'],
                warning: ['Unsaved Changes', 'Leaving now discards your edits.', 'Leave anyway'],
                error: ['Delete Project', 'This removes the project and its files for everyone. It cannot be undone.', 'Delete'],
              }[t];
              return (
                '<button class="yk21w-button yk21w-button-secondary yk21w-button-' + t + '" data-yk21w-dialog-open="sc-alert-' + t + '">' + cap(t) + '</button>' +
                '<dialog class="yk21w-dialog yk21w-dialog-sm yk21w-dialog-' + t + '" id="sc-alert-' + t + '" role="alertdialog" aria-labelledby="sc-alert-' + t + '-t" aria-describedby="sc-alert-' + t + '-d">' +
                '<div class="yk21w-dialog-header">' + i(t) + '<h2 id="sc-alert-' + t + '-t">' + copy[0] + '</h2></div>' +
                '<div class="yk21w-dialog-content"><p id="sc-alert-' + t + '-d" class="yk21w-muted">' + copy[1] + '</p></div>' +
                '<div class="yk21w-dialog-footer">' + (t === 'success' ? '' : '<button class="yk21w-button yk21w-button-secondary" data-yk21w-dialog-close="cancel">Cancel</button>') +
                '<button class="yk21w-button' + (t === 'error' || t === 'warning' ? ' yk21w-button-' + t : '') + '" data-yk21w-dialog-close="confirm">' + copy[2] + '</button></div></dialog>'
              );
            })
            .join(''),
      },
      {
        id: 'sheet',
        title: 'Side and Bottom Sheets',
        html:
          '<button class="yk21w-button yk21w-button-secondary" data-yk21w-dialog-open="sc-sheet-side">Open side sheet</button>' +
          '<button class="yk21w-button yk21w-button-secondary" data-yk21w-dialog-open="sc-sheet-bottom">Open bottom sheet</button>' +
          ['side', 'bottom']
            .map(function (p) {
              return (
                '<dialog class="yk21w-dialog yk21w-dialog-' + p + '" id="sc-sheet-' + p + '" aria-labelledby="sc-sheet-' + p + '-t"><div class="yk21w-dialog-header"><h2 id="sc-sheet-' + p + '-t">Filters</h2>' +
                S.iconButton('x', 'Close', { attrs: 'data-yk21w-dialog-close' }) + '</div><div class="yk21w-dialog-content"><div class="yk21w-choice-group">' +
                ['Open', 'In review', 'Closed'].map(function (s, n) { return '<label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox"' + (n < 2 ? ' checked' : '') + '>' + s + '</label>'; }).join('') +
                '</div></div><div class="yk21w-dialog-footer"><button class="yk21w-button yk21w-button-secondary" data-yk21w-dialog-close>Reset</button><button class="yk21w-button" data-yk21w-dialog-close>Apply</button></div></dialog>'
              );
            })
            .join(''),
      },
    ],
  });

  S.add({
    id: 'dropdown-menu',
    section: 'components',
    title: 'Dropdown Menu',
    icon: 'chevron-down',
    kind: 'Component',
    keywords: 'dropdown menu actions more options',
    blocks: [
      {
        id: 'default',
        title: 'From a Button',
        html:
          '<div class="yk21w-popover-anchor"><button class="yk21w-button yk21w-button-secondary" popovertarget="sc-dm-1" aria-haspopup="menu" aria-expanded="false">Options' + i('chevron-down') + '</button>' +
          '<div class="yk21w-menu" id="sc-dm-1" popover role="menu" aria-label="Options">' + menuItems() + '</div></div>' +
          '<div class="yk21w-popover-anchor"><span class="yk21w-tooltip"><button class="yk21w-button yk21w-button-tertiary yk21w-button-icon" popovertarget="sc-dm-2" aria-haspopup="menu" aria-expanded="false" aria-label="More actions">' + i('more-horizontal') + '</button><span class="yk21w-tooltip-content" role="tooltip">More actions</span></span>' +
          '<div class="yk21w-menu" id="sc-dm-2" popover role="menu" aria-label="More actions">' +
          '<button class="yk21w-menu-item" role="menuitem">' + i('external-link') + 'Open in new tab</button>' +
          '<div class="yk21w-submenu-anchor"><button class="yk21w-menu-item" role="menuitem" aria-haspopup="menu" aria-expanded="false">' + i('send') + 'Share</button>' +
          '<div class="yk21w-menu" popover role="menu" aria-label="Share"><button class="yk21w-menu-item" role="menuitem">' + i('mail') + 'Email</button><button class="yk21w-menu-item" role="menuitem">' + i('link') + 'Copy link</button></div></div>' +
          '<hr class="yk21w-menu-separator"><div role="group" aria-label="Sort"><p class="yk21w-menu-label">Sort by</p>' +
          '<button class="yk21w-menu-item" role="menuitemradio" aria-checked="true">Name</button><button class="yk21w-menu-item" role="menuitemradio" aria-checked="false">Date</button></div>' +
          '</div></div>',
      },
    ],
  });

  S.add({
    id: 'marker',
    section: 'components',
    title: 'Marker',
    icon: 'info',
    kind: 'CSS',
    keywords: 'marker status note separator system conversation',
    blocks: [
      {
        id: 'kinds',
        title: 'Status, Note, Row and Separator',
        stack: true,
        html:
          '<div class="yk21w-stack yk21w-stack-row">' +
          '<span class="yk21w-marker-status">' + i('clock') + 'Sending</span>' +
          tones.map(function (t) { return '<span class="yk21w-marker-status yk21w-' + t + '">' + i(t) + { info: 'Edited', success: 'Delivered', warning: 'Slow connection', error: 'Not sent' }[t] + '</span>'; }).join('') +
          '</div>' +
          '<p class="yk21w-marker-note">Grace joined the conversation</p>' +
          '<div class="yk21w-marker-row">' + i('paperclip') + 'Ada shared design-tokens.pdf</div>' +
          tones.map(function (t) { return '<div class="yk21w-marker-row yk21w-' + t + '">' + i(t) + cap(t) + ' row</div>'; }).join('') +
          '<div class="yk21w-marker-separator" role="separator">Today</div>',
      },
    ],
  });

  S.add({
    id: 'menu-bar',
    section: 'components',
    title: 'Menu Bar',
    icon: 'menu',
    kind: 'Component',
    keywords: 'menu bar menubar file edit view desktop',
    blocks: [
      {
        id: 'default',
        title: 'Desktop Menus',
        html:
          '<div class="yk21w-menubar" role="menubar" aria-label="Editor">' +
          [
            ['File', ['New file', 'Open', 'Save', 'Export']],
            ['Edit', ['Undo', 'Redo', 'Cut', 'Copy', 'Paste']],
            ['View', ['Zoom in', 'Zoom out', 'Full screen']],
          ]
            .map(function (m, n) {
              return (
                '<div class="yk21w-menubar-anchor"><button class="yk21w-menubar-trigger" role="menuitem" popovertarget="sc-mb-' + n + '" aria-haspopup="menu" aria-expanded="false">' + m[0] + '</button>' +
                '<div class="yk21w-menu" id="sc-mb-' + n + '" popover role="menu" aria-label="' + m[0] + '">' +
                m[1].map(function (it) { return '<button class="yk21w-menu-item" role="menuitem">' + it + '</button>'; }).join('') + '</div></div>'
              );
            })
            .join('') +
          '</div>',
      },
    ],
  });

  S.add({
    id: 'message',
    section: 'components',
    title: 'Message',
    icon: 'mail',
    kind: 'CSS',
    keywords: 'message chat conversation avatar header footer',
    blocks: [
      {
        id: 'conversation',
        title: 'Conversation',
        html:
          '<div class="yk21w-conversation sc-w-full">' +
          '<div class="yk21w-marker-separator" role="separator">Today</div>' +
          '<div class="yk21w-message"><span class="yk21w-avatar yk21w-avatar-sm" role="img" aria-label="Grace Hopper">GH</span><div class="yk21w-message-body">' +
          '<div class="yk21w-message-header"><span class="yk21w-message-author">Grace Hopper</span><time>09:12</time></div>' +
          '<div class="yk21w-bubble-group"><div class="yk21w-bubble">Did the colour tokens land?</div><div class="yk21w-bubble">I want to try the new seed.</div></div></div></div>' +
          '<div class="yk21w-message yk21w-message-end"><div class="yk21w-message-body"><div class="yk21w-bubble-group"><div class="yk21w-bubble yk21w-bubble-primary">Yes, this morning.</div><div class="yk21w-bubble yk21w-bubble-primary">Change one value and everything follows.</div></div>' +
          '<div class="yk21w-message-footer"><span class="yk21w-marker-status yk21w-success">' + i('success') + 'Read</span></div></div></div>' +
          '<p class="yk21w-marker-note">Grace pinned a message</p>' +
          '<div class="yk21w-message"><div class="yk21w-message-body"><div class="yk21w-message-header"><span class="yk21w-message-author">Build bot</span><time>09:20</time></div><div class="yk21w-bubble yk21w-bubble-outline">No avatar, header only.</div></div></div>' +
          '</div>',
      },
    ],
  });

  S.add({
    id: 'pagination',
    section: 'components',
    title: 'Pagination',
    icon: 'chevrons-right',
    kind: 'Component',
    keywords: 'pagination pages next previous page size go to',
    blocks: [
      {
        id: 'default',
        title: 'Pages, Size and Go To',
        stack: true,
        html:
          '<fieldset class="yk21w-toggle-group" aria-label="Page buttons" id="sc-pg-style">' +
          '<label class="yk21w-toggle"><input type="radio" name="sc-pg-style" value="full" checked>Full</label>' +
          '<label class="yk21w-toggle"><input type="radio" name="sc-pg-style" value="short">Short</label></fieldset>' +
          '<nav class="yk21w-pagination sc-w-full" data-yk21w-pagination data-total="248" data-page="6" data-page-size="10" id="sc-pg"></nav><p class="yk21w-muted yk21w-text-xs sc-hint" id="sc-pg-out">Page 6, 10 per page</p>',
      },
    ],
    mount: function (root) {
      root.addEventListener('yk21w-page', function (e) {
        root.querySelector('#sc-pg-out').textContent = 'Page ' + e.detail.page + ', ' + e.detail.pageSize + ' per page';
      });
      // Full shows page numbers; Short shows "page of total" between the two buttons (data-short).
      root.querySelector('#sc-pg-style').addEventListener('change', function (e) {
        var nav = root.querySelector('#sc-pg');
        nav.toggleAttribute('data-short', e.target.value === 'short');
        window.yk21w.pagination.render(nav);
      });
    },
  });

  S.add({
    id: 'popover',
    section: 'components',
    title: 'Popover',
    icon: 'help',
    kind: 'CSS',
    keywords: 'popover floating panel anchor',
    blocks: [
      {
        id: 'default',
        title: 'Anchored Panel',
        html:
          '<div class="yk21w-popover-anchor"><button class="yk21w-button yk21w-button-secondary" popovertarget="sc-pop-1">Share</button>' +
          '<div class="yk21w-popover" id="sc-pop-1" popover><div class="yk21w-popover-header"><h3>Share Link</h3></div>' +
          '<div class="yk21w-stack yk21w-stack-gap-3"><p class="yk21w-muted">Anyone with the link can view.</p><div class="yk21w-input-group"><input class="yk21w-input" value="yk21w.design/share/42" aria-label="Link" readonly>' +
          S.iconButton('copy', 'Copy link', { size: 'yk21w-button-sm', place: 'start' }) + '</div></div></div></div>',
      },
    ],
  });

  S.add({
    id: 'stepper',
    section: 'components',
    title: 'Stepper',
    icon: 'list',
    kind: 'CSS',
    keywords: 'stepper steps progress wizard',
    blocks: [
      {
        id: 'default',
        title: 'Horizontal and Vertical',
        plain: true,
        stack: true,
        html:
          '<p class="yk21w-muted yk21w-text-xs sc-hint">Drag the frame narrower. Below 560px the steps stack.</p>' +
          '<div class="sc-frame" style="padding:var(--yk21w-space-6) var(--yk21w-space-4)"><div class="yk21w-stepper-wrap"><ol class="yk21w-stepper">' +
          [['done', 'Account', 'Email and password'], ['done', 'Profile', 'Name and photo'], ['current', 'Team', 'Invite people'], ['upcoming', 'Billing', 'Choose a plan']]
            .map(function (s) {
              return '<li class="yk21w-step" data-state="' + s[0] + '"' + (s[0] === 'current' ? ' aria-current="step"' : '') + '>' + (s[0] === 'done' ? '<span class="yk21w-step-check" aria-hidden="true"></span>' : '') + '<span class="yk21w-step-label">' + s[1] + '</span><span class="yk21w-step-hint">' + s[2] + '</span></li>';
            })
            .join('') +
          '</ol></div></div>' +
          '<div class="sc-frame" style="padding:var(--yk21w-space-6) var(--yk21w-space-4)"><div class="yk21w-stepper-wrap"><ol class="yk21w-stepper">' +
          '<li class="yk21w-step" data-state="done"><span class="yk21w-step-check" aria-hidden="true"></span><span class="yk21w-step-label">Upload</span></li>' +
          '<li class="yk21w-step" data-state="error" aria-current="step"><span class="yk21w-step-label">Validate</span><span class="yk21w-step-hint">Two rows failed</span></li>' +
          '<li class="yk21w-step" data-state="upcoming"><span class="yk21w-step-label">Import</span></li></ol></div></div>',
      },
    ],
  });

  var people = [
    ['Ada Lovelace', 'Engineering', 'Active', 1240],
    ['Grace Hopper', 'Engineering', 'Active', 980],
    ['Katherine Johnson', 'Research', 'Away', 1530],
    ['Margaret Hamilton', 'Research', 'Active', 2210],
    ['Alan Turing', 'Design', 'Offline', 640],
  ];
  function table(cls) {
    return (
      '<div class="yk21w-table-wrap sc-w-full"><table class="yk21w-table ' + cls + '"><thead><tr><th scope="col">Name</th><th scope="col">Team</th><th scope="col">Status</th><th scope="col" class="yk21w-num">Commits</th></tr></thead><tbody>' +
      people
        .map(function (p, n) {
          var tone = { Active: 'success', Away: 'warning', Offline: '' }[p[2]];
          return '<tr' + (n === 1 && cls.indexOf('sel') > -1 ? ' aria-selected="true"' : '') + '><td>' + p[0] + '</td><td>' + p[1] + '</td><td><span class="yk21w-marker-status' + (tone ? ' yk21w-' + tone : '') + '">' + i(tone || 'clock') + p[2] + '</span></td><td class="yk21w-num">' + p[3].toLocaleString('en-GB') + '</td></tr>';
        })
        .join('') +
      '</tbody></table></div>'
    );
  }

  S.add({
    id: 'table',
    section: 'components',
    title: 'Table',
    icon: 'grid',
    kind: 'CSS',
    keywords: 'table rows columns data grid striped compact',
    blocks: [
      { id: 'default', title: 'Default', plain: true, html: table('sel') },
      { id: 'striped', title: 'Striped', plain: true, html: table('yk21w-table-striped') },
      { id: 'compact', title: 'Compact and Bordered', plain: true, html: table('yk21w-table-compact yk21w-table-bordered') },
    ],
  });

  function tabs(cls, id) {
    var list = [['Overview', 'Project summary, owners and recent activity.'], ['Files', 'Every file in the project.'], ['Settings', 'Permissions and integrations.'], ['Archive', '']];
    return (
      '<div class="yk21w-tabs ' + cls + ' sc-w-full"><div class="yk21w-tab-list" role="tablist" aria-label="Project">' +
      list.map(function (t, n) { return '<button class="yk21w-tab" role="tab" id="' + id + '-t' + n + '" aria-controls="' + id + '-p' + n + '" aria-selected="' + (n === 0) + '"' + (n === 3 ? ' disabled' : '') + '>' + t[0] + '</button>'; }).join('') +
      '</div>' +
      list.map(function (t, n) { return '<div class="yk21w-tab-panel" role="tabpanel" id="' + id + '-p' + n + '" aria-labelledby="' + id + '-t' + n + '" tabindex="0"' + (n ? ' hidden' : '') + '><p>' + t[1] + '</p></div>'; }).join('') +
      '</div>'
    );
  }

  S.add({
    id: 'tabs',
    section: 'components',
    title: 'Tabs',
    icon: 'layout',
    kind: 'Component',
    keywords: 'tabs tab panel switch sections',
    blocks: [
      { id: 'line', title: 'Line', html: tabs('', 'sc-tab-1') },
      { id: 'contained', title: 'Contained', html: tabs('yk21w-tabs-contained', 'sc-tab-2') },
    ],
  });

  S.add({
    id: 'toast',
    section: 'components',
    title: 'Toast',
    icon: 'bell',
    kind: 'Component',
    keywords: 'toast notification snackbar alert temporary',
    blocks: [
      {
        id: 'events',
        title: 'Events',
        html:
          '<button class="yk21w-button yk21w-button-secondary" data-sc-toast="">Neutral</button>' +
          tones.map(function (t) { return '<button class="yk21w-button yk21w-button-secondary yk21w-button-' + t + '" data-sc-toast="' + t + '">' + cap(t) + '</button>'; }).join(''),
      },
      {
        id: 'options',
        title: 'Persistent and With Action',
        html: '<button class="yk21w-button yk21w-button-secondary" id="sc-toast-sticky">Stays until dismissed</button><button class="yk21w-button yk21w-button-secondary" id="sc-toast-action">With undo</button>',
      },
    ],
    mount: function (root) {
      var copy = { '': ['Draft saved', 'Your changes are stored on this device.'], info: ['New version', 'Reload to get the latest features.'], success: ['Invoice sent', 'The client will get it in a minute.'], warning: ['Storage almost full', 'You have used 90% of your space.'], error: ['Upload failed', 'Check your connection and try again.'] };
      root.querySelectorAll('[data-sc-toast]').forEach(function (b) {
        b.addEventListener('click', function () {
          var t = b.getAttribute('data-sc-toast');
          window.yk21w.toast({ tone: t, title: copy[t][0], message: copy[t][1] });
        });
      });
      root.querySelector('#sc-toast-sticky').addEventListener('click', function () {
        window.yk21w.toast({ tone: 'warning', title: 'Maintenance tonight', message: 'The service pauses from 2 to 4 in the morning.', duration: null });
      });
      root.querySelector('#sc-toast-action').addEventListener('click', function () {
        window.yk21w.toast({ title: 'File deleted', message: 'report.pdf moved to the bin.', action: { label: 'Undo', onClick: function () { window.yk21w.toast({ tone: 'success', title: 'File restored' }); } } });
      });
    },
  });
})();
