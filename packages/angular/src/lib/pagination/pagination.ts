import { booleanAttribute, Component, computed, input, model, output } from '@angular/core';
import { Yk21wIconButton } from '../icon-button/icon-button';
import { pageList, uid } from '../core/core';

export interface PageChange {
  page: number;
  pageSize: number;
}

/**
 * Page navigation: rows per page and range, go to page, and page numbers (or "page of total" when short).
 * `<nav yk21wPagination [total]="248" [(page)]="page" [(pageSize)]="size"></nav>`
 * Needs folders: icon-button, icon, core.
 */
@Component({
  selector: 'nav[yk21wPagination]',
  imports: [Yk21wIconButton],
  template: `<div class="yk21w-pagination-info">
      <label>Rows per page
        <select #sizes class="yk21w-select yk21w-select-sm" (change)="setSize(+sizes.value)">
          @for (s of pageSizes(); track s) {<option [selected]="s === pageSize()">{{ s }}</option>}
        </select>
      </label>
      <span>{{ from() }} to {{ to() }} of {{ total() }}</span>
    </div>
    <div class="yk21w-pagination-goto">
      <label [for]="base + '-go'">Go to page
        <input #goTo class="yk21w-input yk21w-input-sm" [id]="base + '-go'" type="number" min="1" [max]="count()" [value]="current()" (change)="go(+goTo.value || 1)" />
      </label>
    </div>
    <div class="yk21w-pagination-pages">
      <span yk21wIconButton icon="chevron-left" label="Previous page" [disabled]="current() === 1" (click)="go(current() - 1)"></span>
      @if (short()) {
        <span class="yk21w-pagination-count" aria-live="polite">{{ current() }} of {{ count() }}</span>
      } @else {
        @for (p of pages(); track $index) {
          @if (p) {
            <button type="button" class="yk21w-pagination-page" [attr.aria-current]="p === current() ? 'page' : null" [attr.aria-label]="'Page ' + p" (click)="go(p)">{{ p }}</button>
          } @else {
            <span class="yk21w-pagination-gap" aria-hidden="true">...</span>
          }
        }
      }
      <span yk21wIconButton icon="chevron-right" label="Next page" [disabled]="current() === count()" (click)="go(current() + 1)"></span>
    </div>`,
  host: { class: 'yk21w-pagination', '[attr.aria-label]': 'label()' },
})
export class Yk21wPagination {
  readonly total = input.required<number>();
  readonly page = model(1);
  readonly pageSize = model(10);
  readonly pageSizes = input<number[]>([10, 20, 50]);
  /** Swaps the page numbers for "page of total". */
  readonly short = input(false, { transform: booleanAttribute });
  readonly label = input('Pagination');
  /** Fires with the page and page size whenever either changes. */
  readonly changed = output<PageChange>();

  protected readonly base = uid('yk21w-pg');
  protected readonly count = computed(() => Math.max(1, Math.ceil(this.total() / this.pageSize())));
  protected readonly current = computed(() => Math.min(Math.max(1, this.page()), this.count()));
  protected readonly pages = computed(() => pageList(this.current(), this.count()));
  protected readonly from = computed(() => (this.total() ? (this.current() - 1) * this.pageSize() + 1 : 0));
  protected readonly to = computed(() => Math.min(this.total(), this.current() * this.pageSize()));

  go(page: number): void {
    const p = Math.min(Math.max(1, page), this.count());
    this.page.set(p);
    this.changed.emit({ page: p, pageSize: this.pageSize() });
  }

  protected setSize(size: number): void {
    const first = (this.current() - 1) * this.pageSize();
    this.pageSize.set(size);
    this.go(Math.floor(first / size) + 1);
  }
}
