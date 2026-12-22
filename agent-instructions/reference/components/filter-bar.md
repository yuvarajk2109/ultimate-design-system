# Filter Bar

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Search, dropdown filters and a count above any list.

Variants and properties: One dropdown per filter; icon-only reset button, disabled until a search or filter is active; reports the choices and leaves the filtering to the project.

## Usage

- Use it above a list of cards or any other list. Data Table has the same toolbar built in.
- Each filter is a dropdown of set choices, and its first option means no filter.
- It reports the search and the chosen options; the project filters its own list.

## Search, Filters and Reset

HTML

```html
<div class="yk21w-filter-bar" data-yk21w-filter-bar id="fb">
  <div class="yk21w-input-group">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-search"></use></svg>
    <input class="yk21w-input" type="search" placeholder="Search orders" aria-label="Search orders">
  </div>
  <select class="yk21w-select" name="status" aria-label="Status">
    <option value>Status: all</option>
    <option>Paid</option>
    <option>Pending</option>
    <option>Refunded</option>
  </select>
  <select class="yk21w-select" name="region" aria-label="Region">
    <option value>Region: all</option>
    <option>North</option>
    <option>South</option>
  </select>
  <span class="yk21w-filter-bar-count" aria-live="polite" id="fb-count"></span>
  <span class="yk21w-tooltip yk21w-tooltip-start">
    <button type="button" class="yk21w-button yk21w-button-secondary yk21w-button-icon" data-yk21w-filter-reset aria-label="Reset filters" disabled>
      <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-refresh"></use></svg>
    </button>
    <span class="yk21w-tooltip-content" role="tooltip">Reset filters</span>
  </span>
</div>
<ul class="yk21w-grid" id="fb-list"></ul>
```

Angular (import from `yk21.web/angular`)

```ts
filters = [
  { key: 'status', label: 'Status', options: ['Paid', 'Pending', 'Refunded'] },
  { key: 'region', label: 'Region', options: ['North', 'South'] },
];
search = signal('');
values = signal<Record<string, string>>({});

// <div yk21wFilterBar searchLabel="Search orders" [filters]="filters"
//   [(search)]="search" [(values)]="values" [count]="found().length + ' orders'"></div>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wFilterBar
  search-label="Search orders"
  :filters="[
    { key: 'status', label: 'Status', options: ['Paid', 'Pending', 'Refunded'] },
    { key: 'region', label: 'Region', options: ['North', 'South'] },
  ]"
  v-model:search="search"
  v-model:values="values"
  :count="`${found.length} orders`"
/>
```

## Plain JavaScript

The showcase drives this demo with the code below; plain HTML projects use the same `window.yk21w` calls and events. `root` is the page, and an element found by a `#sc-…` id is the element your own page provides. `S.icon(name)` and `i(name)` stand for `<svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-name"></use></svg>`. Angular and Vue projects use the components above instead.

```js
function mount(root) {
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
}
```
