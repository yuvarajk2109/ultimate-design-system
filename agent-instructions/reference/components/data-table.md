# Data Table

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Table with toolbar and pagination.

Variants and properties: Search and filters in the top toolbar, with row count and an icon-only reset button at its end, disabled until a search or filter is active; sorting; row selection; pagination, page size and go to page in the bottom toolbar.

## Usage

- Each column names a field of the row objects with key, and sets label, sortable, and align: "end" for figures.
- Each filter adds a dropdown to the toolbar over one column, with key, label and the exact values as options.
- Custom cells come from a cell template for one column key. A status column uses Marker status with a tone class and an icon, as in Table.
- Selecting rows reports the selected row objects through the selection change event.

## Search, Filters, Sorting and Pages

HTML

```html
<div id="dt"></div>
```

Angular (import from `yk21.web/angular`)

```ts
import { Component, signal } from '@angular/core';
import { DataColumn, DataFilter, Yk21wCell, Yk21wDataTable, Yk21wIcon } from 'yk21.web/angular';

@Component({
  selector: 'app-people',
  imports: [Yk21wDataTable, Yk21wCell, Yk21wIcon],
  template: `
    <div yk21wDataTable [columns]="columns" [rows]="people" [filters]="filters" selectable searchLabel="Search people" (selectionChange)="picked.set($event)">
      <ng-template yk21wCell="status" let-value>
        <span class="yk21w-marker-status" [class]="tone[value] ?? ''"><svg [yk21wIcon]="icon[value] ?? 'clock'"></svg>{{ value }}</span>
      </ng-template>
    </div>
  `,
})
export class People {
  // key names a field of each row; align 'end' right-aligns figures.
  readonly columns: DataColumn[] = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'team', label: 'Team', sortable: true },
    { key: 'status', label: 'Status' },
    { key: 'commits', label: 'Commits', sortable: true, align: 'end' },
  ];
  // Each filter is a dropdown over one column's exact values.
  readonly filters: DataFilter[] = [{ key: 'team', label: 'Team', options: ['Design', 'Engineering', 'Support'] }];
  readonly people = [{ name: 'Ada Lovelace', team: 'Engineering', status: 'Active', commits: 1204 }];
  readonly tone: Record<string, string> = { Active: 'yk21w-success', Away: 'yk21w-warning' };
  readonly icon: Record<string, string> = { Active: 'success', Away: 'warning' };
  readonly picked = signal<Record<string, unknown>[]>([]);
}
```

Vue (import from `yk21.web/vue`)

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Yk21wDataTable, Yk21wIcon, type DataColumn, type DataFilter } from 'yk21.web/vue';

// key names a field of each row; align 'end' right-aligns figures.
const columns: DataColumn[] = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'team', label: 'Team', sortable: true },
  { key: 'status', label: 'Status' },
  { key: 'commits', label: 'Commits', sortable: true, align: 'end' },
];
// Each filter is a dropdown over one column's exact values.
const filters: DataFilter[] = [{ key: 'team', label: 'Team', options: ['Design', 'Engineering', 'Support'] }];
const people = [{ name: 'Ada Lovelace', team: 'Engineering', status: 'Active', commits: 1204 }];
const tone: Record<string, string> = { Active: 'yk21w-success', Away: 'yk21w-warning' };
const icon: Record<string, string> = { Active: 'success', Away: 'warning' };
// Slot values are unknown to TypeScript, so cells convert them before use.
const picked = ref<Record<string, unknown>[]>([]);
</script>

<template>
  <Yk21wDataTable :columns="columns" :rows="people" :filters="filters" selectable search-label="Search people" @selection-change="picked = $event">
    <template #cell-status="{ value }">
      <span class="yk21w-marker-status" :class="tone[String(value)]"><Yk21wIcon :name="icon[String(value)] ?? 'clock'" />{{ value }}</span>
    </template>
  </Yk21wDataTable>
</template>
```

## Plain JavaScript

The showcase drives this demo with the code below; plain HTML projects use the same `window.yk21w` calls and events. `root` is the page, and an element found by a `#sc-…` id is the element your own page provides. `S.icon(name)` and `i(name)` stand for `<svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-name"></use></svg>`. Angular and Vue projects use the components above instead.

```js
function mount(root) {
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
}
```
