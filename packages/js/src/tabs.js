// Tabs: click or arrow keys select a tab and show its panel (automatic activation).
(function () {
  var yk21w = window.yk21w;
  var bound = false;

  function tabsOf(list) {
    return Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
  }

  function select(tab, focus) {
    var list = tab.closest('[role="tablist"]');
    tabsOf(list).forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
    if (focus) tab.focus();
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    list.dispatchEvent(new CustomEvent('yk21w-tab', { bubbles: true, detail: { tab: tab } }));
  }

  yk21w.tabs = { select: select };

  yk21w.register('tabs', function (root) {
    root.querySelectorAll('.yk21w-tab-list[role="tablist"]').forEach(function (list) {
      var tabs = tabsOf(list);
      var current = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] || tabs[0];
      if (current) select(current, false);
    });
    if (bound) return;
    bound = true;

    document.addEventListener('click', function (e) {
      var tab = e.target.closest('.yk21w-tab-list [role="tab"]');
      if (tab && !tab.disabled) select(tab, false);
    });

    document.addEventListener('keydown', function (e) {
      var tab = e.target.closest && e.target.closest('.yk21w-tab-list [role="tab"]');
      if (!tab) return;
      var tabs = tabsOf(tab.closest('[role="tablist"]')).filter(function (t) { return !t.disabled; });
      var i = tabs.indexOf(tab);
      var next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      select(tabs[(next + tabs.length) % tabs.length], true);
    });
  });
})();
