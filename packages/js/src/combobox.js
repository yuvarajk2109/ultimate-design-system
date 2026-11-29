// Combobox and Command: filtered listboxes driven from a text field.
// Combobox fires "yk21w-change" with { value } (a string, or an array with data-multiple).
// Command opens with yk21w.command.open(id) or its data-shortcut letter with Ctrl or Cmd.
(function () {
  var yk21w = window.yk21w;
  var bound = false;
  var uid = 0;

  function options(list) {
    return Array.prototype.slice.call(list.querySelectorAll('[role="option"]'));
  }
  function visible(list) {
    return options(list).filter(function (o) { return !o.hidden && o.getAttribute('aria-disabled') !== 'true'; });
  }
  function ensureIds(list) {
    options(list).forEach(function (o) { if (!o.id) o.id = 'yk21w-opt-' + ++uid; });
  }
  function matches(o, q) {
    var hay = (o.textContent + ' ' + (o.getAttribute('data-keywords') || '')).toLowerCase();
    return q.toLowerCase().split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  function setActive(input, list, opt) {
    options(list).forEach(function (o) { o.removeAttribute('data-active'); });
    if (opt) {
      opt.setAttribute('data-active', '');
      input.setAttribute('aria-activedescendant', opt.id);
      opt.scrollIntoView({ block: 'nearest' });
    } else input.removeAttribute('aria-activedescendant');
  }

  function filter(input, list) {
    var q = input.value.trim();
    options(list).forEach(function (o) { o.hidden = !!q && !matches(o, q); });
    // Hide group labels with nothing visible beneath them.
    list.querySelectorAll('[data-group-label]').forEach(function (label) {
      var el = label.nextElementSibling;
      var any = false;
      while (el && !el.hasAttribute('data-group-label')) {
        if (el.getAttribute('role') === 'option' && !el.hidden) any = true;
        el = el.nextElementSibling;
      }
      label.hidden = !any;
    });
    var empty = list.querySelector('.yk21w-listbox-empty');
    var none = !visible(list).length;
    if (none && !empty) {
      empty = document.createElement('li');
      empty.className = 'yk21w-listbox-empty';
      empty.setAttribute('role', 'presentation');
      empty.textContent = list.getAttribute('data-empty') || 'No results';
      list.appendChild(empty);
    }
    if (empty) empty.hidden = !none;
    setActive(input, list, visible(list)[0] || null);
  }

  function move(input, list, dir) {
    var vis = visible(list);
    if (!vis.length) return;
    var cur = list.querySelector('[data-active]');
    var i = vis.indexOf(cur);
    setActive(input, list, vis[(i + dir + vis.length) % vis.length]);
  }

  // ---- Combobox ----
  function cbParts(box) {
    return { input: box.querySelector('[role="combobox"]'), list: box.querySelector('[role="listbox"]'), group: box.querySelector('.yk21w-input-group') };
  }
  function open(box) {
    var p = cbParts(box);
    if (!p.list.matches(':popover-open')) p.list.showPopover();
    p.input.setAttribute('aria-expanded', 'true');
  }
  function close(box) {
    var p = cbParts(box);
    if (p.list.matches(':popover-open')) p.list.hidePopover();
    p.input.setAttribute('aria-expanded', 'false');
    setActive(p.input, p.list, null);
  }
  function value(box) {
    var sel = options(cbParts(box).list).filter(function (o) { return o.getAttribute('aria-selected') === 'true'; });
    var vals = sel.map(function (o) { return o.getAttribute('data-value') || o.textContent.trim(); });
    return box.hasAttribute('data-multiple') ? vals : vals[0] || '';
  }
  function renderTags(box) {
    var p = cbParts(box);
    p.group.querySelectorAll('.yk21w-tag').forEach(function (t) { t.remove(); });
    options(p.list).forEach(function (o) {
      if (o.getAttribute('aria-selected') !== 'true') return;
      var tag = document.createElement('span');
      tag.className = 'yk21w-tag';
      var label = o.textContent.trim();
      tag.innerHTML = '<span></span><button type="button" aria-label="Remove ' + label.replace(/"/g, '') + '" tabindex="-1">' + yk21w.icon('x') + '</button>';
      tag.firstChild.textContent = label;
      tag.querySelector('button').addEventListener('click', function () {
        o.setAttribute('aria-selected', 'false');
        renderTags(box);
        changed(box);
        p.input.focus();
      });
      p.group.insertBefore(tag, p.input);
    });
  }
  function changed(box) {
    box.dispatchEvent(new CustomEvent('yk21w-change', { bubbles: true, detail: { value: value(box) } }));
  }
  function select(box, opt) {
    var p = cbParts(box);
    if (box.hasAttribute('data-multiple')) {
      opt.setAttribute('aria-selected', String(opt.getAttribute('aria-selected') !== 'true'));
      p.input.value = '';
      renderTags(box);
      filter(p.input, p.list);
    } else {
      options(p.list).forEach(function (o) { o.setAttribute('aria-selected', String(o === opt)); });
      p.input.value = opt.textContent.trim();
      close(box);
    }
    changed(box);
  }
  function addFree(box) {
    var p = cbParts(box);
    var text = p.input.value.trim();
    if (!text) return;
    var opt = document.createElement('li');
    opt.className = 'yk21w-option';
    opt.setAttribute('role', 'option');
    opt.setAttribute('data-value', text);
    opt.textContent = text;
    p.list.insertBefore(opt, p.list.querySelector('.yk21w-listbox-empty'));
    ensureIds(p.list);
    select(box, opt);
  }

  // ---- Command ----
  function cmdParts(dlg) {
    return { input: dlg.querySelector('[role="combobox"]'), list: dlg.querySelector('[role="listbox"]') };
  }
  yk21w.command = {
    open: function (id) {
      var dlg = typeof id === 'string' ? document.getElementById(id) : id;
      if (!dlg || dlg.open) return;
      var p = cmdParts(dlg);
      ensureIds(p.list);
      p.input.value = '';
      filter(p.input, p.list);
      dlg.showModal();
      p.input.focus();
    },
  };
  function activate(dlg, opt) {
    if (!opt) return;
    var href = opt.getAttribute('data-href');
    dlg.close(opt.getAttribute('data-value') || '');
    opt.dispatchEvent(new CustomEvent('yk21w-command', { bubbles: true, detail: { value: opt.getAttribute('data-value') || opt.textContent.trim() } }));
    if (href) location.href = href;
  }

  yk21w.register('combobox', function (root) {
    root.querySelectorAll('[data-yk21w-combobox]').forEach(function (box) {
      var p = cbParts(box);
      ensureIds(p.list);
      p.input.setAttribute('aria-expanded', 'false');
      if (box.hasAttribute('data-multiple')) renderTags(box);
    });
    if (bound) return;
    bound = true;

    document.addEventListener('input', function (e) {
      var box = e.target.closest('[data-yk21w-combobox]');
      if (box && e.target.getAttribute('role') === 'combobox') {
        open(box);
        filter(e.target, cbParts(box).list);
        return;
      }
      var dlg = e.target.closest('[data-yk21w-command]');
      if (dlg) filter(e.target, cmdParts(dlg).list);
    });

    document.addEventListener('focusin', function (e) {
      var box = e.target.closest && e.target.closest('[data-yk21w-combobox]');
      if (box && e.target.getAttribute('role') === 'combobox') {
        open(box);
        filter(e.target, cbParts(box).list);
      }
    });

    document.addEventListener('pointerdown', function (e) {
      document.querySelectorAll('[data-yk21w-combobox]').forEach(function (box) {
        if (!box.contains(e.target)) close(box);
      });
    });

    document.addEventListener('click', function (e) {
      var opt = e.target.closest('[role="option"]');
      if (!opt || opt.getAttribute('aria-disabled') === 'true') return;
      var box = opt.closest('[data-yk21w-combobox]');
      if (box) {
        select(box, opt);
        cbParts(box).input.focus();
        return;
      }
      var dlg = opt.closest('[data-yk21w-command]');
      if (dlg) activate(dlg, opt);
    });

    document.addEventListener('keydown', function (e) {
      // Command shortcut
      if ((e.ctrlKey || e.metaKey) && e.key.length === 1) {
        var target = document.querySelector('[data-yk21w-command][data-shortcut="' + e.key.toLowerCase() + '"]');
        if (target) {
          e.preventDefault();
          if (target.open) target.close();
          else yk21w.command.open(target);
          return;
        }
      }
      var input = e.target;
      if (!input.getAttribute || input.getAttribute('role') !== 'combobox') return;
      var box = input.closest('[data-yk21w-combobox]');
      var dlg = input.closest('[data-yk21w-command]');
      var list = box ? cbParts(box).list : dlg ? cmdParts(dlg).list : null;
      if (!list) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (box && !list.matches(':popover-open')) { open(box); filter(input, list); return; }
        move(input, list, e.key === 'ArrowDown' ? 1 : -1);
      } else if (e.key === 'Enter') {
        var active = list.querySelector('[data-active]');
        if (box) {
          e.preventDefault();
          if (active && !active.hidden) select(box, active);
          else if (box.hasAttribute('data-free')) addFree(box);
        } else if (dlg) {
          e.preventDefault();
          activate(dlg, active);
        }
      } else if (e.key === 'Escape' && box) {
        if (list.matches(':popover-open')) { e.preventDefault(); close(box); }
      } else if (e.key === 'Backspace' && box && box.hasAttribute('data-multiple') && !input.value) {
        var sel = options(list).filter(function (o) { return o.getAttribute('aria-selected') === 'true'; });
        if (sel.length) {
          sel[sel.length - 1].setAttribute('aria-selected', 'false');
          renderTags(box);
          changed(box);
        }
      } else if (e.key === 'Tab' && box) {
        close(box);
      }
    });
  });
})();
