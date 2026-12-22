// Filter Bar: a search field, dropdown filters and an icon-only reset button in [data-yk21w-filter-bar].
// Each select needs a name; its empty option means no filter. The reset button carries data-yk21w-filter-reset.
// Fires a bubbling "yk21w-filter" event with { search, filters } on every change.
(function () {
  var yk21w = window.yk21w;
  var bound = false;

  function read(el) {
    var search = el.querySelector('input[type="search"]');
    var filters = {};
    el.querySelectorAll('select[name]').forEach(function (s) { if (s.value) filters[s.name] = s.value; });
    return { search: search ? search.value.trim() : '', filters: filters };
  }

  // The reset button is only on while something is filtered.
  function sync(el) {
    var state = read(el);
    var reset = el.querySelector('[data-yk21w-filter-reset]');
    if (reset) reset.disabled = !state.search && !Object.keys(state.filters).length;
    return state;
  }

  function changed(el) {
    el.dispatchEvent(new CustomEvent('yk21w-filter', { bubbles: true, detail: sync(el) }));
  }

  yk21w.filterBar = { read: read };

  yk21w.register('filter-bar', function (root) {
    root.querySelectorAll('[data-yk21w-filter-bar]').forEach(sync);
    if (bound) return;
    bound = true;

    // Selects fire input as well as change, so one listener covers the search field and the dropdowns.
    document.addEventListener('input', function (e) {
      var el = e.target.closest('[data-yk21w-filter-bar]');
      if (el) changed(el);
    });
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-yk21w-filter-reset]');
      if (!btn || btn.disabled) return;
      var el = btn.closest('[data-yk21w-filter-bar]');
      el.querySelectorAll('input[type="search"], select[name]').forEach(function (f) { f.value = ''; });
      changed(el);
      var search = el.querySelector('input[type="search"], select[name]');
      if (search) search.focus();
    });
  });
})();
