// Component pages, third set: files, dates, media, pickers, data table, scroller, tree and navigation menu.
(function () {
  var S = window.Showcase;
  var i = S.icon;
  var tones = ['info', 'success', 'warning', 'error'];
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };

  function attachment(name, meta, state, media, extra) {
    return (
      '<li class="yk21w-attachment" data-state="' + state + '"><span class="yk21w-attachment-media">' + media + '</span>' +
      '<div class="yk21w-attachment-body"><span class="yk21w-attachment-name">' + name + '</span><span class="yk21w-attachment-meta">' + meta + '</span>' + (extra || '') + '</div>' +
      '<div class="yk21w-attachment-actions">' +
      S.iconButton('refresh', 'Retry upload', { size: 'yk21w-button-sm', attrs: 'data-yk21w-attachment-action="retry"' }) +
      (state === 'done' ? S.iconButton('download', 'Download', { size: 'yk21w-button-sm' }) : '') +
      S.iconButton('trash', 'Remove file', { size: 'yk21w-button-sm', attrs: 'data-yk21w-attachment-action="remove"' }) +
      '</div></li>'
    );
  }

  S.add({
    id: 'attachment',
    section: 'components',
    title: 'Attachment',
    icon: 'paperclip',
    kind: 'Component',
    keywords: 'attachment file image upload progress',
    blocks: [
      {
        id: 'states',
        title: 'Upload States',
        plain: true,
        html:
          '<ul class="yk21w-attachment-list sc-w-full">' +
          attachment('quarterly-report.pdf', '<span>2.4 MB</span><span>PDF</span>', 'done', i('file')) +
          attachment('brand-guidelines.zip', '<span>18 MB</span><span>64%</span>', 'uploading', i('file'), '<progress class="yk21w-progress" max="100" value="64" aria-label="Upload progress"></progress>') +
          attachment('holiday-video.mov', '<span>1.2 GB</span><span>Larger than 500 MB</span>', 'failed', i('file')) +
          '</ul>',
      },
      {
        id: 'image',
        title: 'Image',
        plain: true,
        html:
          '<ul class="yk21w-attachment-list sc-w-full">' +
          ['data-1', 'data-3', 'data-7']
            .map(function (c, n) {
              return '<li class="yk21w-attachment yk21w-attachment-image" data-state="done"><span class="yk21w-attachment-media" style="background:var(--yk21w-' + c + ');color:var(--yk21w-on-primary)">' + i('image', 'yk21w-icon-lg') + '</span>' +
                '<div class="yk21w-attachment-row"><div class="yk21w-attachment-body"><span class="yk21w-attachment-name">photo-' + (n + 1) + '.jpg</span><span class="yk21w-attachment-meta"><span>' + (n + 2) + '.1 MB</span><span>JPG</span></span></div>' +
                S.iconButton('trash', 'Remove image', { size: 'yk21w-button-sm', attrs: 'data-yk21w-attachment-action="remove"' }) + '</div></li>';
            })
            .join('') +
          '</ul>',
      },
    ],
  });

  S.add({
    id: 'calendar',
    section: 'components',
    title: 'Calendar',
    icon: 'calendar',
    kind: 'Component',
    keywords: 'calendar date month day range',
    blocks: [
      {
        id: 'single',
        title: 'Single Date',
        html: '<div class="yk21w-calendar yk21w-calendar-bordered" data-yk21w-calendar data-mode="single" id="sc-cal-1"></div><p class="yk21w-muted" id="sc-cal-1-out">No date chosen</p>',
      },
      {
        id: 'range',
        title: 'Range With Limits',
        html: '<div class="yk21w-calendar yk21w-calendar-bordered" data-yk21w-calendar data-mode="range" id="sc-cal-2"></div><p class="yk21w-muted" id="sc-cal-2-out">Only the next 60 days can be chosen.</p>',
      },
    ],
    mount: function (root) {
      var c = window.yk21w.calendar;
      var t = new Date();
      var cal2 = root.querySelector('#sc-cal-2');
      cal2.setAttribute('data-min', c.iso(t));
      cal2.setAttribute('data-max', c.iso(new Date(t.getFullYear(), t.getMonth(), t.getDate() + 60)));
      c.render(cal2, false);
      root.addEventListener('yk21w-date', function (e) {
        if (e.target.id === 'sc-cal-1') root.querySelector('#sc-cal-1-out').textContent = c.format(c.parse(e.detail.value));
        if (e.target.id === 'sc-cal-2') root.querySelector('#sc-cal-2-out').textContent = e.detail.end ? c.format(c.parse(e.detail.start)) + ' to ' + c.format(c.parse(e.detail.end)) : 'Now choose the end date';
      });
    },
  });

  function slide(color, title) {
    return '<div class="yk21w-carousel-slide"><div style="display:grid;place-items:center;aspect-ratio:16/7;min-height:160px;background:var(--yk21w-' + color + ');color:var(--yk21w-on-primary);font-family:var(--yk21w-font-heading);font-size:var(--yk21w-text-2xl);line-height:var(--yk21w-leading-2xl)">' + title + '</div></div>';
  }
  S.add({
    id: 'carousel',
    section: 'components',
    title: 'Carousel',
    icon: 'image',
    kind: 'Component',
    keywords: 'carousel slider slides swipe gallery autoplay',
    blocks: [
      {
        id: 'default',
        title: 'Swipe, Buttons and Autoplay',
        plain: true,
        html: '<div class="yk21w-carousel sc-w-full" data-yk21w-carousel data-autoplay="5000" data-loop aria-label="Highlights"><div class="yk21w-carousel-track">' + slide('data-1', 'Plan') + slide('data-7', 'Design') + slide('data-3', 'Build') + slide('data-2', 'Ship') + '</div></div>',
      },
      {
        id: 'multi',
        title: 'Several per View',
        plain: true,
        html: '<div class="yk21w-carousel yk21w-carousel-multi sc-w-full" data-yk21w-carousel aria-label="Projects"><div class="yk21w-carousel-track">' + [1, 2, 3, 4, 5, 6].map(function (n) { return slide('data-' + n, 'Project ' + n); }).join('') + '</div></div>',
      },
    ],
  });

  var tsSample = "import { Component, input } from '@angular/core';\n\n// A button that shows a spinner while busy\n@Component({ selector: 'yk21w-save', template: '<button class=\"yk21w-button\">Save</button>' })\nexport class SaveButton {\n  busy = input(false);\n  count = 42;\n}";
  S.add({
    id: 'code-block',
    section: 'components',
    title: 'Code Block',
    icon: 'code',
    kind: 'Component',
    keywords: 'code block syntax highlight copy terminal diff line numbers',
    blocks: [
      {
        id: 'header',
        title: 'Header, Line Numbers and Copy',
        plain: true,
        html:
          '<figure class="yk21w-code sc-w-full" data-yk21w-code data-lang="ts" data-line-numbers><div class="yk21w-code-header">' + i('file') + '<span class="yk21w-code-title">save-button.ts</span>' +
          S.iconButton('copy', 'Copy code', { size: 'yk21w-button-sm', attrs: 'data-yk21w-code-copy' }) + '</div><pre><code>' + S.escape(tsSample) + '</code></pre></figure>',
      },
      {
        id: 'languages',
        title: 'HTML and CSS',
        plain: true,
        html:
          '<div class="yk21w-grid yk21w-grid-lg sc-w-full">' +
          '<figure class="yk21w-code" data-yk21w-code data-lang="html"><pre><code>' + S.escape('<!-- Primary button -->\n<button class="yk21w-button" type="submit">\n  Save changes\n</button>') + '</code></pre></figure>' +
          '<figure class="yk21w-code" data-yk21w-code data-lang="css"><pre><code>' + S.escape(':root {\n  /* Re-theme everything */\n  --yk21w-primary-seed: oklch(53% 0.21 263);\n}\n.card { padding: 16px; }') + '</code></pre></figure></div>',
      },
      {
        id: 'terminal',
        title: 'Terminal',
        plain: true,
        html:
          '<figure class="yk21w-code sc-w-full" data-yk21w-code data-terminal><div class="yk21w-code-header">' + i('terminal') + '<span class="yk21w-code-title">Terminal</span>' +
          S.iconButton('copy', 'Copy commands', { size: 'yk21w-button-sm', attrs: 'data-yk21w-code-copy' }) + '</div><pre><code>' + S.escape('$ npm run build\nbuilt in 42ms\n$ npm run dev --silent\nwatching for changes') + '</code></pre></figure>',
      },
      {
        id: 'diff',
        title: 'Diff',
        plain: true,
        html: '<figure class="yk21w-code sc-w-full" data-yk21w-code data-lang="css" data-diff><pre><code>' + S.escape(' .yk21w-spinner {\n-  border: 2px solid var(--yk21w-border);\n+  display: inline-grid;\n+  width: var(--_size);\n }') + '</code></pre></figure>',
      },
    ],
  });

  var frameworks = ['Angular', 'Astro', 'Ember', 'Next', 'Nuxt', 'Preact', 'Qwik', 'React', 'Remix', 'Solid', 'Svelte', 'Vue'];
  function combobox(id, attrs, label, placeholder) {
    return (
      '<div class="yk21w-combobox" data-yk21w-combobox ' + attrs + '><label class="yk21w-label" for="' + id + '">' + label + '</label>' +
      '<div class="yk21w-input-group">' + i('search') + '<input class="yk21w-input" id="' + id + '" role="combobox" aria-controls="' + id + '-list" aria-autocomplete="list" autocomplete="off" placeholder="' + placeholder + '"></div>' +
      '<ul class="yk21w-listbox yk21w-combobox-panel" id="' + id + '-list" role="listbox" popover="manual" aria-label="' + label + '">' +
      frameworks.map(function (f) { return '<li class="yk21w-option" role="option" data-value="' + f.toLowerCase() + '">' + f + '</li>'; }).join('') +
      '</ul></div>'
    );
  }
  S.add({
    id: 'combobox',
    section: 'components',
    title: 'Combobox',
    icon: 'search',
    kind: 'Component',
    keywords: 'combobox autocomplete select search filter typeahead multiple tags',
    blocks: [
      { id: 'single', title: 'Single', html: combobox('sc-cb-1', '', 'Framework', 'Search frameworks') },
      { id: 'multiple', title: 'Multiple With Free Text', html: combobox('sc-cb-2', 'data-multiple data-free', 'Tech stack', 'Type and press Enter') },
    ],
  });

  S.add({
    id: 'command',
    section: 'components',
    title: 'Command',
    icon: 'keyboard',
    kind: 'Component',
    keywords: 'command palette search quick open shortcut',
    blocks: [
      {
        id: 'default',
        title: 'Palette',
        html:
          '<button class="yk21w-button yk21w-button-secondary" onclick="yk21w.command.open(\'sc-cmd\')">' + i('search') + 'Open the showcase palette</button>' +
          '<span class="yk21w-kbd-combo"><kbd class="yk21w-kbd">Ctrl</kbd><kbd class="yk21w-kbd">K</kbd></span>',
      },
    ],
  });

  S.add({
    id: 'data-table',
    section: 'components',
    title: 'Data Table',
    icon: 'grid',
    kind: 'Component',
    keywords: 'data table grid sort filter search pagination selection',
    blocks: [{ id: 'default', title: 'Search, Filters, Sorting and Pages', plain: true, html: '<div id="sc-dt" class="sc-w-full"></div>' }],
    mount: function (root) {
      var first = ['Ada', 'Grace', 'Katherine', 'Margaret', 'Alan', 'Hedy', 'Radia', 'Barbara', 'Frances', 'Dorothy', 'Edsger', 'Donald'];
      var last = ['Lovelace', 'Hopper', 'Johnson', 'Hamilton', 'Turing', 'Lamarr', 'Perlman', 'Liskov', 'Allen', 'Vaughan', 'Dijkstra', 'Knuth'];
      var teams = ['Design', 'Engineering', 'Research', 'Support'];
      var statuses = ['Active', 'Away', 'Offline'];
      var rows = [];
      for (var n = 0; n < 57; n++) {
        rows.push({ name: first[n % 12] + ' ' + last[(n * 5) % 12], team: teams[n % 4], status: statuses[(n * 7) % 3], commits: (n * 137) % 2400 + 12, joined: 2018 + (n % 8) });
      }
      window.yk21w.dataTable(root.querySelector('#sc-dt'), {
        rows: rows,
        selectable: true,
        pageSize: 10,
        searchLabel: 'Search people',
        filters: [{ key: 'team', label: 'Team', options: teams }, { key: 'status', label: 'Status', options: statuses }],
        columns: [
          { key: 'name', label: 'Name', sortable: true },
          { key: 'team', label: 'Team', sortable: true },
          { key: 'status', label: 'Status', render: function (v) { var t = { Active: 'success', Away: 'warning', Offline: '' }[v]; return '<span class="yk21w-marker-status' + (t ? ' yk21w-' + t : '') + '">' + i(t || 'clock') + v + '</span>'; } },
          { key: 'commits', label: 'Commits', sortable: true, align: 'end' },
          { key: 'joined', label: 'Joined', sortable: true, align: 'end' },
        ],
      });
    },
  });

  S.add({
    id: 'date-picker',
    section: 'components',
    title: 'Date Picker',
    icon: 'calendar',
    kind: 'Component',
    keywords: 'date picker calendar range presets input',
    blocks: [
      {
        id: 'single',
        title: 'Single Date',
        html:
          '<div class="yk21w-field sc-max-sm"><label class="yk21w-label" for="sc-dp-1">Due date</label>' +
          '<div class="yk21w-date-picker" data-yk21w-date-picker data-mode="single" data-presets><div class="yk21w-popover-anchor"><div class="yk21w-input-group">' + i('calendar') +
          '<input class="yk21w-input" id="sc-dp-1" readonly placeholder="Pick a date"></div><div class="yk21w-popover yk21w-date-panel" popover></div></div></div></div>',
      },
      {
        id: 'range',
        title: 'Range With Presets',
        html:
          '<div class="yk21w-field sc-max-sm"><label class="yk21w-label" for="sc-dp-2">Reporting period</label>' +
          '<div class="yk21w-date-picker" data-yk21w-date-picker data-mode="range" data-presets><div class="yk21w-popover-anchor"><div class="yk21w-input-group">' + i('calendar') +
          '<input class="yk21w-input" id="sc-dp-2" readonly placeholder="Pick a date range"></div><div class="yk21w-popover yk21w-date-panel" popover></div></div></div></div>',
      },
    ],
  });

  S.add({
    id: 'file-upload',
    section: 'components',
    title: 'File Upload',
    icon: 'upload',
    kind: 'Component',
    keywords: 'file upload drop zone drag attachment',
    blocks: [
      {
        id: 'default',
        title: 'Drop Zone',
        stack: true,
        html:
          '<div class="yk21w-upload sc-max-md"><label class="yk21w-dropzone" data-yk21w-dropzone data-max-size="5242880" data-yk21w-upload-list="sc-up-list">' +
          '<input type="file" multiple accept="image/*,.pdf">' +
          '<span class="yk21w-dropzone-icon">' + i('upload', 'yk21w-icon-lg') + '</span><span class="yk21w-dropzone-title">Drop files here or <u>browse</u></span>' +
          '<span class="yk21w-dropzone-hint">Images and PDFs up to 5 MB</span></label><ul class="yk21w-attachment-list" id="sc-up-list" aria-live="polite"></ul></div>',
      },
    ],
    mount: function (root) {
      root.addEventListener('yk21w-files', function (e) {
        e.detail.items.forEach(function (li, n) {
          var pct = 0;
          var fails = li._yk21wFile.name.toLowerCase().indexOf('fail') !== -1;
          var t = setInterval(function () {
            pct += 12 + n * 4;
            if (fails && pct > 50) { clearInterval(t); window.yk21w.attachment.fail(li, 'Connection lost'); return; }
            if (pct >= 100) { clearInterval(t); window.yk21w.attachment.done(li); return; }
            window.yk21w.attachment.progress(li, pct);
          }, 240);
        });
      });
    },
  });

  S.add({
    id: 'input-otp',
    section: 'components',
    title: 'Input OTP',
    icon: 'lock',
    kind: 'Component',
    keywords: 'otp one time password code verification pin',
    blocks: [
      {
        id: 'lengths',
        title: 'Four, Six and Eight',
        stack: true,
        html:
          '<div class="yk21w-otp" data-yk21w-otp data-length="4" role="group" aria-label="Four digit code"></div>' +
          '<div class="yk21w-otp" data-yk21w-otp data-length="6" role="group" aria-label="Six digit code" id="sc-otp-6"></div>' +
          '<div class="yk21w-otp" data-yk21w-otp data-length="8" data-type="alphanumeric" role="group" aria-label="Recovery code"></div>' +
          '<p class="yk21w-muted yk21w-text-xs sc-hint" id="sc-otp-out">Paste a code into any box. Try 123456 in the second row.</p>',
      },
      {
        id: 'events',
        title: 'Events',
        stack: true,
        html: tones.map(function (t) { return '<div class="yk21w-otp yk21w-' + t + '" data-yk21w-otp data-length="4" role="group" aria-label="' + cap(t) + ' code"></div>'; }).join(''),
      },
    ],
    mount: function (root) {
      root.addEventListener('yk21w-otp-complete', function (e) {
        if (e.target.id !== 'sc-otp-6') return;
        var ok = e.detail.value === '123456';
        e.target.classList.toggle('yk21w-success', ok);
        e.target.classList.toggle('yk21w-error', !ok);
        root.querySelector('#sc-otp-out').textContent = ok ? 'Code accepted.' : 'That code is not right. Try 123456.';
      });
    },
  });

  function chatTurn(who, text, end) {
    return (
      '<div class="yk21w-message' + (end ? ' yk21w-message-end' : '') + '">' + (end ? '' : '<span class="yk21w-avatar yk21w-avatar-sm" role="img" aria-label="' + who + '">' + who.slice(0, 2).toUpperCase() + '</span>') +
      '<div class="yk21w-message-body"><div class="yk21w-message-header"><span class="yk21w-message-author">' + who + '</span></div><div class="yk21w-bubble' + (end ? ' yk21w-bubble-primary' : '') + '">' + text + '</div></div></div>'
    );
  }
  S.add({
    id: 'message-scroller',
    section: 'components',
    title: 'Message Scroller',
    icon: 'arrow-down',
    kind: 'Component',
    keywords: 'message scroller chat stream history transcript jump',
    blocks: [
      {
        id: 'default',
        title: 'Stream, History and Jump',
        plain: true,
        stack: true,
        html:
          '<div class="yk21w-button-group"><select class="yk21w-select yk21w-select-sm" id="sc-ms-jump" aria-label="Jump to message" style="width:auto"><option value="">Jump to a message</option></select>' +
          '<button class="yk21w-button yk21w-button-secondary yk21w-button-sm" id="sc-ms-load">Open saved transcript</button></div>' +
          '<div class="yk21w-scroller sc-w-full" data-yk21w-scroller data-history id="sc-ms" style="height:420px"><div class="yk21w-scroller-viewport"><div class="yk21w-scroller-content"></div></div>' +
          '<form class="yk21w-scroller-composer" id="sc-ms-form"><input class="yk21w-input" aria-label="Message" placeholder="Ask something" value="How do I change the primary colour?"><button class="yk21w-button">' + i('send') + 'Send</button></form></div>',
      },
    ],
    mount: function (root) {
      var y = window.yk21w;
      var el = root.querySelector('#sc-ms');
      var count = 0;
      var history = 3;
      function msg(n) {
        count++;
        var who = n % 2 ? 'Grace' : 'You';
        return chatTurn(who, 'Message ' + n + ' about tokens, spacing and the showcase.', who === 'You').replace('class="yk21w-message', 'id="sc-ms-' + n + '" class="yk21w-message');
      }
      var start = 40;
      var html = '';
      for (var n = start; n < start + 10; n++) html += msg(n);
      y.scroller.load(el, html);
      var lowest = start;
      function fillJump() {
        var sel = root.querySelector('#sc-ms-jump');
        sel.innerHTML = '<option value="">Jump to a message</option>' + Array.prototype.map.call(el.querySelectorAll('.yk21w-message[id]'), function (m) { return '<option value="' + m.id + '">' + m.id.replace('sc-ms-', 'Message ') + '</option>'; }).join('');
      }
      fillJump();
      el.addEventListener('yk21w-load-history', function () {
        setTimeout(function () {
          if (!history--) { y.scroller.end(el); return; }
          var h = '';
          for (var k = lowest - 5; k < lowest; k++) h += msg(k);
          lowest -= 5;
          y.scroller.prepend(el, h);
          fillJump();
        }, 600);
      });
      root.querySelector('#sc-ms-jump').addEventListener('change', function (e) { if (e.target.value) y.scroller.jumpTo(el, e.target.value); });
      root.querySelector('#sc-ms-load').addEventListener('click', function () {
        var t = '<p class="yk21w-marker-note">Saved transcript from yesterday</p>';
        for (var k = 1; k <= 12; k++) t += msg(k);
        lowest = 1;
        history = 0;
        y.scroller.load(el, t);
        fillJump();
      });
      root.querySelector('#sc-ms-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var input = e.target.querySelector('input');
        var text = input.value.trim() || 'Tell me more.';
        input.value = '';
        var turn = y.scroller.append(el, chatTurn('You', S.escape(text), true));
        y.scroller.anchor(el, turn);
        var reply = y.scroller.append(el, chatTurn('Grace', '<span class="yk21w-spinner yk21w-spinner-sm" role="status" aria-label="Typing"></span>', false));
        var bubble = reply.querySelector('.yk21w-bubble');
        var words = 'Change one value, --yk21w-primary-seed, and every primary shade follows, while backgrounds, the header and the footer stay neutral. Keep its lightness between 48 and 56 percent so white text stays readable on buttons. Everything else reads from semantic tokens, so nothing needs editing by hand.'.split(' ');
        var w = 0;
        bubble.textContent = '';
        var t = setInterval(function () {
          bubble.textContent += (w ? ' ' : '') + words[w++];
          if (w >= words.length) clearInterval(t);
        }, 70);
      });
    },
  });

  S.add({
    id: 'tree',
    section: 'components',
    title: 'Tree',
    icon: 'folder',
    kind: 'Component',
    keywords: 'tree file system nested hierarchy explorer',
    blocks: [
      {
        id: 'files',
        title: 'File Explorer',
        html:
          '<ul class="yk21w-tree sc-max-sm" role="tree" aria-label="Project files">' +
          '<li role="treeitem" aria-expanded="true"><div class="yk21w-tree-row">' + i('folder') + '<span class="yk21w-tree-label">packages</span></div><ul role="group">' +
          '<li role="treeitem" aria-expanded="true"><div class="yk21w-tree-row">' + i('folder') + '<span class="yk21w-tree-label">css</span></div><ul role="group">' +
          '<li role="treeitem" aria-selected="true"><div class="yk21w-tree-row">' + i('file') + '<span class="yk21w-tree-label">index.css</span></div></li>' +
          '<li role="treeitem"><div class="yk21w-tree-row">' + i('folder') + '<span class="yk21w-tree-label">tokens</span></div><ul role="group">' +
          '<li role="treeitem"><div class="yk21w-tree-row">' + i('file') + '<span class="yk21w-tree-label">palette.css</span></div></li><li role="treeitem"><div class="yk21w-tree-row">' + i('file') + '<span class="yk21w-tree-label">semantic.css</span></div></li></ul></li></ul></li>' +
          '<li role="treeitem"><div class="yk21w-tree-row">' + i('folder') + '<span class="yk21w-tree-label">icons</span></div><ul role="group"><li role="treeitem"><div class="yk21w-tree-row">' + i('file') + '<span class="yk21w-tree-label">sprite.svg</span></div></li></ul></li></ul></li>' +
          '<li role="treeitem"><div class="yk21w-tree-row">' + i('file') + '<span class="yk21w-tree-label">README.md</span></div></li></ul>' +
          '<p class="yk21w-muted yk21w-text-xs sc-hint">Use the arrow keys to move, open and close folders.</p>',
      },
    ],
  });

  // Navigation Menu lives with the layouts.
  S.add({
    id: 'navigation-menu',
    section: 'layouts',
    title: 'Navigation Menu',
    icon: 'menu',
    kind: 'CSS',
    keywords: 'navigation menu header dropdown panel nav links',
    blocks: [
      {
        id: 'default',
        title: 'Header With Panels',
        plain: true,
        stack: true,
        html:
          '<p class="yk21w-muted yk21w-text-xs sc-hint">Drag the frame below 640px and the links move into a side sheet.</p>' +
          '<div class="sc-frame"><header class="yk21w-header" style="position:relative">' +
          S.iconButton('menu', 'Open navigation', { place: 'bottom', wrap: 'yk21w-header-menu', attrs: 'data-yk21w-dialog-open="sc-nav-sheet"' }) +
          '<a class="yk21w-header-brand" href="#">Acme</a><nav class="yk21w-header-nav" aria-label="Main"><ul class="yk21w-nav-menu">' +
          '<li><button class="yk21w-header-link yk21w-nav-trigger" popovertarget="sc-nav-1">Products</button><div class="yk21w-popover yk21w-nav-panel" id="sc-nav-1" popover><div class="yk21w-nav-panel-grid">' +
          [['Analytics', 'Dashboards for every team'], ['Automation', 'Workflows without code'], ['Reports', 'Scheduled and shareable'], ['Integrations', 'Connect the tools you use']].map(function (l) { return '<a class="yk21w-nav-panel-link" href="#"><strong>' + l[0] + '</strong><span>' + l[1] + '</span></a>'; }).join('') +
          '</div></div></li>' +
          '<li><button class="yk21w-header-link yk21w-nav-trigger" popovertarget="sc-nav-2">Resources</button><div class="yk21w-popover yk21w-nav-panel" id="sc-nav-2" popover><div class="yk21w-nav-panel-grid">' +
          [['Guides', 'Step by step help'], ['Changelog', 'What shipped recently']].map(function (l) { return '<a class="yk21w-nav-panel-link" href="#"><strong>' + l[0] + '</strong><span>' + l[1] + '</span></a>'; }).join('') +
          '</div></div></li>' +
          '<li><a class="yk21w-header-link" href="#">Pricing</a></li></ul></nav>' +
          '<div class="yk21w-header-actions"><button class="yk21w-button yk21w-button-secondary yk21w-button-sm">Sign in</button></div></header></div>' +
          '<dialog class="yk21w-dialog yk21w-dialog-side" id="sc-nav-sheet" aria-labelledby="sc-nav-sheet-t"><div class="yk21w-dialog-header"><h2 id="sc-nav-sheet-t">Menu</h2>' + S.iconButton('x', 'Close', { attrs: 'data-yk21w-dialog-close' }) + '</div>' +
          '<div class="yk21w-dialog-content"><div class="yk21w-accordion"><details class="yk21w-accordion-item" name="sc-nav-acc" open><summary>Products</summary><div class="yk21w-accordion-content"><ul class="yk21w-nav-list"><li><a class="yk21w-link" href="#">Analytics</a></li><li><a class="yk21w-link" href="#">Automation</a></li><li><a class="yk21w-link" href="#">Reports</a></li><li><a class="yk21w-link" href="#">Integrations</a></li></ul></div></details>' +
          '<details class="yk21w-accordion-item" name="sc-nav-acc"><summary>Resources</summary><div class="yk21w-accordion-content"><ul class="yk21w-nav-list"><li><a class="yk21w-link" href="#">Guides</a></li><li><a class="yk21w-link" href="#">Changelog</a></li></ul></div></details></div>' +
          '<p style="margin-block-start:var(--yk21w-space-4)"><a class="yk21w-link" href="#">Pricing</a></p></div></dialog>',
      },
    ],
  });

  S.add({
    id: 'stat',
    section: 'components',
    title: 'Stat Tile',
    icon: 'chart',
    kind: 'CSS',
    keywords: 'stat metric figure number kpi dashboard summary',
    blocks: [
      {
        id: 'group',
        title: 'Group',
        plain: true,
        html:
          '<div class="yk21w-stat-group sc-w-full">' +
          '<div class="yk21w-card yk21w-stat"><p class="yk21w-stat-label">Revenue this month</p><p class="yk21w-stat-value">48,200</p><p class="yk21w-stat-change yk21w-success">Up 12% on November</p></div>' +
          '<div class="yk21w-card yk21w-stat"><p class="yk21w-stat-label">Overdue invoices</p><p class="yk21w-stat-value">7</p><p class="yk21w-stat-change yk21w-error">Up 3 on November</p></div>' +
          '<div class="yk21w-card yk21w-stat"><p class="yk21w-stat-label">Active customers</p><p class="yk21w-stat-value">1,284</p><p class="yk21w-stat-change">Same as November</p></div></div>',
      },
    ],
  });

  S.add({
    id: 'description-list',
    section: 'components',
    title: 'Description List',
    icon: 'list',
    kind: 'CSS',
    keywords: 'description list details key value pairs properties summary',
    blocks: [
      {
        id: 'default',
        title: 'Default',
        plain: true,
        html:
          '<div class="yk21w-card sc-w-full"><div class="yk21w-card-content"><dl class="yk21w-description-list">' +
          [['Customer', 'Asha Verma'], ['Order', '10482'], ['Status', 'Paid'], ['Deliver to', '14 Harbour Street, Northgate, second floor']]
            .map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; })
            .join('') +
          '</dl></div></div>',
      },
    ],
  });

  S.add({
    id: 'timeline',
    section: 'components',
    title: 'Timeline',
    icon: 'clock',
    kind: 'CSS',
    keywords: 'timeline history activity events audit log feed',
    blocks: [
      {
        id: 'default',
        title: 'Default',
        html:
          '<ol class="yk21w-timeline">' +
          [['Order placed', '12 January, 9:20'], ['Packed', '12 January, 16:05'], ['Out for delivery', '14 January, 8:10']]
            .map(function (r) { return '<li class="yk21w-timeline-item"><p class="yk21w-timeline-title">' + r[0] + '</p><p class="yk21w-timeline-meta">' + r[1] + '</p></li>'; })
            .join('') +
          '</ol>',
      },
    ],
  });

  function stepper(id, label, attrs) {
    var button = function (icon, word, step) {
      return '<span class="yk21w-tooltip"><button type="button" class="yk21w-button yk21w-button-secondary yk21w-button-icon" data-yk21w-step="' + step + '" aria-label="' + word + ' ' + label.toLowerCase() + '">' + i(icon) +
        '</button><span class="yk21w-tooltip-content" role="tooltip">' + word + ' ' + label.toLowerCase() + '</span></span>';
    };
    return (
      '<div class="yk21w-field"><label class="yk21w-label" for="' + id + '">' + label + '</label>' +
      '<div class="yk21w-number-stepper" role="group" aria-label="' + label + '" data-yk21w-number-stepper>' + button('minus', 'Decrease', '-1') +
      '<input class="yk21w-input" id="' + id + '" type="number" ' + attrs + '>' + button('plus', 'Increase', '1') + '</div></div>'
    );
  }

  S.add({
    id: 'number-stepper',
    section: 'components',
    title: 'Number Stepper',
    icon: 'plus',
    kind: 'Component',
    keywords: 'number stepper quantity counter increase decrease spin',
    blocks: [
      { id: 'default', title: 'Default', html: stepper('sc-qty', 'Quantity', 'value="2" min="1" max="10"') },
      { id: 'steps', title: 'Decimal Steps', html: stepper('sc-weight', 'Weight', 'value="1.5" min="0" step="0.5"') },
      { id: 'disabled', title: 'Disabled', html: stepper('sc-seats', 'Seats', 'value="4" disabled') },
    ],
  });

  var orders = [
    ['10482', 'Asha Verma', 'Paid', 'North'],
    ['10483', 'Tom Reid', 'Pending', 'South'],
    ['10484', 'Lena Fox', 'Paid', 'South'],
    ['10485', 'Omar Aziz', 'Refunded', 'North'],
    ['10486', 'Mia Chen', 'Pending', 'North'],
  ];
  function filterSelect(name, label, options) {
    return '<select class="yk21w-select" name="' + name + '" aria-label="' + label + '"><option value="">' + label + ': all</option>' +
      options.map(function (o) { return '<option>' + o + '</option>'; }).join('') + '</select>';
  }

  S.add({
    id: 'filter-bar',
    section: 'components',
    title: 'Filter Bar',
    icon: 'filter',
    kind: 'Component',
    keywords: 'filter bar search dropdown reset list toolbar',
    blocks: [
      {
        id: 'default',
        title: 'Search, Filters and Reset',
        stack: true,
        html:
          '<div class="yk21w-filter-bar" data-yk21w-filter-bar id="sc-fb"><div class="yk21w-input-group">' + i('search') + '<input class="yk21w-input" type="search" placeholder="Search orders" aria-label="Search orders"></div>' +
          filterSelect('status', 'Status', ['Paid', 'Pending', 'Refunded']) + filterSelect('region', 'Region', ['North', 'South']) +
          '<span class="yk21w-filter-bar-count" aria-live="polite" id="sc-fb-count"></span>' +
          '<span class="yk21w-tooltip yk21w-tooltip-start"><button type="button" class="yk21w-button yk21w-button-secondary yk21w-button-icon" data-yk21w-filter-reset aria-label="Reset filters" disabled>' + i('refresh') +
          '</button><span class="yk21w-tooltip-content" role="tooltip">Reset filters</span></span></div>' +
          '<ul class="yk21w-grid" id="sc-fb-list" style="margin:0;padding:0;list-style:none"></ul>',
      },
    ],
    mount: function (root) {
      function show(state) {
        var found = orders.filter(function (o) {
          return (!state.filters.status || o[2] === state.filters.status) && (!state.filters.region || o[3] === state.filters.region) &&
            o.join(' ').toLowerCase().indexOf(state.search.toLowerCase()) >= 0;
        });
        root.querySelector('#sc-fb-count').textContent = found.length + (found.length === 1 ? ' order' : ' orders');
        root.querySelector('#sc-fb-list').innerHTML = found
          .map(function (o) { return '<li class="yk21w-card"><div class="yk21w-card-content"><p class="yk21w-strong">' + o[1] + '</p><p class="yk21w-muted">' + o[0] + '</p><p class="yk21w-muted">' + o[2] + ', ' + o[3] + '</p></div></li>'; })
          .join('');
      }
      show({ search: '', filters: {} });
      root.addEventListener('yk21w-filter', function (e) { show(e.detail); });
    },
  });
})();
