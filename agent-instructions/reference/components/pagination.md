# Pagination

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Page navigation.

Variants and properties: Rows per page and range on the left, go to page in the centre, page numbers on the right; short variant with only previous, page of total and next; when the row is too narrow the groups wrap and keep those alignments.

## Pages, Size and Go To

HTML

```html
<fieldset class="yk21w-toggle-group" aria-label="Page buttons" id="pg-style">
  <label class="yk21w-toggle"><input type="radio" name="pg-style" value="full" checked>Full</label>
  <label class="yk21w-toggle"><input type="radio" name="pg-style" value="short">Short</label>
</fieldset>
<nav class="yk21w-pagination" data-yk21w-pagination data-total="248" data-page="6" data-page-size="10" id="pg"></nav>
```

Angular (import from `yk21.web/angular`)

```html
<nav yk21wPagination [total]="248" [(page)]="page" [(pageSize)]="size" (changed)="load($event)"></nav>
<!-- Previous, page of total and next only -->
<nav yk21wPagination short [total]="248" [(page)]="page"></nav>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wPagination :total="248" v-model:page="page" v-model:page-size="size" @changed="load" />
<!-- Previous, page of total and next only -->
<Yk21wPagination short :total="248" v-model:page="page" />
```

## Plain JavaScript

The showcase drives this demo with the code below; plain HTML projects use the same `window.yk21w` calls and events. `root` is the page, and an element found by a `#sc-…` id is the element your own page provides. `S.icon(name)` and `i(name)` stand for `<svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-name"></use></svg>`. Angular and Vue projects use the components above instead.

```js
function mount(root) {
  root.addEventListener('yk21w-page', function (e) {
    root.querySelector('#sc-pg-out').textContent = 'Page ' + e.detail.page + ', ' + e.detail.pageSize + ' per page';
  });
  // Full shows page numbers; Short shows "page of total" between the two buttons (data-short).
  root.querySelector('#sc-pg-style').addEventListener('change', function (e) {
    var nav = root.querySelector('#sc-pg');
    nav.toggleAttribute('data-short', e.target.value === 'short');
    window.yk21w.pagination.render(nav);
  });
}
```
