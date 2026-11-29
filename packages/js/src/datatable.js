// Data Table: search, filters, reset, sorting, selection and pagination over an array of rows.
// yk21w.dataTable(element, {
//   columns: [{ key, label, sortable, align: 'end', render(value, row) }],
//   rows: [...], filters: [{ key, label, options: [...] }], pageSize: 10, selectable: true, searchLabel
// })
// Fires "yk21w-selection" with { rows } when the selection changes.
(function () {
  var yk21w = window.yk21w;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  yk21w.dataTable = function (el, cfg) {
    var id = el.id || (el.id = 'yk21w-dt-' + Math.random().toString(36).slice(2, 8));
    var state = { q: '', filters: {}, sort: null, dir: 1, page: 1, size: cfg.pageSize || 10, selected: new Set() };
    cfg.rows.forEach(function (r, n) { if (r._id === undefined) r._id = n; });

    el.classList.add('yk21w-data-table');
    el.innerHTML =
      '<div class="yk21w-data-table-toolbar">' +
      '<div class="yk21w-input-group">' + yk21w.icon('search') + '<input class="yk21w-input" type="search" data-dt="q" placeholder="' + esc(cfg.searchLabel || 'Search') + '" aria-label="' + esc(cfg.searchLabel || 'Search') + '"></div>' +
      (cfg.filters || [])
        .map(function (f) {
          return '<select class="yk21w-select" data-dt-filter="' + f.key + '" aria-label="' + esc(f.label) + '"><option value="">' + esc(f.label) + ': all</option>' +
            f.options.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select>';
        })
        .join('') +
      '<span class="yk21w-data-table-count" aria-live="polite"></span>' +
      '<span class="yk21w-tooltip yk21w-tooltip-start"><button type="button" class="yk21w-button yk21w-button-secondary yk21w-button-icon" data-dt="reset" aria-label="Reset search and filters" disabled>' + yk21w.icon('refresh') + '</button><span class="yk21w-tooltip-content" role="tooltip">Reset search and filters</span></span>' +
      '</div>' +
      '<div class="yk21w-table-wrap"><table class="yk21w-table"><thead></thead><tbody></tbody></table></div>' +
      '<nav class="yk21w-pagination" data-yk21w-pagination aria-label="Table pages" data-page-size="' + state.size + '"></nav>';

    var thead = el.querySelector('thead');
    var tbody = el.querySelector('tbody');
    var nav = el.querySelector('[data-yk21w-pagination]');

    function filtered() {
      var q = state.q.toLowerCase();
      var rows = cfg.rows.filter(function (r) {
        for (var k in state.filters) if (state.filters[k] && String(r[k]) !== state.filters[k]) return false;
        if (!q) return true;
        return cfg.columns.some(function (c) { return String(r[c.key]).toLowerCase().indexOf(q) !== -1; });
      });
      if (state.sort) {
        var key = state.sort;
        rows = rows.slice().sort(function (a, b) {
          var x = a[key], y = b[key];
          return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y))) * state.dir;
        });
      }
      return rows;
    }

    function renderHead(pageRows) {
      var allOn = pageRows.length && pageRows.every(function (r) { return state.selected.has(r._id); });
      var someOn = pageRows.some(function (r) { return state.selected.has(r._id); });
      thead.innerHTML =
        '<tr>' +
        (cfg.selectable ? '<th scope="col"><input type="checkbox" class="yk21w-checkbox" data-dt="all" aria-label="Select all rows on this page"' + (allOn ? ' checked' : '') + '></th>' : '') +
        cfg.columns
          .map(function (c) {
            var cls = c.align === 'end' ? ' class="yk21w-num"' : '';
            if (!c.sortable) return '<th scope="col"' + cls + '>' + esc(c.label) + '</th>';
            var sort = state.sort === c.key ? (state.dir === 1 ? 'ascending' : 'descending') : 'none';
            return '<th scope="col"' + cls + ' aria-sort="' + sort + '"><button type="button" data-dt-sort="' + c.key + '">' + esc(c.label) + '</button></th>';
          })
          .join('') +
        '</tr>';
      var all = thead.querySelector('[data-dt="all"]');
      if (all) all.indeterminate = !allOn && someOn;
    }

    function render() {
      var rows = filtered();
      var count = Math.max(1, Math.ceil(rows.length / state.size));
      state.page = Math.min(state.page, count);
      var pageRows = rows.slice((state.page - 1) * state.size, state.page * state.size);
      renderHead(pageRows);
      var cols = cfg.columns.length + (cfg.selectable ? 1 : 0);
      tbody.innerHTML = pageRows.length
        ? pageRows
            .map(function (r) {
              var on = state.selected.has(r._id);
              return (
                '<tr' + (on ? ' aria-selected="true"' : '') + '>' +
                (cfg.selectable ? '<td><input type="checkbox" class="yk21w-checkbox" data-dt-row="' + r._id + '" aria-label="Select row"' + (on ? ' checked' : '') + '></td>' : '') +
                cfg.columns.map(function (c) { return '<td' + (c.align === 'end' ? ' class="yk21w-num"' : '') + '>' + (c.render ? c.render(r[c.key], r) : esc(r[c.key])) + '</td>'; }).join('') +
                '</tr>'
              );
            })
            .join('')
        : '<tr><td colspan="' + cols + '"><div class="yk21w-empty"><div class="yk21w-empty-icon">' + yk21w.icon('search') + '</div><p>No rows match your search or filters.</p></div></td></tr>';
      var active = state.q || Object.keys(state.filters).some(function (k) { return state.filters[k]; });
      el.querySelector('[data-dt="reset"]').disabled = !active;
      el.querySelector('.yk21w-data-table-count').textContent =
        (state.selected.size ? state.selected.size + ' selected of ' : '') + rows.length + (rows.length === 1 ? ' row' : ' rows');
      nav.setAttribute('data-total', rows.length);
      nav.setAttribute('data-page', state.page);
      nav.setAttribute('data-page-size', state.size);
      yk21w.pagination.render(nav);
    }

    function selectionChanged() {
      el.dispatchEvent(new CustomEvent('yk21w-selection', { bubbles: true, detail: { rows: cfg.rows.filter(function (r) { return state.selected.has(r._id); }) } }));
    }

    el.addEventListener('input', function (e) {
      if (e.target.getAttribute('data-dt') === 'q') { state.q = e.target.value.trim(); state.page = 1; render(); }
    });
    el.addEventListener('change', function (e) {
      var t = e.target;
      if (t.hasAttribute('data-dt-filter')) { state.filters[t.getAttribute('data-dt-filter')] = t.value; state.page = 1; render(); }
      else if (t.hasAttribute('data-dt-row')) {
        var rid = +t.getAttribute('data-dt-row');
        if (t.checked) state.selected.add(rid); else state.selected.delete(rid);
        render(); selectionChanged();
      } else if (t.getAttribute('data-dt') === 'all') {
        var rows = filtered().slice((state.page - 1) * state.size, state.page * state.size);
        rows.forEach(function (r) { if (t.checked) state.selected.add(r._id); else state.selected.delete(r._id); });
        render(); selectionChanged();
      }
    });
    el.addEventListener('click', function (e) {
      var sortBtn = e.target.closest('[data-dt-sort]');
      if (sortBtn) {
        var key = sortBtn.getAttribute('data-dt-sort');
        if (state.sort === key && state.dir === -1) { state.sort = null; state.dir = 1; }
        else if (state.sort === key) state.dir = -1;
        else { state.sort = key; state.dir = 1; }
        render();
        el.querySelector('[data-dt-sort="' + key + '"]').focus();
        return;
      }
      if (e.target.closest('[data-dt="reset"]')) {
        state.q = '';
        state.filters = {};
        state.page = 1;
        el.querySelector('[data-dt="q"]').value = '';
        el.querySelectorAll('[data-dt-filter]').forEach(function (s) { s.value = ''; });
        render();
        el.querySelector('[data-dt="q"]').focus();
      }
    });
    el.addEventListener('yk21w-page', function (e) {
      e.stopPropagation();
      state.page = e.detail.page;
      state.size = e.detail.pageSize;
      render();
    });

    render();
    return { render: render, state: state };
  };
})();
