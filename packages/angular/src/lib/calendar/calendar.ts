import { booleanAttribute, Component, ElementRef, Injector, afterNextRender, computed, inject, input, model, output, signal } from '@angular/core';
import { Yk21wIconButton } from '../icon-button/icon-button';
import { addMonths, dayForKey, iso, monthGrid, parseIso, today, uid } from '../core/core';

export type CalendarPick = { value: string } | { start: string; end: string };

/**
 * Month grid for a date or a range, with full keyboard support.
 * `<div yk21wCalendar [(value)]="due"></div>` or `<div yk21wCalendar mode="range" [(start)]="from" [(end)]="to"></div>`
 * Dates are ISO strings (yyyy-mm-dd). Needs folders: icon-button, icon, core.
 */
@Component({
  selector: 'div[yk21wCalendar]',
  imports: [Yk21wIconButton],
  template: `<div class="yk21w-calendar-header">
      <span yk21wIconButton icon="chevron-left" label="Previous month" (click)="moveMonth(-1)"></span>
      <p class="yk21w-calendar-title" [id]="base + '-title'" aria-live="polite">{{ grid().title }}</p>
      <span yk21wIconButton icon="chevron-right" label="Next month" (click)="moveMonth(1)"></span>
    </div>
    <table class="yk21w-calendar-grid" role="grid" [attr.aria-labelledby]="base + '-title'">
      <thead><tr>@for (w of grid().weekdays; track w.abbr) {<th scope="col" [attr.abbr]="w.abbr">{{ w.short }}</th>}</tr></thead>
      <tbody>
        @for (week of grid().weeks; track $index) {
          <tr>
            @for (d of week; track d.iso) {
              <td><button
                type="button"
                class="yk21w-day"
                [attr.data-date]="d.iso"
                [tabIndex]="d.iso === focusIso() ? 0 : -1"
                [attr.aria-label]="d.label"
                [attr.aria-selected]="d.selected ? 'true' : null"
                [attr.data-range-start]="d.rangeStart ? '' : null"
                [attr.data-range-end]="d.rangeEnd ? '' : null"
                [attr.data-in-range]="d.inRange ? '' : null"
                [attr.data-today]="d.today ? '' : null"
                [attr.aria-current]="d.today ? 'date' : null"
                [attr.data-outside]="d.outside ? '' : null"
                [disabled]="d.disabled"
                (click)="choose(d.date)"
                (keydown)="onKey($event, d.date)"
              >{{ d.day }}</button></td>
            }
          </tr>
        }
      </tbody>
    </table>`,
  host: { class: 'yk21w-calendar', '[class.yk21w-calendar-bordered]': 'bordered()' },
})
export class Yk21wCalendar {
  readonly mode = input<'single' | 'range'>('single');
  readonly value = model('');
  readonly start = model('');
  readonly end = model('');
  readonly min = input('');
  readonly max = input('');
  /** 1 starts weeks on Monday, 0 on Sunday. */
  readonly weekStart = input<0 | 1>(1);
  readonly bordered = input(false, { transform: booleanAttribute });
  /** Fires after a day is chosen. */
  readonly picked = output<CalendarPick>();

  protected readonly base = uid('yk21w-cal');
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  private readonly focusDate = signal<Date | null>(null);

  private readonly range = computed(() => this.mode() === 'range');
  private readonly anchor = computed(() => parseIso(this.range() ? this.start() : this.value()));
  private readonly focused = computed(() => this.focusDate() || this.anchor() || today());
  protected readonly focusIso = computed(() => iso(this.focused()));
  protected readonly grid = computed(() =>
    monthGrid({
      view: this.focused(),
      weekStart: this.weekStart(),
      range: this.range(),
      start: this.anchor(),
      end: this.range() ? parseIso(this.end()) : null,
      min: parseIso(this.min()),
      max: parseIso(this.max()),
    })
  );

  /** Shows the month holding `date` (ISO string or Date). */
  show(date: string | Date): void {
    this.focusDate.set(typeof date === 'string' ? parseIso(date) : date);
  }

  /** Moves keyboard focus to the current day. */
  focus(): void {
    this.el.querySelector<HTMLElement>('.yk21w-day[tabindex="0"]')?.focus();
  }

  protected moveMonth(n: number): void {
    const f = this.focused();
    this.focusDate.set(addMonths(new Date(f.getFullYear(), f.getMonth(), 1), n));
  }

  protected choose(d: Date): void {
    if (this.range()) {
      const s = parseIso(this.start());
      if (!s || this.end() || d < s) {
        this.start.set(iso(d));
        this.end.set('');
      } else {
        this.end.set(iso(d));
      }
      this.picked.emit({ start: this.start(), end: this.end() });
    } else {
      this.value.set(iso(d));
      this.picked.emit({ value: this.value() });
    }
    this.focusDate.set(d);
    this.focusLater();
  }

  protected onKey(e: KeyboardEvent, d: Date): void {
    const next = dayForKey(d, e.key, e.shiftKey, this.weekStart());
    if (!next) return;
    e.preventDefault();
    this.focusDate.set(next);
    this.focusLater();
  }

  private focusLater(): void {
    afterNextRender(() => this.focus(), { injector: this.injector });
  }
}
