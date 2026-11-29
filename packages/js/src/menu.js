// Menus: Dropdown Menu, Context Menu, Menu Bar and submenus.
// Menus are native popovers. Triggers use popovertarget; this adds keyboard movement, checkable items,
// closing after a choice, right-click opening and menu bar switching.
(function () {
  var yk21w = window.yk21w;
  var bound = false;

  function items(menu) {
    return Array.prototype.slice
      .call(menu.querySelectorAll('.yk21w-menu-item'))
      .filter(function (it) {
        return it.closest('.yk21w-menu') === menu && !it.disabled && it.getAttribute('aria-disabled') !== 'true';
      });
  }

  function triggerFor(menu) {
    return menu.id ? document.querySelector('[popovertarget="' + menu.id + '"]') : null;
  }

  function closeAll() {
    document.querySelectorAll('.yk21w-menu:popover-open').forEach(function (m) {
      m.hidePopover();
    });
  }

  function submenuOf(item) {
    var anchor = item.closest('.yk21w-submenu-anchor');
    return anchor && anchor.querySelector(':scope > .yk21w-menu');
  }

  function openSubmenu(item, focusFirst) {
    var sub = submenuOf(item);
    if (!sub) return;
    if (!sub.matches(':popover-open')) sub.showPopover();
    item.setAttribute('aria-expanded', 'true');
    if (focusFirst) {
      var first = items(sub)[0];
      if (first) first.focus();
    }
  }

  function closeSubmenusIn(menu, except) {
    menu.querySelectorAll(':scope .yk21w-submenu-anchor > .yk21w-menu:popover-open').forEach(function (s) {
      if (s !== except && s.parentElement.closest('.yk21w-menu') === menu) s.hidePopover();
    });
  }

  function menubarTriggers(bar) {
    return Array.prototype.slice.call(bar.querySelectorAll('.yk21w-menubar-trigger'));
  }

  function moveInBar(trigger, dir) {
    var bar = trigger.closest('.yk21w-menubar');
    var list = menubarTriggers(bar);
    var next = list[(list.indexOf(trigger) + dir + list.length) % list.length];
    var menu = document.getElementById(next.getAttribute('popovertarget'));
    next.focus();
    if (menu && !menu.matches(':popover-open')) menu.showPopover();
  }

  yk21w.menu = { closeAll: closeAll };

  yk21w.register('menu', function () {
    if (bound) return;
    bound = true;

    // Opening and closing: sync aria-expanded and move focus.
    document.addEventListener(
      'toggle',
      function (e) {
        var menu = e.target;
        if (!menu.classList || !menu.classList.contains('yk21w-menu')) return;
        var open = e.newState === 'open';
        var trigger = triggerFor(menu);
        if (trigger) trigger.setAttribute('aria-expanded', String(open));
        if (open) {
          var first = items(menu)[0];
          if (first && !menu.hasAttribute('data-at-pointer-hover')) first.focus({ preventScroll: true });
        } else {
          var parentItem = menu.parentElement.closest('.yk21w-submenu-anchor');
          if (parentItem) parentItem.querySelector('.yk21w-menu-item').setAttribute('aria-expanded', 'false');
          if (menu.contains(document.activeElement) && trigger) trigger.focus({ preventScroll: true });
        }
      },
      true
    );

    document.addEventListener('click', function (e) {
      var item = e.target.closest('.yk21w-menu-item');
      if (!item || item.disabled || item.getAttribute('aria-disabled') === 'true') return;
      if (submenuOf(item)) {
        openSubmenu(item, false);
        return;
      }
      var role = item.getAttribute('role');
      if (role === 'menuitemcheckbox') {
        item.setAttribute('aria-checked', String(item.getAttribute('aria-checked') !== 'true'));
      } else if (role === 'menuitemradio') {
        var group = item.closest('[role="group"]') || item.closest('.yk21w-menu');
        group.querySelectorAll('[role="menuitemradio"]').forEach(function (r) {
          r.setAttribute('aria-checked', String(r === item));
        });
      }
      if (!item.hasAttribute('data-keep-open') && role !== 'menuitemcheckbox') closeAll();
    });

    // Hovering an item with a submenu opens it; hovering a sibling closes it.
    var hoverTimer;
    document.addEventListener('pointerover', function (e) {
      var item = e.target.closest && e.target.closest('.yk21w-menu-item');
      if (item) {
        var menu = item.closest('.yk21w-menu');
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(function () {
          var sub = submenuOf(item);
          closeSubmenusIn(menu, sub);
          if (sub) openSubmenu(item, false);
        }, 120);
        return;
      }
      // Menu bar: moving to another trigger while a menu is open switches to it.
      var trig = e.target.closest && e.target.closest('.yk21w-menubar-trigger');
      if (trig && trig.closest('.yk21w-menubar').querySelector('.yk21w-menubar-trigger[aria-expanded="true"]') && trig.getAttribute('aria-expanded') !== 'true') {
        var m = document.getElementById(trig.getAttribute('popovertarget'));
        if (m) m.showPopover();
      }
    });

    document.addEventListener('keydown', function (e) {
      var target = e.target;
      // Arrow keys on a menu bar trigger
      if (target.classList && target.classList.contains('yk21w-menubar-trigger')) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          var bar = target.closest('.yk21w-menubar');
          var list = menubarTriggers(bar);
          list[(list.indexOf(target) + (e.key === 'ArrowRight' ? 1 : -1) + list.length) % list.length].focus();
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          var mm = document.getElementById(target.getAttribute('popovertarget'));
          if (mm && !mm.matches(':popover-open')) mm.showPopover();
        }
        return;
      }

      var menu = target.closest && target.closest('.yk21w-menu');
      if (!menu) return;
      var list2 = items(menu);
      var i = list2.indexOf(target);
      var key = e.key;

      if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Home' || key === 'End') {
        e.preventDefault();
        var n = key === 'Home' ? 0 : key === 'End' ? list2.length - 1 : i + (key === 'ArrowDown' ? 1 : -1);
        list2[(n + list2.length) % list2.length].focus();
      } else if (key === 'ArrowRight') {
        if (target.classList.contains('yk21w-menu-item') && submenuOf(target)) {
          e.preventDefault();
          openSubmenu(target, true);
        } else {
          var t1 = triggerFor(menu);
          if (t1 && t1.classList.contains('yk21w-menubar-trigger')) { e.preventDefault(); moveInBar(t1, 1); }
        }
      } else if (key === 'ArrowLeft') {
        var parent = menu.parentElement.closest('.yk21w-submenu-anchor');
        if (parent) {
          e.preventDefault();
          menu.hidePopover();
          parent.querySelector('.yk21w-menu-item').focus();
        } else {
          var t2 = triggerFor(menu);
          if (t2 && t2.classList.contains('yk21w-menubar-trigger')) { e.preventDefault(); moveInBar(t2, -1); }
        }
      } else if (key === 'Tab') {
        closeAll();
      } else if (key.length === 1 && /\S/.test(key)) {
        // Type-ahead: jump to the next item starting with the letter.
        var lower = key.toLowerCase();
        var start = i + 1;
        for (var k = 0; k < list2.length; k++) {
          var cand = list2[(start + k) % list2.length];
          if (cand.textContent.trim().toLowerCase().indexOf(lower) === 0) { cand.focus(); break; }
        }
      }
    });

    // Context menu: right click on data-yk21w-context-menu="<menu id>" opens that menu at the pointer.
    document.addEventListener('contextmenu', function (e) {
      var area = e.target.closest('[data-yk21w-context-menu]');
      if (!area) return;
      var menu = document.getElementById(area.getAttribute('data-yk21w-context-menu'));
      if (!menu) return;
      e.preventDefault();
      menu.setAttribute('data-at-pointer', '');
      if (menu.matches(':popover-open')) menu.hidePopover();
      menu.style.left = '0px';
      menu.style.top = '0px';
      menu.showPopover();
      var r = menu.getBoundingClientRect();
      var x = Math.min(e.clientX, window.innerWidth - r.width - 8);
      var y = Math.min(e.clientY, window.innerHeight - r.height - 8);
      menu.style.left = Math.max(8, x) + 'px';
      menu.style.top = Math.max(8, y) + 'px';
    });
  });
})();
