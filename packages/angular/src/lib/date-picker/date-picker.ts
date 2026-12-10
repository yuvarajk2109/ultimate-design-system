import { booleanAttribute, Component, ElementRef, computed, input, model, output, signal, viewChild } from '@angular/core';
import { Yk21wIcon } from '../icon/icon';
import { CalendarPick, Yk21wCalendar } from '../calendar/calendar';
import { datePresets, formatDate, iso, parseIso, uid } from '../core/core';

/**
 * Read-only input that opens a popover calendar, with optional presets.
 * `<div yk21wDatePicker inputId="due" [(value)]="due" presets></div>`
 * Needs folders: calendar, icon-button, icon, core.
 */
@Component({
  selector: 'div[yk21wDatePicker]',
  imports: [Yk21wIcon, Yk21wCalendar],
  template: `<div class="yk21w-popover-anchor">
    <div class="yk21w-input-group" (click)="toggle()">
      <svg yk21wIcon="calendar"></svg>
      <input #input class="yk21w-input" [id]="inputId()" readonly [placeholder]="placeholder()" [value]="text()" aria-haspopup="dialog" [attr.aria-expanded]="open()" (keydown)="onInputKey($event)" />
    </div>
    <div #panel class="yk21w-popover yk21w-date-panel" popover role="dialog" [attr.aria-label]="mode() === 'range' ? 'Choose dates' : 'Choose a date'" (toggle)="onToggle($event)">
      <div class="yk21w-date-panel-body">
        @if (presets()) {
          <div class="yk21w-date-presets" role="group" aria-label="Presets">
            @for (p of presetList(); track p.label) {
              <button type="button" [attr.aria-pressed]="activePreset() === $index" (click)="applyPreset($index)">{{ p.label }}</button>
            }
          </div>
        }
        <div yk21wCalendar [mode]="mode()" [min]="min()" [max]="max()" [(value)]="value" [(start)]="start" [(end)]="end" (picked)="onPicked($event)"></div>
      </div>
    </div>
  </div>`,
  host: { class: 'yk21w-date-picker' },
})
export class Yk21wDatePicker {
  readonly mode = input<'single' | 'range'>('single');
  readonly value = model('');
  readonly start = model('');
  readonly end = model('');
  readonly min = input('');
  readonly max = input('');
  readonly presets = input(false, { transform: booleanAttribute });
  readonly placeholder = input('Pick a date');
  /** Id for the input, so a label can point at it. */
  readonly inputId = input(uid('yk21w-date'));
  readonly picked = output<CalendarPick>();

  private readonly input = viewChild.required<ElementRef<HTMLInputElement>>('input');
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');
  private readonly calendar = viewChild.required(Yk21wCalendar);
  protected readonly open = signal(false);
  protected readonly activePreset = signal(-1);
  protected readonly presetList = computed(() => datePresets(this.mode() === 'range'));

  protected readonly text = computed(() => {
    if (this.mode() === 'single') return formatDate(parseIso(this.value()));
    const s = formatDate(parseIso(this.start()));
    return this.end() ? `${s} to ${formatDate(parseIso(this.end()))}` : s;
  });

  toggle(): void {
    this.panel().nativeElement.togglePopover();
  }

  protected onToggle(e: Event): void {
    const isOpen = (e as ToggleEvent).newState === 'open';
    this.open.set(isOpen);
    if (isOpen) this.calendar().focus();
  }

  protected onInputKey(e: KeyboardEvent): void {
    if (e.key !== 'ArrowDown' && e.key !== 'Enter') return;
    e.preventDefault();
    this.panel().nativeElement.showPopover();
  }

  protected applyPreset(n: number): void {
    const p = this.presetList()[n];
    this.activePreset.set(n);
    if (this.mode() === 'range') {
      this.start.set(iso(p.start));
      this.end.set(iso(p.end || p.start));
    } else this.value.set(iso(p.start));
    this.calendar().show(p.start);
    this.finish(this.mode() === 'range' ? { start: this.start(), end: this.end() } : { value: this.value() });
  }

  protected onPicked(pick: CalendarPick): void {
    this.activePreset.set(-1);
    this.finish(pick);
  }

  private finish(pick: CalendarPick): void {
    this.picked.emit(pick);
    if ('value' in pick || pick.end) {
      this.panel().nativeElement.hidePopover();
      this.input().nativeElement.focus();
    }
  }
}
