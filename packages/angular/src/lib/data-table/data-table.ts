import { booleanAttribute, Component, Directive, TemplateRef, computed, contentChildren, inject, input, output, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Yk21wIcon } from '../icon/icon';
import { Yk21wPagination } from '../pagination/pagination';

export interface DataColumn {
  key: string;
  label: string;
  sortable?: boolean;
  align?: 'start' | 'end';
}

export interface DataFilter {
  key: string;
  label: string;
  options: string[];
}

type Row = Record<string, unknown>;

/** Custom cell content for one column: `<ng-template yk21wCell="status" let-value let-row="row">...</ng-template>`. */
@Directive({ selector: 'ng-template[yk21wCell]' })
export class Yk21wCell {
  readonly key = input.required<string>({ alias: 'yk21wCell' });
  readonly template = inject(TemplateRef);
}

/**
 * Table with search, filters, reset, sorting, row selection and pagination over an array of rows.
 * `<div yk21wDataTable [columns]="cols" [rows]="people" [filters]="filters" selectable (selectionChange)="pick($event)"></div>`
 * Needs folders: pagination, icon-button, icon, core.
 */
@Component({
  selector: 'div[yk21wDataTable]',
  imports: [NgTemplateOutlet, Yk21wIcon, Yk21wPagination],
  template: `<div class="yk21w-data-table-toolbar">
      <div class="yk21w-input-group"><svg yk21wIcon="search"></svg><input #search class="yk21w-input" type="search" [placeholder]="searchLabel()" [attr.aria-label]="searchLabel()" [value]="query()" (input)="query.set(search.value.trim()); page.set(1)" /></div>
      @for (f of filters(); track f.key) {
        <select #filter class="yk21w-select" [attr.aria-label]="f.label" (change)="setFilter(f.key, filter.value)">
          <option value="" [selected]="!active()[f.key]">{{ f.label }}: all</option>
          @for (o of f.options; track o) {<option [selected]="active()[f.key] === o">{{ o }}</option>}
        </select>
      }
      <span class="yk21w-data-table-count" aria-live="polite">{{ countText() }}</span>
      <span class="yk21w-tooltip yk21w-tooltip-start"><button type="button" class="yk21w-button yk21w-button-secondary yk21w-button-icon" aria-label="Reset search and filters" [disabled]="!filtering()" (click)="reset(); search.focus()"><svg yk21wIcon="refresh"></svg></button><span class="yk21w-tooltip-content" role="tooltip">Reset search and filters</span></span>
    </div>
    <div class="yk21w-table-wrap">
      <table class="yk21w-table">
        <thead>
          <tr>
            @if (selectable()) {<th scope="col"><input #all type="checkbox" class="yk21w-checkbox" aria-label="Select all rows on this page" [checked]="allOn()" [indeterminate]="!allOn() && someOn()" (change)="selectPage(all.checked)" /></th>}
            @for (c of columns(); track c.key) {
              @if (c.sortable) {
                <th scope="col" [class.yk21w-num]="c.align === 'end'" [attr.aria-sort]="sortOf(c.key)"><button type="button" (click)="sortBy(c.key)">{{ c.label }}</button></th>
              } @else {
                <th scope="col" [class.yk21w-num]="c.align === 'end'">{{ c.label }}</th>
              }
            }
          </tr>
        </thead>
        <tbody>
          @for (r of pageRows(); track $index) {
            <tr [attr.aria-selected]="selected().has(r) ? 'true' : null">
              @if (selectable()) {<td><input #row type="checkbox" class="yk21w-checkbox" aria-label="Select row" [checked]="selected().has(r)" (change)="toggleRow(r, row.checked)" /></td>}
              @for (c of columns(); track c.key) {
                <td [class.yk21w-num]="c.align === 'end'">
                  @if (cellFor(c.key); as t) {<ng-container *ngTemplateOutlet="t; context: { $implicit: r[c.key], row: r }" />} @else {{{ r[c.key] }}}
                </td>
              }
            </tr>
          } @empty {
            <tr><td [attr.colspan]="columns().length + (selectable() ? 1 : 0)"><div class="yk21w-empty"><div class="yk21w-empty-icon"><svg yk21wIcon="search"></svg></div><p>{{ emptyText() }}</p></div></td></tr>
          }
        </tbody>
      </table>
    </div>
    <nav yk21wPagination label="Table pages" [total]="filtered().length" [(page)]="page" [(pageSize)]="pageSize" [pageSizes]="pageSizes()"></nav>`,
  host: { class: 'yk21w-data-table' },
})
export class Yk21wDataTable {
  readonly columns = input.required<DataColumn[]>();
  readonly rows = input.required<Row[]>();
  readonly filters = input<DataFilter[]>([]);
  readonly selectable = input(false, { transform: booleanAttribute });
  readonly searchLabel = input('Search');
  readonly emptyText = input('No rows match your search or filters.');
  readonly pageSizes = input<number[]>([10, 20, 50]);
  readonly selectionChange = output<Row[]>();

  private readonly cells = contentChildren(Yk21wCell);
  protected readonly query = signal('');
  protected readonly active = signal<Record<string, string>>({});
  protected readonly sort = signal<{ key: string; dir: 1 | -1 } | null>(null);
  protected readonly page = signal(1);
  readonly pageSize = signal(10);
  protected readonly selected = signal(new Set<Row>());

  protected readonly filtering = computed(() => !!this.query() || Object.values(this.active()).some(Boolean));
  readonly filtered = computed(() => {
    const q = this.query().toLowerCase();
    const f = this.active();
    let rows = this.rows().filter((r) => {
      for (const k in f) if (f[k] && String(r[k]) !== f[k]) return false;
      return !q || this.columns().some((c) => String(r[c.key]).toLowerCase().includes(q));
    });
    const s = this.sort();
    if (s) {
      rows = [...rows].sort((a, b) => {
        const x = a[s.key];
        const y = b[s.key];
        return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y))) * s.dir;
      });
    }
    return rows;
  });
  protected readonly pageRows = computed(() => {
    const count = Math.max(1, Math.ceil(this.filtered().length / this.pageSize()));
    const p = Math.min(this.page(), count);
    return this.filtered().slice((p - 1) * this.pageSize(), p * this.pageSize());
  });
  protected readonly allOn = computed(() => this.pageRows().length > 0 && this.pageRows().every((r) => this.selected().has(r)));
  protected readonly someOn = computed(() => this.pageRows().some((r) => this.selected().has(r)));
  protected readonly countText = computed(() => {
    const n = this.filtered().length;
    const sel = this.selected().size;
    return `${sel ? `${sel} selected of ` : ''}${n} ${n === 1 ? 'row' : 'rows'}`;
  });

  protected cellFor(key: string): TemplateRef<unknown> | null {
    return this.cells().find((c) => c.key() === key)?.template ?? null;
  }

  protected sortOf(key: string): string {
    const s = this.sort();
    return s?.key === key ? (s.dir === 1 ? 'ascending' : 'descending') : 'none';
  }

  protected sortBy(key: string): void {
    const s = this.sort();
    this.sort.set(s?.key === key ? (s.dir === 1 ? { key, dir: -1 } : null) : { key, dir: 1 });
  }

  protected setFilter(key: string, value: string): void {
    this.active.update((f) => ({ ...f, [key]: value }));
    this.page.set(1);
  }

  reset(): void {
    this.query.set('');
    this.active.set({});
    this.page.set(1);
  }

  private changeSelection(update: (s: Set<Row>) => void): void {
    const next = new Set(this.selected());
    update(next);
    this.selected.set(next);
    this.selectionChange.emit(this.rows().filter((r) => next.has(r)));
  }

  protected toggleRow(r: Row, on: boolean): void {
    this.changeSelection((s) => (on ? s.add(r) : s.delete(r)));
  }

  protected selectPage(on: boolean): void {
    this.changeSelection((s) => this.pageRows().forEach((r) => (on ? s.add(r) : s.delete(r))));
  }
}
