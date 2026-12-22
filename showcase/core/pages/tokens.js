// Design token pages: colours, typography, spacing, shape, icons, motion and layers.
(function () {
  var S = window.Showcase;

  // ---- Colours ----
  var groups = [
    { id: 'backgrounds', title: 'Backgrounds', tokens: ['bg', 'surface', 'surface-raised', 'surface-hover', 'surface-active', 'surface-disabled', 'surface-placeholder', 'emphasis', 'on-emphasis', 'backdrop', 'scrim'] },
    { id: 'text', title: 'Text', tokens: ['fg', 'fg-muted', 'fg-subtle', 'fg-disabled', 'fg-inverse'] },
    { id: 'borders', title: 'Borders and Focus', tokens: ['border', 'border-strong', 'border-hover', 'focus-ring'] },
    { id: 'primary', title: 'Primary', tokens: ['primary', 'primary-hover', 'primary-active', 'primary-fg', 'on-primary'] },
    { id: 'info', title: 'Info', tokens: ['info', 'info-hover', 'info-active', 'on-info', 'info-fg', 'info-accent'] },
    { id: 'success', title: 'Success', tokens: ['success', 'success-hover', 'success-active', 'on-success', 'success-fg', 'success-accent'] },
    { id: 'warning', title: 'Warning', tokens: ['warning', 'warning-hover', 'warning-active', 'on-warning', 'warning-fg', 'warning-accent'] },
    { id: 'error', title: 'Error', tokens: ['error', 'error-hover', 'error-active', 'on-error', 'error-fg', 'error-accent'] },
    { id: 'data', title: 'Data', tokens: ['data-1', 'data-2', 'data-3', 'data-4', 'data-5', 'data-6', 'data-7', 'data-8'] },
    { id: 'code', title: 'Code', tokens: ['code-bg', 'code-fg', 'code-keyword', 'code-string', 'code-number', 'code-comment', 'code-function', 'code-tag', 'code-attr'] },
    { id: 'tooltip', title: 'Tooltip', tokens: ['tooltip-bg', 'tooltip-fg'] },
  ];

  function tokenRow(name) {
    return (
      '<div class="sc-token"><span class="sc-swatch" style="background: var(--yk21w-' + name + ')" data-swatch></span>' +
      '<span class="sc-token-name">--yk21w-' + name + '</span><span class="sc-token-value" data-value></span></div>'
    );
  }

  function bothModes(tokens) {
    return (
      '<div class="sc-modes sc-w-full">' +
      ['light', 'dark']
        .map(function (m) {
          return (
            '<div class="sc-mode-panel" data-theme="' + m + '"><p class="sc-mode-title">' + (m === 'light' ? 'Light' : 'Dark') + '</p>' +
            tokens.map(tokenRow).join('') + '</div>'
          );
        })
        .join('') +
      '</div>'
    );
  }

  var steps = ['300', '400', '500', '600', '700', '800', '900', '950'];
  var neutralSteps = ['0', '100', '150', '200', '300', '400', '500', '600', '700', '750', '800', '850', '900', '950', '1000'];

  function scale(name, list) {
    return (
      '<div class="sc-scale">' +
      list
        .map(function (s) {
          return (
            '<div class="sc-scale-step"><span class="sc-scale-chip sc-swatch" style="width:auto;background: var(--yk21w-' + name + '-' + s + ')" data-swatch></span>' +
            '<span class="sc-token-name">' + name + '-' + s + '</span><span class="sc-token-value" data-value></span></div>'
          );
        })
        .join('') +
      '</div>'
    );
  }

  function fillValues(root) {
    // Read every colour before writing any value: interleaving them forces a style recalculation per swatch.
    var swatches = Array.prototype.slice.call(root.querySelectorAll('[data-swatch]'));
    var colours = swatches.map(function (sw) { return getComputedStyle(sw).backgroundColor; });
    swatches.forEach(function (sw, i) {
      var out = sw.parentElement.querySelector('[data-value]');
      if (out) out.textContent = S.toHex(colours[i]);
    });
  }

  // Seed limits: lightness keeps white text readable on primary fills; chroma stays vivid without clipping.
  var SEED = { h: 260, l: 43.2, c: 0.105 };
  var LIMITS = {
    h: { min: 0, max: 359, step: 1, label: 'Hue', unit: '' },
    l: { min: 42, max: 56, step: 0.1, label: 'Lightness', unit: '%' },
    c: { min: 0.1, max: 0.25, step: 0.001, label: 'Chroma', unit: '' },
  };

  function seedField(key) {
    var lim = LIMITS[key];
    return (
      '<div class="yk21w-field"><label class="yk21w-label" for="sc-seed-' + key + '">' + lim.label + (lim.unit ? ' (' + lim.unit + ')' : '') + '</label>' +
      '<input class="yk21w-input" type="number" id="sc-seed-' + key + '" data-seed="' + key + '" min="' + lim.min + '" max="' + lim.max + '" step="' + lim.step + '" value="' + SEED[key] + '" inputmode="decimal" aria-describedby="sc-seed-' + key + '-m">' +
      '<p class="yk21w-help" id="sc-seed-' + key + '-m">' + lim.min + ' to ' + lim.max + '</p></div>'
    );
  }

  S.add({
    id: 'colours',
    section: 'tokens',
    title: 'Colours',
    icon: 'palette',
    keywords: 'color colour tokens palette primary seed status data dark light',
    blocks: [
      {
        id: 'seed',
        title: 'Primary Seed',
        stack: true,
        html:
          '<input class="yk21w-slider" type="range" id="sc-hue" min="0" max="359" value="' + SEED.h + '" aria-label="Hue">' +
          '<div class="sc-seed">' + seedField('h') + seedField('l') + seedField('c') +
          '<div class="yk21w-button-group"><button type="button" class="yk21w-button yk21w-button-secondary" id="sc-hue-reset">Reset to default</button></div>' +
          '</div>' +
          '<p class="sc-token-name" id="sc-seed-out"></p>' +
          scale('primary', steps) +
          scale('primary-dark', ['600', '700', '800']) +
          '<div class="yk21w-button-group"><button class="yk21w-button">Primary</button><button class="yk21w-button yk21w-button-secondary">Secondary</button><button class="yk21w-button yk21w-button-tertiary">Tertiary</button><a class="yk21w-link" href="#">Link text</a></div>',
      },
      { id: 'neutral', title: 'Neutral Palette', html: scale('neutral', neutralSteps) },
      { id: 'cyan', title: 'Cyan Palette', html: scale('cyan', steps) },
      { id: 'green', title: 'Green Palette', html: scale('green', steps) },
      { id: 'amber', title: 'Amber Palette', html: scale('amber', steps) },
      { id: 'red', title: 'Red Palette', html: scale('red', steps) },
    ]
      .concat(
        groups.map(function (g) {
          return { id: g.id, title: g.title, plain: true, html: bothModes(g.tokens) };
        })
      )
      .concat([
        {
          id: 'header-footer',
          title: 'Header and Footer',
          plain: true,
          html:
            '<div class="sc-mode-panel sc-w-full"><p class="sc-mode-title">Both modes</p>' +
            ['header-bg', 'header-fg', 'header-fg-muted', 'header-hover', 'header-border', 'footer-bg', 'footer-fg', 'footer-fg-muted', 'footer-border'].map(tokenRow).join('') +
            '</div>',
        },
      ]),
    mount: function (root) {
      fillValues(root);
      var slider = root.querySelector('#sc-hue');
      var out = root.querySelector('#sc-seed-out');
      var inputs = {};
      ['h', 'l', 'c'].forEach(function (k) { inputs[k] = root.querySelector('#sc-seed-' + k); });

      // Start from whatever seed the page already uses.
      var current = document.documentElement.style.getPropertyValue('--yk21w-primary-seed');
      var m = /oklch\(\s*([\d.]+)%\s+([\d.]+)\s+([\d.]+)/.exec(current);
      var seed = m ? { l: +m[1], c: +m[2], h: +m[3] } : { h: SEED.h, l: SEED.l, c: SEED.c };

      function valid(k, raw) {
        var lim = LIMITS[k];
        var v = Number(raw);
        return raw !== '' && !isNaN(v) && v >= lim.min && v <= lim.max;
      }

      function apply() {
        var value = 'oklch(' + seed.l + '% ' + seed.c + ' ' + seed.h + ')';
        if (seed.h === SEED.h && seed.l === SEED.l && seed.c === SEED.c) document.documentElement.style.removeProperty('--yk21w-primary-seed');
        else document.documentElement.style.setProperty('--yk21w-primary-seed', value);
        out.textContent = '--yk21w-primary-seed: ' + value + ';';
        fillValues(root);
      }

      function show() {
        slider.value = seed.h;
        ['h', 'l', 'c'].forEach(function (k) { mark(k, true); inputs[k].value = seed[k]; });
      }

      function mark(k, ok) {
        var lim = LIMITS[k];
        var msg = root.querySelector('#sc-seed-' + k + '-m');
        inputs[k].setAttribute('aria-invalid', String(!ok));
        msg.className = ok ? 'yk21w-help' : 'yk21w-field-message yk21w-field-message-error';
        msg.innerHTML = ok ? lim.min + ' to ' + lim.max : S.icon('error') + 'Enter a value from ' + lim.min + ' to ' + lim.max;
      }

      // Typing applies valid values at once and flags the rest; leaving the field snaps it back into range.
      ['h', 'l', 'c'].forEach(function (k) {
        var lim = LIMITS[k];
        inputs[k].addEventListener('input', function () {
          var ok = valid(k, inputs[k].value);
          mark(k, ok);
          if (!ok) return;
          seed[k] = Number(inputs[k].value);
          if (k === 'h') slider.value = seed.h;
          apply();
        });
        inputs[k].addEventListener('change', function () {
          var v = Number(inputs[k].value);
          if (isNaN(v) || inputs[k].value === '') v = seed[k];
          v = Math.min(lim.max, Math.max(lim.min, v));
          seed[k] = k === 'c' ? Math.round(v * 1000) / 1000 : k === 'l' ? Math.round(v * 10) / 10 : Math.round(v);
          show();
          apply();
        });
      });

      slider.addEventListener('input', function () {
        seed.h = Number(slider.value);
        inputs.h.value = seed.h;
        mark('h', true);
        apply();
      });

      root.querySelector('#sc-hue-reset').addEventListener('click', function () {
        seed = { h: SEED.h, l: SEED.l, c: SEED.c };
        show();
        apply();
      });

      show();
      apply();
    },
    onTheme: fillValues,
  });

  // ---- Typography ----
  var sizes = [
    ['text-4xl', 48, 56, 'Display'],
    ['text-3xl', 40, 48, 'Hero heading'],
    ['text-2xl', 32, 40, 'Page heading'],
    ['text-xl', 24, 32, 'Section heading'],
    ['text-lg', 20, 28, 'Lead text and small headings'],
    ['text-md', 16, 24, 'Body text and controls'],
    ['text-xs', 12, 16, 'Captions and help text'],
  ];

  S.add({
    id: 'typography',
    section: 'tokens',
    title: 'Typography',
    icon: 'type',
    keywords: 'font type text heading crete round onest size line height weight',
    blocks: [
      {
        id: 'families',
        title: 'Families',
        stack: true,
        html:
          '<div class="sc-type-row"><span class="sc-token-name">--yk21w-font-heading</span><span class="sc-type-sample" style="font-family:var(--yk21w-font-heading);font-size:var(--yk21w-text-2xl);line-height:var(--yk21w-leading-2xl)">Crete Round for Headings</span></div>' +
          '<div class="sc-type-row"><span class="sc-token-name">--yk21w-font-body</span><span class="sc-type-sample" style="font-size:var(--yk21w-text-xl);line-height:var(--yk21w-leading-xl)">Onest for body text and interface</span></div>' +
          '<div class="sc-type-row"><span class="sc-token-name">--yk21w-font-code</span><span class="sc-type-sample" style="font-family:var(--yk21w-font-code)">const theme = \'light\';</span></div>',
      },
      {
        id: 'headings',
        title: 'Headings',
        stack: true,
        html: sizes.slice(0, 5)
          .map(function (s) {
            return '<div class="sc-type-row"><span class="sc-token-name">' + s[0] + ' ' + s[1] + ' / ' + s[2] + '</span><span class="sc-type-sample" style="font-family:var(--yk21w-font-heading);font-size:var(--yk21w-' + s[0] + ');line-height:var(--yk21w-leading-' + s[0].slice(5) + ')">' + s[3].replace(/\b\w/g, function (c) { return c.toUpperCase(); }).replace(/ And /g, ' and ') + '</span></div>';
          })
          .join(''),
      },
      {
        id: 'body',
        title: 'Body',
        stack: true,
        html: sizes.slice(4)
          .map(function (s) {
            return '<div class="sc-type-row"><span class="sc-token-name">' + s[0] + ' ' + s[1] + ' / ' + s[2] + '</span><span class="sc-type-sample" style="font-size:var(--yk21w-' + s[0] + ');line-height:var(--yk21w-leading-' + s[0].slice(5) + ')">' + s[3] + '</span></div>';
          })
          .join(''),
      },
      {
        id: 'weights',
        title: 'Weights',
        stack: true,
        html:
          '<div class="sc-type-row"><span class="sc-token-name">weight-regular 400</span><span style="font-weight:var(--yk21w-weight-regular)">Regular for running text</span></div>' +
          '<div class="sc-type-row"><span class="sc-token-name">weight-medium 500</span><span style="font-weight:var(--yk21w-weight-medium)">Medium for labels and buttons</span></div>' +
          '<div class="sc-type-row"><span class="sc-token-name">weight-semibold 600</span><span style="font-weight:var(--yk21w-weight-semibold)">Semibold for emphasis</span></div>',
      },
      {
        id: 'single-line',
        title: 'Headings Stay on One Line',
        stack: true,
        html:
          '<div class="sc-max-sm" style="border:1px dashed var(--yk21w-border-strong);padding:var(--yk21w-space-3);border-radius:var(--yk21w-radius-sm)">' +
          '<h2>A Heading That Is Far Too Long for the Space It Has</h2></div>',
      },
    ],
  });

  // ---- Spacing ----
  var spaces = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24];
  S.add({
    id: 'spacing',
    section: 'tokens',
    title: 'Spacing',
    icon: 'grid',
    keywords: 'space spacing padding margin gap size control height',
    blocks: [
      {
        id: 'scale',
        title: 'Scale',
        stack: true,
        html: spaces
          .map(function (n) {
            return '<div class="sc-space-row"><span class="sc-token-name">space-' + n + '</span><span class="sc-token-value">' + n * 4 + 'px</span><span class="sc-space-bar" style="width:var(--yk21w-space-' + n + ')"></span></div>';
          })
          .join(''),
      },
      {
        id: 'controls',
        title: 'Control Heights',
        html:
          '<button class="yk21w-button yk21w-button-sm">Small 32</button><button class="yk21w-button">Default 40</button><button class="yk21w-button yk21w-button-lg">Large 48</button>',
      },
    ],
  });

  // ---- Shape ----
  S.add({
    id: 'shape',
    section: 'tokens',
    title: 'Borders and Radius',
    icon: 'layout',
    keywords: 'border radius corner round circle outline focus shape',
    blocks: [
      {
        id: 'radius',
        title: 'Radius',
        html: [['radius-sm', '4px'], ['radius-md', '8px'], ['radius-lg', '12px'], ['radius-full', 'circle']]
          .map(function (r) {
            return '<div class="sc-shape-caption"><div class="sc-shape" style="border-radius:var(--yk21w-' + r[0] + ')">' + r[1] + '</div><span class="sc-token-name">' + r[0] + '</span></div>';
          })
          .join(''),
      },
      {
        id: 'borders',
        title: 'Borders',
        html:
          '<div class="sc-shape-caption"><div class="sc-shape" style="border-width:var(--yk21w-border-width);border-radius:var(--yk21w-radius-md)">1px</div><span class="sc-token-name">border-width</span></div>' +
          '<div class="sc-shape-caption"><div class="sc-shape" style="border-radius:var(--yk21w-radius-md)">2px</div><span class="sc-token-name">border-width-strong</span></div>',
      },
      {
        id: 'focus',
        title: 'Focus',
        html: '<button class="yk21w-button" style="outline:var(--yk21w-border-width-strong) solid var(--yk21w-focus-ring);outline-offset:2px">Filled, ring apart</button>' +
          '<button class="yk21w-button yk21w-button-secondary" style="outline:var(--yk21w-border-width-strong) solid var(--yk21w-focus-ring);outline-offset:-2px">Outlined, ring on the border</button><input class="yk21w-input sc-max-sm" style="--_border:var(--yk21w-primary);outline:var(--yk21w-border-width-strong) solid var(--yk21w-focus-ring);outline-offset:-1px" value="Focused input">',
      },
    ],
  });

  // ---- Icons ----
  S.add({
    id: 'icons',
    section: 'tokens',
    title: 'Icons',
    icon: 'star',
    keywords: 'icon svg sprite glyph symbol',
    blocks: [
      { id: 'set', title: 'Set', plain: true, html: '<div class="sc-icon-grid" id="sc-icons"></div>' },
      {
        id: 'sizes',
        title: 'Sizes',
        html:
          S.icon('calendar', 'yk21w-icon-sm') + '<span class="sc-token-name">16</span>' +
          S.icon('calendar') + '<span class="sc-token-name">20</span>' +
          S.icon('calendar', 'yk21w-icon-lg') + '<span class="sc-token-name">24</span>',
      },
    ],
    mount: function (root) {
      var grid = root.querySelector('#sc-icons');
      grid.innerHTML = (window.yk21wIcons || [])
        .map(function (n) {
          return '<button type="button" class="sc-icon-tile" data-icon="' + n + '">' + S.icon(n) + '<span>' + n + '</span></button>';
        })
        .join('');
      grid.addEventListener('click', function (e) {
        var tile = e.target.closest('[data-icon]');
        if (!tile) return;
        var name = tile.getAttribute('data-icon');
        var label = tile.querySelector('span');
        if (navigator.clipboard) navigator.clipboard.writeText(name).catch(function () {});
        label.textContent = 'Copied';
        setTimeout(function () { label.textContent = name; }, 1200);
      });
    },
  });

  // ---- Motion ----
  S.add({
    id: 'motion',
    section: 'tokens',
    title: 'Motion',
    icon: 'play',
    keywords: 'motion animation duration easing transition reduced',
    blocks: [
      {
        id: 'durations',
        title: 'Durations',
        stack: true,
        html: [['duration-fast', '120ms'], ['duration-base', '200ms'], ['duration-slow', '320ms']]
          .map(function (d) {
            return '<div class="yk21w-stack yk21w-stack-gap-1"><span class="sc-token-name">' + d[0] + ' ' + d[1] + '</span>' +
              '<div class="sc-motion-track"><span class="sc-motion-dot" style="transition: inset-inline-start calc(var(--yk21w-' + d[0] + ') * 3) var(--yk21w-ease)"></span></div></div>';
          })
          .join('') + '<p class="yk21w-muted yk21w-text-xs">Hover a track. Shown at three times the real duration.</p>',
      },
    ],
  });

  // ---- Layers ----
  S.add({
    id: 'layers',
    section: 'tokens',
    title: 'Layers',
    icon: 'layout',
    keywords: 'z-index layer stacking top layer',
    blocks: [
      {
        id: 'order',
        title: 'Order',
        stack: true,
        html: [['layer-toast', '400', 'Toast stack'], ['layer-popover', '300', 'Popovers, menus and tooltips outside the top layer'], ['layer-sidebar', '200', 'Off-canvas sidebar'], ['layer-sticky', '100', 'Sticky headers']]
          .map(function (l) {
            return '<div class="sc-space-row"><span class="sc-token-name">' + l[0] + '</span><span class="sc-token-value">' + l[1] + '</span><span>' + l[2] + '</span></div>';
          })
          .join(''),
      },
    ],
  });
})();
