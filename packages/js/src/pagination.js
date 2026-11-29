// Pagination: renders into <nav class="yk21w-pagination" data-yk21w-pagination data-total data-page data-page-size data-page-sizes data-short>.
// data-short swaps the page numbers for "page of total" between the previous and next buttons.
// Fires a bubbling "yk21w-page" event with { page, pageSize } whenever either changes.
(function () {
  var yk21w = window.yk21w;
  var bound = false;

  function num(el, name, fallback) {
    var v = parseInt(el.getAttribute('data-' + name), 10);
    return isNaN(v) ? fallback : v;
  }

  // Page numbers with gaps: first, last, and the current page with its neighbours.
  function pageList(page, count) {
    var out = [];
    for (var p = 1; p <= count; p++) {
      if (p === 1 || p === count || Math.abs(p - page) <= 1 || (page <= 3 && p <= 4) || (page >= count - 2 && p >= count - 3)) out.push(p);
      else if (out[out.length - 1] !== 0) out.push(0);
    }
    return out;
  }

  function render(el) {
    var total = num(el, 'total', 0);
    var size = num(el, 'page-size', 10);
    var count = Math.max(1, Math.ceil(total / size));
    var page = Math.min(Math.max(1, num(el, 'page', 1)), count);
    el.setAttribute('data-page', page);
    el.setAttribute('aria-label', el.getAttribute('aria-label') || 'Pagination');
    var sizes = (el.getAttribute('data-page-sizes') || '10,20,50').split(',').map(Number);
    var id = el.id || (el.id = 'yk21w-pg-' + Math.random().toString(36).slice(2, 8));

    var pages = pageList(page, count)
      .map(function (p) {
        if (!p) return '<span class="yk21w-pagination-gap" aria-hidden="true">...</span>';
        return '<button type="button" class="yk21w-pagination-page" data-page="' + p + '"' + (p === page ? ' aria-current="page"' : '') + ' aria-label="Page ' + p + '">' + p + '</button>';
      })
      .join('');

    var from = total ? (page - 1) * size + 1 : 0;
    var to = Math.min(total, page * size);

    el.innerHTML =
      '<div class="yk21w-pagination-info">' +
      '<label>Rows per page <select class="yk21w-select yk21w-select-sm" data-role="size">' +
      sizes.map(function (s) { return '<option' + (s === size ? ' selected' : '') + '>' + s + '</option>'; }).join('') +
      '</select></label>' +
      '<span>' + from + ' to ' + to + ' of ' + total + '</span>' +
      '</div>' +
      '<div class="yk21w-pagination-goto">' +
      '<label for="' + id + '-go">Go to page <input class="yk21w-input yk21w-input-sm" id="' + id + '-go" type="number" min="1" max="' + count + '" value="' + page + '" data-role="go"></label>' +
      '</div>' +
      '<div class="yk21w-pagination-pages">' +
      yk21w.iconButton('chevron-left', 'Previous page', 'yk21w-button-tertiary', 'data-page="' + (page - 1) + '"' + (page === 1 ? ' disabled' : '')) +
      (el.hasAttribute('data-short') ? '<span class="yk21w-pagination-count" aria-live="polite">' + page + ' of ' + count + '</span>' : pages) +
      yk21w.iconButton('chevron-right', 'Next page', 'yk21w-button-tertiary', 'data-page="' + (page + 1) + '"' + (page === count ? ' disabled' : '')) +
      '</div>';
  }

  function go(el, page, size) {
    if (size) {
      var first = (num(el, 'page', 1) - 1) * num(el, 'page-size', 10);
      el.setAttribute('data-page-size', size);
      page = Math.floor(first / size) + 1;
    }
    el.setAttribute('data-page', page);
    render(el);
    var focusTarget = el.querySelector('[aria-current="page"]');
    if (focusTarget && el.contains(document.activeElement) === false) focusTarget.focus();
    el.dispatchEvent(new CustomEvent('yk21w-page', { bubbles: true, detail: { page: num(el, 'page', 1), pageSize: num(el, 'page-size', 10) } }));
  }

  yk21w.pagination = { render: render, go: go };

  yk21w.register('pagination', function (root) {
    root.querySelectorAll('[data-yk21w-pagination]').forEach(render);
    if (bound) return;
    bound = true;

    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-yk21w-pagination] [data-page]');
      if (!btn || btn.disabled) return;
      go(btn.closest('[data-yk21w-pagination]'), parseInt(btn.getAttribute('data-page'), 10));
    });
    document.addEventListener('change', function (e) {
      var el = e.target.closest('[data-yk21w-pagination]');
      if (!el) return;
      var role = e.target.getAttribute('data-role');
      if (role === 'size') go(el, 1, parseInt(e.target.value, 10));
      if (role === 'go') go(el, parseInt(e.target.value, 10) || 1);
    });
  });
})();
