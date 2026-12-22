import { Component, computed, ElementRef, input, model, output, viewChild } from '@angular/core';
import { Yk21wIcon } from '../icon/icon';

export interface FilterChoice {
  key: string;
  label: string;
  options: string[];
}

export interface FilterChange {
  search: string;
  values: Record<string, string>;
}

/**
 * Search, one dropdown per filter and an icon-only reset button that is on only while something is filtered.
 * It reports what was chosen; the list it belongs to does the filtering.
 * `<div yk21wFilterBar [filters]="filters" [(search)]="search" [(values)]="values" [count]="rows().length + ' orders'"></div>`
 * Needs folders: icon.
 */
@Component({
  selector: 'div[yk21wFilterBar]',
  imports: [Yk21wIcon],
  template: `<div class="yk21w-input-group">
      <svg yk21wIcon="search"></svg><input #field class="yk21w-input" type="search" [placeholder]="searchLabel()" [attr.aria-label]="searchLabel()" [value]="search()" (input)="setSearch(field.value)" />
    </div>
    @for (f of filters(); track f.key) {
      <select #choice class="yk21w-select" [attr.aria-label]="f.label" (change)="setValue(f.key, choice.value)">
        <option value="" [selected]="!values()[f.key]">{{ f.label }}: all</option>
        @for (o of f.options; track o) {<option [selected]="values()[f.key] === o">{{ o }}</option>}
      </select>
    }
    <span class="yk21w-filter-bar-count" aria-live="polite">{{ count() }}</span>
    <span class="yk21w-tooltip yk21w-tooltip-start"
      ><button type="button" class="yk21w-button yk21w-button-secondary yk21w-button-icon" aria-label="Reset filters" [disabled]="!filtering()" (click)="reset()"><svg yk21wIcon="refresh"></svg></button
      ><span class="yk21w-tooltip-content" role="tooltip">Reset filters</span></span
    >`,
  host: { class: 'yk21w-filter-bar' },
})
export class Yk21wFilterBar {
  readonly filters = input<FilterChoice[]>([]);
  readonly search = model('');
  /** Chosen option per filter key. A filter set to "all" has no entry. */
  readonly values = model<Record<string, string>>({});
  readonly searchLabel = input('Search');
  /** Short result count, such as "12 orders". */
  readonly count = input('');
  /** Fires with the search and values whenever either changes. */
  readonly changed = output<FilterChange>();

  private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');
  protected readonly filtering = computed(() => !!this.search().trim() || Object.keys(this.values()).length > 0);

  protected setSearch(search: string): void {
    this.search.set(search);
    this.emit();
  }

  protected setValue(key: string, value: string): void {
    const next = { ...this.values() };
    if (value) next[key] = value;
    else delete next[key];
    this.values.set(next);
    this.emit();
  }

  reset(): void {
    this.search.set('');
    this.values.set({});
    this.emit();
    this.field().nativeElement.focus();
  }

  private emit(): void {
    this.changed.emit({ search: this.search().trim(), values: this.values() });
  }
}
