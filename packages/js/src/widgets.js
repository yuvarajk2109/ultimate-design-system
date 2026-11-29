// Carousel, Input OTP and Tree.
(function () {
  var yk21w = window.yk21w;
  var bound = false;

  // ---- Carousel ----
  // <div class="yk21w-carousel" data-yk21w-carousel data-autoplay="5000" data-loop aria-label="..."><div class="yk21w-carousel-track">slides</div></div>
  function slides(c) { return Array.prototype.slice.call(c.querySelectorAll('.yk21w-carousel-slide')); }
  function current(c) {
    var track = c.querySelector('.yk21w-carousel-track');
    var list = slides(c);
    var base = list[0].offsetLeft;
    var best = 0;
    list.forEach(function (s, n) {
      if (Math.abs(s.offsetLeft - base - track.scrollLeft) < Math.abs(list[best].offsetLeft - base - track.scrollLeft)) best = n;
    });
    return best;
  }
  function atEnd(c) {
    var t = c.querySelector('.yk21w-carousel-track');
    return t.scrollLeft >= t.scrollWidth - t.clientWidth - 2;
  }
  function goTo(c, n) {
    var list = slides(c);
    var loop = c.hasAttribute('data-loop');
    if (n >= list.length || (n > current(c) && atEnd(c))) n = loop ? 0 : list.length - 1;
    if (n < 0) n = loop ? list.length - 1 : 0;
    var track = c.querySelector('.yk21w-carousel-track');
    track.scrollTo({ left: list[n].offsetLeft - list[0].offsetLeft });
  }
  function syncCarousel(c) {
    var n = current(c);
    var list = slides(c);
    c.querySelectorAll('.yk21w-carousel-dot').forEach(function (d, k) {
      if (k === n) d.setAttribute('aria-current', 'true');
      else d.removeAttribute('aria-current');
    });
    if (!c.hasAttribute('data-loop')) {
      var prev = c.querySelector('[data-carousel="prev"]');
      var next = c.querySelector('[data-carousel="next"]');
      if (prev) prev.disabled = n === 0;
      if (next) next.disabled = atEnd(c) || n === list.length - 1;
    }
  }
  function setupCarousel(c) {
    if (c.hasAttribute('data-ready')) return;
    c.setAttribute('data-ready', '');
    c.setAttribute('role', 'region');
    c.setAttribute('aria-roledescription', 'carousel');
    var list = slides(c);
    list.forEach(function (s, n) {
      s.setAttribute('role', 'group');
      s.setAttribute('aria-roledescription', 'slide');
      s.setAttribute('aria-label', n + 1 + ' of ' + list.length);
    });
    var autoplay = parseInt(c.getAttribute('data-autoplay'), 10);
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var controls = document.createElement('div');
    controls.className = 'yk21w-carousel-controls';
    controls.innerHTML =
      '<div class="yk21w-carousel-dots">' +
      list.map(function (s, n) { return '<button type="button" class="yk21w-carousel-dot" data-carousel-dot="' + n + '" aria-label="Go to slide ' + (n + 1) + '"></button>'; }).join('') +
      '</div><div class="yk21w-carousel-buttons">' +
      (autoplay ? yk21w.iconButton('pause', 'Pause slides', 'yk21w-button-secondary', 'data-carousel="play"') : '') +
      yk21w.iconButton('chevron-left', 'Previous slide', 'yk21w-button-secondary', 'data-carousel="prev"') +
      yk21w.iconButton('chevron-right', 'Next slide', 'yk21w-button-secondary', 'data-carousel="next"') +
      '</div>';
    c.appendChild(controls);
    var track = c.querySelector('.yk21w-carousel-track');
    var raf;
    track.addEventListener('scroll', function () {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () { syncCarousel(c); });
    });
    syncCarousel(c);

    if (autoplay && !reduce) {
      var timer;
      var playing = true;
      var paused = false;
      var start = function () { clearInterval(timer); if (playing && !paused) timer = setInterval(function () { goTo(c, current(c) + 1); }, autoplay); };
      c.addEventListener('mouseenter', function () { paused = true; clearInterval(timer); });
      c.addEventListener('mouseleave', function () { paused = false; start(); });
      c.addEventListener('focusin', function () { paused = true; clearInterval(timer); });
      c.addEventListener('focusout', function () { paused = false; start(); });
      c._yk21wToggle = function (btn) {
        playing = !playing;
        var label = playing ? 'Pause slides' : 'Play slides';
        btn.setAttribute('aria-label', label);
        btn.innerHTML = yk21w.icon(playing ? 'pause' : 'play');
        btn.parentElement.querySelector('.yk21w-tooltip-content').textContent = label;
        start();
      };
      start();
    } else if (autoplay) {
      var pb = c.querySelector('[data-carousel="play"]');
      if (pb) pb.closest('.yk21w-tooltip').remove();
    }
  }

  // ---- Input OTP ----
  // <div class="yk21w-otp" data-yk21w-otp data-length="6" data-type="numeric|alphanumeric" data-name="code" role="group" aria-label="...">
  function setupOtp(el) {
    if (el.hasAttribute('data-ready')) return;
    el.setAttribute('data-ready', '');
    var len = parseInt(el.getAttribute('data-length'), 10) || 6;
    var numeric = el.getAttribute('data-type') !== 'alphanumeric';
    var html = '';
    for (var n = 0; n < len; n++) {
      if (len >= 6 && n === len / 2) html += '<span class="yk21w-otp-gap" aria-hidden="true"></span>';
      html +=
        '<input class="yk21w-otp-slot" maxlength="1" ' + (numeric ? 'inputmode="numeric" pattern="[0-9]*"' : 'inputmode="text"') +
        (n === 0 ? ' autocomplete="one-time-code"' : ' autocomplete="off"') + ' aria-label="Character ' + (n + 1) + ' of ' + len + '"' + (el.hasAttribute('data-disabled') ? ' disabled' : '') + '>';
    }
    html += '<input type="hidden" name="' + (el.getAttribute('data-name') || 'code') + '">';
    el.innerHTML = html;
  }
  function otpSlots(el) { return Array.prototype.slice.call(el.querySelectorAll('.yk21w-otp-slot')); }
  function otpValue(el) {
    var v = otpSlots(el).map(function (s) { return s.value; }).join('');
    el.querySelector('input[type="hidden"]').value = v;
    if (v.length === otpSlots(el).length) el.dispatchEvent(new CustomEvent('yk21w-otp-complete', { bubbles: true, detail: { value: v } }));
    return v;
  }
  function otpClean(el, text) {
    var numeric = el.getAttribute('data-type') !== 'alphanumeric';
    return (text || '').replace(numeric ? /\D/g : /[^A-Za-z0-9]/g, '').toUpperCase();
  }
  function otpFill(el, from, text) {
    var slots = otpSlots(el);
    var chars = otpClean(el, text).split('');
    var i = from;
    chars.forEach(function (ch) { if (i < slots.length) slots[i++].value = ch; });
    slots[Math.min(i, slots.length - 1)].focus();
    otpValue(el);
  }

  // ---- Tree ----
  function treeItems(tree) { return Array.prototype.slice.call(tree.querySelectorAll('[role="treeitem"]')); }
  function visibleItems(tree) {
    return treeItems(tree).filter(function (it) {
      var p = it.parentElement.closest('[role="treeitem"]');
      while (p) {
        if (p.getAttribute('aria-expanded') === 'false') return false;
        p = p.parentElement.closest('[role="treeitem"]');
      }
      return true;
    });
  }
  function setupTree(tree) {
    var items = treeItems(tree);
    items.forEach(function (it) {
      var level = 1;
      var p = it.parentElement.closest('[role="treeitem"]');
      while (p) { level++; p = p.parentElement.closest('[role="treeitem"]'); }
      it.setAttribute('aria-level', level);
      var row = it.querySelector(':scope > .yk21w-tree-row');
      if (row) row.style.setProperty('--_depth', level - 1);
      if (it.querySelector(':scope > [role="group"]') && !it.hasAttribute('aria-expanded')) it.setAttribute('aria-expanded', 'false');
      if (!it.hasAttribute('aria-selected')) it.setAttribute('aria-selected', 'false');
      it.tabIndex = -1;
    });
    var first = items.filter(function (it) { return it.getAttribute('aria-selected') === 'true'; })[0] || items[0];
    if (first) first.tabIndex = 0;
  }
  function focusItem(tree, it) {
    treeItems(tree).forEach(function (x) { x.tabIndex = -1; });
    it.tabIndex = 0;
    it.focus();
  }
  function selectItem(tree, it) {
    if (tree.getAttribute('aria-multiselectable') === 'true') {
      it.setAttribute('aria-selected', String(it.getAttribute('aria-selected') !== 'true'));
    } else {
      treeItems(tree).forEach(function (x) { x.setAttribute('aria-selected', String(x === it)); });
    }
    tree.dispatchEvent(new CustomEvent('yk21w-tree-select', { bubbles: true, detail: { item: it } }));
  }

  yk21w.register('widgets', function (root) {
    root.querySelectorAll('[data-yk21w-carousel]').forEach(setupCarousel);
    root.querySelectorAll('[data-yk21w-otp]').forEach(setupOtp);
    root.querySelectorAll('.yk21w-tree[role="tree"]').forEach(setupTree);
    if (bound) return;
    bound = true;

    document.addEventListener('click', function (e) {
      var dot = e.target.closest('[data-carousel-dot]');
      var ctl = e.target.closest('[data-carousel]');
      if (dot || ctl) {
        var c = (dot || ctl).closest('[data-yk21w-carousel]');
        if (dot) goTo(c, +dot.getAttribute('data-carousel-dot'));
        else if (ctl.getAttribute('data-carousel') === 'play') { if (c._yk21wToggle) c._yk21wToggle(ctl); }
        else goTo(c, current(c) + (ctl.getAttribute('data-carousel') === 'next' ? 1 : -1));
        return;
      }
      var row = e.target.closest('.yk21w-tree-row');
      if (row) {
        var it = row.parentElement;
        var tree = it.closest('[role="tree"]');
        if (it.hasAttribute('aria-expanded')) it.setAttribute('aria-expanded', String(it.getAttribute('aria-expanded') !== 'true'));
        selectItem(tree, it);
        focusItem(tree, it);
      }
    });

    document.addEventListener('input', function (e) {
      if (!e.target.classList.contains('yk21w-otp-slot')) return;
      var el = e.target.closest('[data-yk21w-otp]');
      var slots = otpSlots(el);
      var i = slots.indexOf(e.target);
      var v = otpClean(el, e.target.value);
      if (v.length > 1) { otpFill(el, i, v); return; }
      e.target.value = v;
      if (v && i < slots.length - 1) slots[i + 1].focus();
      otpValue(el);
    });

    document.addEventListener('paste', function (e) {
      if (!e.target.classList || !e.target.classList.contains('yk21w-otp-slot')) return;
      e.preventDefault();
      var el = e.target.closest('[data-yk21w-otp]');
      otpFill(el, otpSlots(el).indexOf(e.target), (e.clipboardData || window.clipboardData).getData('text'));
    });

    document.addEventListener('focusin', function (e) {
      if (e.target.classList && e.target.classList.contains('yk21w-otp-slot')) e.target.select();
    });

    document.addEventListener('keydown', function (e) {
      var t = e.target;
      if (t.classList && t.classList.contains('yk21w-otp-slot')) {
        var el = t.closest('[data-yk21w-otp]');
        var slots = otpSlots(el);
        var i = slots.indexOf(t);
        if (e.key === 'Backspace' && !t.value && i > 0) { e.preventDefault(); slots[i - 1].value = ''; slots[i - 1].focus(); otpValue(el); }
        else if (e.key === 'ArrowLeft' && i > 0) { e.preventDefault(); slots[i - 1].focus(); }
        else if (e.key === 'ArrowRight' && i < slots.length - 1) { e.preventDefault(); slots[i + 1].focus(); }
        return;
      }
      if (!t.getAttribute || t.getAttribute('role') !== 'treeitem') return;
      var tree = t.closest('[role="tree"]');
      var vis = visibleItems(tree);
      var n = vis.indexOf(t);
      var expanded = t.getAttribute('aria-expanded');
      switch (e.key) {
        case 'ArrowDown': if (n < vis.length - 1) focusItem(tree, vis[n + 1]); break;
        case 'ArrowUp': if (n > 0) focusItem(tree, vis[n - 1]); break;
        case 'Home': focusItem(tree, vis[0]); break;
        case 'End': focusItem(tree, vis[vis.length - 1]); break;
        case 'ArrowRight':
          if (expanded === 'false') t.setAttribute('aria-expanded', 'true');
          else if (expanded === 'true') { var child = t.querySelector('[role="treeitem"]'); if (child) focusItem(tree, child); }
          break;
        case 'ArrowLeft':
          if (expanded === 'true') t.setAttribute('aria-expanded', 'false');
          else { var parent = t.parentElement.closest('[role="treeitem"]'); if (parent) focusItem(tree, parent); }
          break;
        case 'Enter':
        case ' ':
          selectItem(tree, t);
          break;
        default:
          if (e.key.length === 1 && /\S/.test(e.key)) {
            var k = e.key.toLowerCase();
            for (var s = 1; s <= vis.length; s++) {
              var cand = vis[(n + s) % vis.length];
              if (cand.querySelector('.yk21w-tree-label').textContent.trim().toLowerCase().indexOf(k) === 0) { focusItem(tree, cand); break; }
            }
          }
          return;
      }
      e.preventDefault();
    });
  });
})();
