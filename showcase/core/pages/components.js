// Component pages: live demos built from the yk21w classes.
(function () {
  var S = window.Showcase;
  var i = S.icon;
  var tones = ['info', 'success', 'warning', 'error'];
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
  var toneIcon = { info: 'info', success: 'success', warning: 'warning', error: 'error' };

  S.add({
    id: 'alert',
    section: 'components',
    title: 'Alert',
    icon: 'info',
    kind: 'CSS',
    keywords: 'callout message banner notice status event',
    blocks: [
      {
        id: 'events',
        title: 'Events',
        stack: true,
        html:
          '<div class="yk21w-alert" role="status">' + i('info') + '<div class="yk21w-alert-body"><p class="yk21w-alert-title">Neutral</p><p>Your changes are saved as a draft.</p></div></div>' +
          tones
            .map(function (t) {
              return '<div class="yk21w-alert yk21w-alert-' + t + '" role="' + (t === 'error' ? 'alert' : 'status') + '">' + i(toneIcon[t]) +
                '<div class="yk21w-alert-body"><p class="yk21w-alert-title">' + cap(t) + '</p><p>' +
                { info: 'A new version is available.', success: 'The invoice was sent.', warning: 'Your trial ends in three days.', error: 'The file could not be uploaded.' }[t] +
                '</p></div></div>';
            })
            .join(''),
      },
      {
        id: 'dismiss',
        title: 'Dismissible',
        stack: true,
        html:
          '<div class="yk21w-alert yk21w-alert-info" role="status">' + i('info') + '<div class="yk21w-alert-body"><p>Scheduled maintenance on Sunday from 2 to 4 in the morning.</p></div>' +
          S.iconButton('x', 'Dismiss', { size: 'yk21w-button-sm', attrs: 'onclick="this.closest(\'.yk21w-alert\').remove()"' }) + '</div>',
      },
      {
        id: 'plain',
        title: 'Without Title',
        stack: true,
        html: '<div class="yk21w-alert yk21w-alert-warning" role="status">' + i('warning') + '<div class="yk21w-alert-body"><p>Two fields still need your attention.</p></div></div>',
      },
    ],
  });


  S.add({
    id: 'button',
    section: 'components',
    title: 'Button',
    icon: 'plus',
    kind: 'CSS',
    keywords: 'button action primary secondary tertiary cta event loading',
    blocks: [
      {
        id: 'styles',
        title: 'Styles',
        html: '<button class="yk21w-button">Primary</button><button class="yk21w-button yk21w-button-secondary">Secondary</button><button class="yk21w-button yk21w-button-tertiary">Tertiary</button>',
      },
      {
        id: 'status',
        title: 'Status',
        html: tones.map(function (t) { return '<button class="yk21w-button yk21w-button-' + t + '">' + cap(t) + '</button>'; }).join(''),
      },
      {
        id: 'sizes',
        title: 'Sizes',
        html: '<button class="yk21w-button yk21w-button-sm">Small</button><button class="yk21w-button">Default</button><button class="yk21w-button yk21w-button-lg">Large</button>',
      },
      {
        id: 'with-icon',
        title: 'With Icon',
        html:
          '<button class="yk21w-button">' + i('plus') + 'New project</button>' +
          '<button class="yk21w-button yk21w-button-secondary">' + i('download') + 'Export</button>' +
          '<button class="yk21w-button yk21w-button-tertiary">Next' + i('arrow-right') + '</button>' +
          '<a class="yk21w-button yk21w-button-secondary" href="#">' + i('external-link') + 'Link as button</a>',
      },
      {
        id: 'states',
        title: 'States',
        html:
          '<button class="yk21w-button" disabled>Disabled</button>' +
          '<button class="yk21w-button yk21w-button-secondary" disabled>Disabled</button>' +
          '<button class="yk21w-button yk21w-button-tertiary" disabled>Disabled</button>' +
          '<button class="yk21w-button" aria-busy="true">Saving</button>' +
          '<button class="yk21w-button yk21w-button-secondary" aria-busy="true">Saving</button>',
      },
    ],
  });

  S.add({
    id: 'button-group',
    section: 'components',
    title: 'Button Group',
    icon: 'grid',
    kind: 'CSS',
    keywords: 'button group toolbar actions row attached',
    blocks: [
      {
        id: 'placement',
        title: 'Placement',
        stack: true,
        html: ['', 'yk21w-button-group-center', 'yk21w-button-group-end', 'yk21w-button-group-between']
          .map(function (m) {
            return '<div class="yk21w-button-group ' + m + '"><button class="yk21w-button yk21w-button-secondary">Cancel</button><button class="yk21w-button">Continue</button></div>';
          })
          .join(''),
      },
      {
        id: 'attached',
        title: 'Attached',
        html:
          '<div class="yk21w-button-group yk21w-button-group-attached"><button class="yk21w-button yk21w-button-secondary">Day</button><button class="yk21w-button yk21w-button-secondary">Week</button><button class="yk21w-button yk21w-button-secondary">Month</button></div>',
      },
    ],
  });

  S.add({
    id: 'card',
    section: 'components',
    title: 'Card',
    icon: 'layout',
    kind: 'CSS',
    keywords: 'card panel container tile header footer',
    blocks: [
      {
        id: 'parts',
        title: 'Header, Content and Footer',
        plain: true,
        html:
          '<div class="yk21w-grid sc-w-full">' +
          '<article class="yk21w-card"><div class="yk21w-card-header"><h3>Team Plan</h3></div><div class="yk21w-card-content"><p class="yk21w-muted">Unlimited projects and shared workspaces for up to twenty people.</p></div><div class="yk21w-card-footer"><button class="yk21w-button yk21w-button-secondary">Compare</button><button class="yk21w-button">Choose plan</button></div></article>' +
          '<article class="yk21w-card"><div class="yk21w-card-content"><p>Content only. Header and footer are optional.</p></div></article>' +
          '<a class="yk21w-card yk21w-card-interactive" href="#"><div class="yk21w-card-header"><h3>Interactive</h3></div><div class="yk21w-card-content"><p class="yk21w-muted">The whole card is a link.</p></div></a>' +
          '</div>',
      },
    ],
  });

  S.add({
    id: 'checkbox',
    section: 'components',
    title: 'Checkbox',
    icon: 'check',
    kind: 'CSS',
    keywords: 'checkbox check tick indeterminate form',
    blocks: [
      {
        id: 'states',
        title: 'States',
        html:
          '<label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox">Unchecked</label>' +
          '<label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox" checked>Checked</label>' +
          '<label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox" data-indeterminate>Indeterminate</label>' +
          '<label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox" disabled>Disabled</label>' +
          '<label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox" checked disabled>Checked and disabled</label>',
      },
      {
        id: 'hint',
        title: 'With Hint',
        html: '<label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox" checked><span class="yk21w-choice-text">Email me about replies<span class="yk21w-choice-hint">At most one email a day.</span></span></label>',
      },
      {
        id: 'events',
        title: 'Events',
        html: tones.map(function (t) { return '<label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox yk21w-' + t + '">' + cap(t) + '</label>'; }).join(''),
      },
    ],
    mount: function (root) {
      root.querySelectorAll('[data-indeterminate]').forEach(function (c) { c.indeterminate = true; });
    },
  });

  var options = '<option>Design</option><option selected>Engineering</option><option>Marketing</option><option disabled>Legal</option><option>Sales</option>';
  S.add({
    id: 'dropdown',
    section: 'components',
    title: 'Dropdown',
    icon: 'chevron-down',
    kind: 'CSS',
    keywords: 'select dropdown native options picker',
    blocks: [
      {
        id: 'default',
        title: 'Default',
        html: '<div class="yk21w-field sc-max-sm"><label class="yk21w-label" for="sc-dd">Team</label><select class="yk21w-select" id="sc-dd">' + options + '</select></div>',
      },
      {
        id: 'sizes',
        title: 'Sizes',
        html: ['yk21w-select-sm', '', 'yk21w-select-lg'].map(function (s) { return '<select class="yk21w-select ' + s + ' sc-max-sm" aria-label="Team">' + options + '</select>'; }).join(''),
      },
      {
        id: 'states',
        title: 'States',
        html: '<select class="yk21w-select sc-max-sm" disabled aria-label="Team">' + options + '</select><select class="yk21w-select sc-max-sm" aria-invalid="true" aria-label="Team">' + options + '</select>',
      },
    ],
  });

  S.add({
    id: 'empty',
    section: 'components',
    title: 'Empty',
    icon: 'folder',
    kind: 'CSS',
    keywords: 'empty state blank no results placeholder',
    blocks: [
      {
        id: 'default',
        title: 'With Action',
        html:
          '<div class="yk21w-empty sc-w-full"><div class="yk21w-empty-icon">' + i('folder') + '</div><h3>No Projects Yet</h3><p>Projects you create or join will show up here.</p>' +
          '<div class="yk21w-button-group"><button class="yk21w-button yk21w-button-secondary">Import</button><button class="yk21w-button">' + i('plus') + 'New project</button></div></div>',
      },
    ],
  });

  S.add({
    id: 'field',
    section: 'components',
    title: 'Field',
    icon: 'edit',
    kind: 'CSS',
    keywords: 'field form label help error message required optional fieldset',
    blocks: [
      {
        id: 'vertical',
        title: 'Vertical',
        plain: true,
        center: true,
        html:
          '<div class="yk21w-card sc-max-md"><div class="yk21w-card-content"><form class="yk21w-form" onsubmit="return false">' +
          '<div class="yk21w-form-row">' +
          '<div class="yk21w-field"><label class="yk21w-label yk21w-label-required" for="sc-f1">First name</label><input class="yk21w-input" id="sc-f1" value="Ada"></div>' +
          '<div class="yk21w-field"><label class="yk21w-label yk21w-label-optional" for="sc-f2">Nickname</label><input class="yk21w-input" id="sc-f2"></div>' +
          '</div>' +
          '<div class="yk21w-field"><label class="yk21w-label" for="sc-f3">Email</label><input class="yk21w-input" id="sc-f3" type="email" value="ada@" aria-invalid="true" aria-describedby="sc-f3-m">' +
          '<p class="yk21w-field-message yk21w-field-message-error" id="sc-f3-m">' + i('error') + 'Enter a complete email address.</p></div>' +
          '<div class="yk21w-field"><label class="yk21w-label" for="sc-f4">Username</label><input class="yk21w-input yk21w-success" id="sc-f4" value="ada" aria-describedby="sc-f4-m">' +
          '<p class="yk21w-field-message yk21w-field-message-success" id="sc-f4-m">' + i('success') + 'That username is free.</p></div>' +
          '<div class="yk21w-field"><label class="yk21w-label" for="sc-f5">Bio</label><textarea class="yk21w-textarea" id="sc-f5" aria-describedby="sc-f5-h"></textarea><p class="yk21w-help" id="sc-f5-h">Shown on your public profile.</p></div>' +
          '<fieldset class="yk21w-field"><legend class="yk21w-fieldset-legend">Notifications</legend><div class="yk21w-choice-group">' +
          '<label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox" checked>Mentions</label><label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox">Weekly summary</label></div></fieldset>' +
          '<div class="yk21w-button-group yk21w-button-group-end"><button class="yk21w-button yk21w-button-secondary" type="button">Cancel</button><button class="yk21w-button">Save</button></div>' +
          '</form></div></div>',
      },
      {
        id: 'horizontal',
        title: 'Horizontal',
        stack: true,
        html:
          '<div class="yk21w-field yk21w-field-horizontal"><label class="yk21w-label" for="sc-h1">Display name</label><input class="yk21w-input" id="sc-h1" value="Ada Lovelace"></div>' +
          '<div class="yk21w-field yk21w-field-horizontal"><label class="yk21w-label" for="sc-h2">Time zone</label><select class="yk21w-select" id="sc-h2"><option>London</option><option>Chennai</option><option>New York</option></select></div>',
      },
    ],
  });

  S.add({
    id: 'icon-button',
    section: 'components',
    title: 'Icon Button',
    icon: 'more-horizontal',
    kind: 'Component',
    keywords: 'icon button circle round tooltip',
    blocks: [
      {
        id: 'variants',
        title: 'Variants',
        html:
          S.iconButton('plus', 'Add item', { variant: '' }) +
          S.iconButton('edit', 'Edit', { variant: 'yk21w-button-secondary' }) +
          S.iconButton('more-horizontal', 'More actions') +
          S.iconButton('info', 'Details', { variant: 'yk21w-button-info' }) +
          S.iconButton('success', 'Approve', { variant: 'yk21w-button-success' }) +
          S.iconButton('warning', 'Flag', { variant: 'yk21w-button-warning' }) +
          S.iconButton('trash', 'Delete', { variant: 'yk21w-button-error' }),
      },
      {
        id: 'sizes',
        title: 'Sizes',
        html:
          S.iconButton('settings', 'Settings', { variant: 'yk21w-button-secondary', size: 'yk21w-button-sm' }) +
          S.iconButton('settings', 'Settings', { variant: 'yk21w-button-secondary' }) +
          S.iconButton('settings', 'Settings', { variant: 'yk21w-button-secondary', size: 'yk21w-button-lg' }),
      },
    ],
  });

  S.add({
    id: 'input',
    section: 'components',
    title: 'Input',
    icon: 'edit',
    kind: 'CSS',
    keywords: 'input text field search password email',
    blocks: [
      {
        id: 'sizes',
        title: 'Sizes',
        stack: true,
        html:
          '<input class="yk21w-input yk21w-input-sm sc-max-sm" placeholder="Small" aria-label="Small">' +
          '<input class="yk21w-input sc-max-sm" placeholder="Default" aria-label="Default">' +
          '<input class="yk21w-input yk21w-input-lg sc-max-sm" placeholder="Large" aria-label="Large">',
      },
      {
        id: 'states',
        title: 'States',
        stack: true,
        html:
          '<input class="yk21w-input sc-max-sm" disabled value="Disabled" aria-label="Disabled">' +
          '<input class="yk21w-input sc-max-sm" readonly value="Read only" aria-label="Read only">',
      },
      {
        id: 'events',
        title: 'Events',
        stack: true,
        html: tones.map(function (t) { return '<input class="yk21w-input yk21w-' + t + ' sc-max-sm" value="' + cap(t) + '" aria-label="' + cap(t) + '">'; }).join(''),
      },
      {
        id: 'search',
        title: 'Search That Collapses',
        stack: true,
        html:
          '<p class="yk21w-muted yk21w-text-xs sc-hint">Drag the frame narrower. Below 160px the search becomes a circle and opens on focus.</p>' +
          '<div class="sc-frame" style="padding:var(--yk21w-space-4);width:320px;min-width:80px">' +
          '<div class="yk21w-search"><div class="yk21w-search-field">' + i('search') + '<input class="yk21w-input" type="search" placeholder="Search" aria-label="Search"></div></div></div>',
      },
    ],
  });

  S.add({
    id: 'input-group',
    section: 'components',
    title: 'Input Group',
    icon: 'link',
    kind: 'CSS',
    keywords: 'input group addon prefix suffix button icon',
    blocks: [
      {
        id: 'addons',
        title: 'Addons',
        stack: true,
        html:
          '<div class="yk21w-input-group sc-max-md"><span class="yk21w-input-addon">https://</span><input class="yk21w-input" placeholder="yoursite" aria-label="Website"><span class="yk21w-input-addon">.com</span></div>' +
          '<div class="yk21w-input-group sc-max-md">' + i('mail') + '<input class="yk21w-input" placeholder="Email address" aria-label="Email"></div>' +
          '<div class="yk21w-input-group sc-max-md">' + i('lock') + '<input class="yk21w-input" type="password" value="secret-value" aria-label="Password">' +
          S.iconButton('eye', 'Show password', { size: 'yk21w-button-sm', place: 'start' }) + '</div>',
      },
      {
        id: 'button',
        title: 'With a Button',
        stack: true,
        html:
          '<div class="yk21w-input-row sc-max-md"><div class="yk21w-input-group">' + i('search') + '<input class="yk21w-input" type="search" placeholder="Search files" aria-label="Search files"></div><button type="button" class="yk21w-button">Search</button></div>',
      },
    ],
  });

  S.add({
    id: 'kbd',
    section: 'components',
    title: 'Kbd',
    icon: 'keyboard',
    kind: 'CSS',
    keywords: 'keyboard key shortcut',
    blocks: [
      {
        id: 'keys',
        title: 'Keys',
        html: '<kbd class="yk21w-kbd">/</kbd><span class="yk21w-kbd-combo"><kbd class="yk21w-kbd">Ctrl</kbd><kbd class="yk21w-kbd">K</kbd></span><span class="yk21w-kbd-combo"><kbd class="yk21w-kbd">Shift</kbd><kbd class="yk21w-kbd">Enter</kbd></span>',
      },
    ],
  });

  S.add({
    id: 'link',
    section: 'components',
    title: 'Link',
    icon: 'link',
    kind: 'CSS',
    keywords: 'link anchor href external',
    blocks: [
      {
        id: 'variants',
        title: 'Variants',
        html:
          '<a class="yk21w-link" href="#">Default link</a><a class="yk21w-link yk21w-link-muted" href="#">Muted link</a>' +
          '<a class="yk21w-link yk21w-link-external" href="#" target="_blank" rel="noopener">External link' + i('external-link') + '</a>',
      },
    ],
  });

  S.add({
    id: 'progress',
    section: 'components',
    title: 'Progress',
    icon: 'chart',
    kind: 'CSS',
    keywords: 'progress bar loading percent upload',
    blocks: [
      {
        id: 'default',
        title: 'Default',
        stack: true,
        html:
          '<div class="yk21w-progress-field"><div class="yk21w-progress-label"><span>Uploading report.pdf</span><span>64%</span></div><progress class="yk21w-progress" value="64" max="100">64%</progress></div>' +
          '<progress class="yk21w-progress" aria-label="Loading"></progress>',
      },
      {
        id: 'events',
        title: 'Events',
        stack: true,
        html: tones.map(function (t, n) { return '<progress class="yk21w-progress yk21w-progress-' + t + '" value="' + (30 + n * 20) + '" max="100" aria-label="' + cap(t) + '"></progress>'; }).join(''),
      },
      {
        id: 'sizes',
        title: 'Sizes',
        stack: true,
        html: ['yk21w-progress-sm', '', 'yk21w-progress-lg'].map(function (s) { return '<progress class="yk21w-progress ' + s + '" value="48" max="100" aria-label="Progress"></progress>'; }).join(''),
      },
    ],
  });

  S.add({
    id: 'radio-group',
    section: 'components',
    title: 'Radio Group',
    icon: 'list',
    kind: 'CSS',
    keywords: 'radio option single choice group',
    blocks: [
      {
        id: 'vertical',
        title: 'Vertical',
        html:
          '<fieldset class="yk21w-choice-group"><legend class="yk21w-fieldset-legend">Delivery</legend>' +
          '<label class="yk21w-choice"><input type="radio" class="yk21w-radio" name="sc-r1" checked><span class="yk21w-choice-text">Standard<span class="yk21w-choice-hint">Three to five working days</span></span></label>' +
          '<label class="yk21w-choice"><input type="radio" class="yk21w-radio" name="sc-r1"><span class="yk21w-choice-text">Express<span class="yk21w-choice-hint">Next working day</span></span></label>' +
          '<label class="yk21w-choice"><input type="radio" class="yk21w-radio" name="sc-r1" disabled>Same day</label></fieldset>',
      },
      {
        id: 'horizontal',
        title: 'Horizontal',
        html:
          '<fieldset class="yk21w-choice-group yk21w-choice-group-horizontal"><legend class="yk21w-visually-hidden">Size</legend>' +
          ['Small', 'Medium', 'Large'].map(function (s, n) { return '<label class="yk21w-choice"><input type="radio" class="yk21w-radio" name="sc-r2"' + (n === 1 ? ' checked' : '') + '>' + s + '</label>'; }).join('') + '</fieldset>',
      },
      {
        id: 'invalid',
        title: 'Invalid',
        html: '<label class="yk21w-choice"><input type="radio" class="yk21w-radio" name="sc-r3" aria-invalid="true">Yes</label><label class="yk21w-choice"><input type="radio" class="yk21w-radio" name="sc-r3" aria-invalid="true">No</label>',
      },
    ],
  });

  S.add({
    id: 'separator',
    section: 'components',
    title: 'Separator',
    icon: 'minus',
    kind: 'CSS',
    keywords: 'separator divider rule line hr',
    blocks: [
      {
        id: 'both',
        title: 'Horizontal and Vertical',
        stack: true,
        html: '<p>Above</p><hr class="yk21w-separator"><div class="yk21w-stack yk21w-stack-row"><span>Left</span><span class="yk21w-separator yk21w-separator-vertical" role="separator" aria-orientation="vertical"></span><span>Right</span></div>',
      },
    ],
  });

  S.add({
    id: 'skeleton',
    section: 'components',
    title: 'Skeleton',
    icon: 'layout',
    kind: 'CSS',
    keywords: 'skeleton loading placeholder shimmer',
    blocks: [
      {
        id: 'card',
        title: 'Loading Card',
        html:
          '<div class="yk21w-card sc-max-sm" aria-busy="true" aria-label="Loading"><div class="yk21w-card-content yk21w-stack">' +
          '<div class="yk21w-stack yk21w-stack-row yk21w-stack-gap-3"><span class="yk21w-skeleton yk21w-skeleton-circle"></span><div class="yk21w-stack yk21w-stack-gap-1" style="flex:1"><span class="yk21w-skeleton yk21w-skeleton-text"></span><span class="yk21w-skeleton yk21w-skeleton-text"></span></div></div>' +
          '<span class="yk21w-skeleton yk21w-skeleton-block"></span></div></div>',
      },
    ],
  });

  S.add({
    id: 'slider',
    section: 'components',
    title: 'Slider',
    icon: 'settings',
    kind: 'CSS',
    keywords: 'slider range volume value',
    blocks: [
      {
        id: 'default',
        title: 'Default',
        stack: true,
        html:
          '<div class="yk21w-field sc-max-md"><label class="yk21w-label" for="sc-s1">Volume</label><input class="yk21w-slider" type="range" id="sc-s1" min="0" max="100" value="60"></div>' +
          '<div class="yk21w-slider-field sc-max-md"><label class="yk21w-label" for="sc-s2">Rating</label><input class="yk21w-slider" type="range" id="sc-s2" min="1" max="5" step="1" value="4"><div class="yk21w-slider-ticks"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div></div>' +
          '<div class="yk21w-field sc-max-md"><label class="yk21w-label" for="sc-s3">Disabled</label><input class="yk21w-slider" type="range" id="sc-s3" value="30" disabled></div>',
      },
    ],
  });

  S.add({
    id: 'spinner',
    section: 'components',
    title: 'Spinner',
    icon: 'refresh',
    kind: 'CSS',
    keywords: 'spinner loader loading busy full page',
    blocks: [
      {
        id: 'inline',
        title: 'Inline',
        html: '<span class="yk21w-spinner yk21w-spinner-sm" role="status" aria-label="Loading"></span><span class="yk21w-spinner" role="status" aria-label="Loading"></span><span class="yk21w-spinner yk21w-spinner-lg" role="status" aria-label="Loading"></span><span class="yk21w-stack yk21w-stack-row yk21w-stack-gap-2 yk21w-muted"><span class="yk21w-spinner yk21w-spinner-sm" aria-hidden="true"></span>Loading results</span>',
      },
      {
        id: 'page',
        title: 'Full Page',
        html: '<button class="yk21w-button yk21w-button-secondary" id="sc-spin-page">Show for two seconds</button>',
      },
      {
        id: 'content',
        title: 'In Place of Content',
        stack: true,
        html:
          '<div class="yk21w-button-group"><button class="yk21w-button yk21w-button-secondary" id="sc-spin-slow">Load in two seconds</button><button class="yk21w-button yk21w-button-secondary" id="sc-spin-fast">Load in 100ms</button></div>' +
          '<div class="yk21w-card sc-w-full" id="sc-spin-region" aria-live="polite"><div class="yk21w-card-content"><p>Report ready. Open it from the list or start a new one.</p></div></div>',
      },
    ],
    mount: function (root) {
      root.querySelector('#sc-spin-page').addEventListener('click', function () {
        var el = document.createElement('div');
        el.className = 'yk21w-spinner-page';
        el.setAttribute('role', 'status');
        el.innerHTML = '<span class="yk21w-spinner" aria-hidden="true"></span><p>Loading workspace</p>';
        document.body.appendChild(el);
        setTimeout(function () { el.remove(); }, 2000);
      });

      // The region swaps to the spinner at once; the spinner itself only shows if loading outlasts its delay.
      var region = root.querySelector('#sc-spin-region');
      var loaded = region.innerHTML;
      function load(ms) {
        region.innerHTML = '<div class="yk21w-spinner-content" role="status"><span class="yk21w-spinner" aria-hidden="true"></span><p>Loading report</p></div>';
        setTimeout(function () { region.innerHTML = loaded; }, ms);
      }
      root.querySelector('#sc-spin-slow').addEventListener('click', function () { load(2000); });
      root.querySelector('#sc-spin-fast').addEventListener('click', function () { load(100); });
    },
  });

  S.add({
    id: 'switch',
    section: 'components',
    title: 'Switch',
    icon: 'settings',
    kind: 'CSS',
    keywords: 'switch toggle on off setting',
    blocks: [
      {
        id: 'states',
        title: 'States',
        html:
          '<label class="yk21w-choice"><input type="checkbox" role="switch" class="yk21w-switch">Off</label>' +
          '<label class="yk21w-choice"><input type="checkbox" role="switch" class="yk21w-switch" checked>On</label>' +
          '<label class="yk21w-choice"><input type="checkbox" role="switch" class="yk21w-switch" disabled>Disabled</label>' +
          '<label class="yk21w-choice"><input type="checkbox" role="switch" class="yk21w-switch" checked disabled>On and disabled</label>',
      },
      {
        id: 'sizes',
        title: 'Sizes',
        html: ['yk21w-switch-sm', '', 'yk21w-switch-lg'].map(function (s, n) { return '<label class="yk21w-choice"><input type="checkbox" role="switch" class="yk21w-switch ' + s + '" checked>' + ['Small', 'Default', 'Large'][n] + '</label>'; }).join(''),
      },
    ],
  });

  S.add({
    id: 'textarea',
    section: 'components',
    title: 'Textarea',
    icon: 'type',
    kind: 'CSS',
    keywords: 'textarea multiline text comment message',
    blocks: [
      {
        id: 'default',
        title: 'Grows With Content',
        stack: true,
        html:
          '<textarea class="yk21w-textarea sc-max-md" aria-label="Message" placeholder="Write a message"></textarea>' +
          '<textarea class="yk21w-textarea sc-max-md" aria-label="Disabled" disabled>Disabled</textarea>' +
          '<textarea class="yk21w-textarea sc-max-md" aria-label="Invalid" aria-invalid="true">Too short</textarea>',
      },
    ],
  });

  S.add({
    id: 'toggle',
    section: 'components',
    title: 'Toggle',
    icon: 'star',
    kind: 'CSS',
    keywords: 'toggle pressed on off button',
    blocks: [
      {
        id: 'default',
        title: 'Default',
        html:
          '<label class="yk21w-toggle"><input type="checkbox">' + i('star') + 'Favourite</label>' +
          '<label class="yk21w-toggle"><input type="checkbox" checked>' + i('bell') + 'Notify</label>' +
          '<label class="yk21w-toggle"><input type="checkbox" disabled>Disabled</label>',
      },
      {
        id: 'sizes',
        title: 'Sizes',
        html: ['yk21w-toggle-sm', '', 'yk21w-toggle-lg'].map(function (s, n) { return '<label class="yk21w-toggle ' + s + '"><input type="checkbox">' + ['Small', 'Default', 'Large'][n] + '</label>'; }).join(''),
      },
      {
        id: 'icon',
        title: 'Icon Only',
        html:
          '<span class="yk21w-tooltip"><label class="yk21w-toggle yk21w-toggle-icon"><input type="checkbox" aria-label="Bold"><span aria-hidden="true" style="font-weight:700">B</span></label><span class="yk21w-tooltip-content" role="tooltip">Bold</span></span>' +
          '<span class="yk21w-tooltip"><label class="yk21w-toggle yk21w-toggle-icon"><input type="checkbox" aria-label="Pin" checked>' + i('heart') + '</label><span class="yk21w-tooltip-content" role="tooltip">Pin</span></span>',
      },
    ],
  });

  S.add({
    id: 'toggle-group',
    section: 'components',
    title: 'Toggle Group',
    icon: 'grid',
    kind: 'CSS',
    keywords: 'toggle group segmented single multiple',
    blocks: [
      {
        id: 'single',
        title: 'Single Choice',
        html:
          '<fieldset class="yk21w-toggle-group" aria-label="View">' +
          '<label class="yk21w-toggle"><input type="radio" name="sc-tg1" checked>' + i('list') + 'List</label>' +
          '<label class="yk21w-toggle"><input type="radio" name="sc-tg1">' + i('grid') + 'Grid</label>' +
          '<label class="yk21w-toggle"><input type="radio" name="sc-tg1">' + i('calendar') + 'Calendar</label></fieldset>',
      },
      {
        id: 'multiple',
        title: 'Multiple Choice',
        html:
          '<fieldset class="yk21w-toggle-group" aria-label="Days">' +
          ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(function (d, n) { return '<label class="yk21w-toggle"><input type="checkbox"' + (n % 2 ? '' : ' checked') + '>' + d + '</label>'; }).join('') +
          '</fieldset>',
      },
    ],
  });

  S.add({
    id: 'tooltip',
    section: 'components',
    title: 'Tooltip',
    icon: 'help',
    kind: 'CSS',
    keywords: 'tooltip hint hover focus anchor popup',
    blocks: [
      {
        id: 'placement',
        title: 'Placement',
        html:
          '<span class="yk21w-tooltip"><button class="yk21w-button yk21w-button-secondary">Top</button><span class="yk21w-tooltip-content" role="tooltip">Shown above by default</span></span>' +
          '<span class="yk21w-tooltip yk21w-tooltip-bottom"><button class="yk21w-button yk21w-button-secondary">Bottom</button><span class="yk21w-tooltip-content" role="tooltip">Shown below</span></span>' +
          '<span class="yk21w-tooltip yk21w-tooltip-start"><button class="yk21w-button yk21w-button-secondary">Start</button><span class="yk21w-tooltip-content" role="tooltip">Shown before</span></span>' +
          '<span class="yk21w-tooltip yk21w-tooltip-end"><button class="yk21w-button yk21w-button-secondary">End</button><span class="yk21w-tooltip-content" role="tooltip">Shown after</span></span>',
      },
      {
        id: 'icon',
        title: 'On Icon Buttons',
        html: S.iconButton('copy', 'Copy link') + S.iconButton('download', 'Download') + S.iconButton('trash', 'Delete'),
      },
    ],
  });
})();
