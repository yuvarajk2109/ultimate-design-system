import { booleanAttribute, Component, ElementRef, computed, inject, input, model, signal, viewChild } from '@angular/core';
import { Yk21wIcon } from '../icon/icon';
import { matchesQuery, uid } from '../core/core';

export interface ComboboxOption {
  value: string;
  label: string;
  keywords?: string;
  disabled?: boolean;
}

/**
 * Text input that filters a list of options; single, or multiple with tags and free text.
 * `<div yk21wCombobox label="Framework" [options]="frameworks" [(value)]="framework"></div>`
 * `value` is a string, or an array of strings when `multiple`. Needs folders: icon, core.
 */
@Component({
  selector: 'div[yk21wCombobox]',
  imports: [Yk21wIcon],
  template: `<label class="yk21w-label" [for]="id">{{ label() }}</label>
    <div class="yk21w-input-group">
      <svg yk21wIcon="search"></svg>
      @if (multiple()) {
        @for (o of chosen(); track o.value) {
          <span class="yk21w-tag"><span>{{ o.label }}</span><button type="button" [attr.aria-label]="'Remove ' + o.label" tabindex="-1" (click)="toggle(o); focusInput()"><svg yk21wIcon="x"></svg></button></span>
        }
      }
      <input
        #input
        class="yk21w-input"
        [id]="id"
        role="combobox"
        [attr.aria-controls]="id + '-list'"
        aria-autocomplete="list"
        autocomplete="off"
        [attr.aria-expanded]="open()"
        [attr.aria-activedescendant]="activeId()"
        [placeholder]="placeholder()"
        [value]="query()"
        (input)="onInput($event)"
        (focus)="show()"
        (keydown)="onKey($event)"
      />
    </div>
    <ul #list class="yk21w-listbox yk21w-combobox-panel" [id]="id + '-list'" role="listbox" popover="manual" [attr.aria-label]="label()">
      @for (o of all(); track o.value) {
        <li
          class="yk21w-option"
          role="option"
          [id]="id + '-o-' + $index"
          [attr.aria-selected]="isChosen(o)"
          [attr.aria-disabled]="o.disabled ? 'true' : null"
          [attr.data-active]="active() === o.value ? '' : null"
          [hidden]="!shown(o)"
          (pointerdown)="$event.preventDefault()"
          (click)="pick(o)"
        >{{ o.label }}</li>
      }
      @if (!visible().length) {<li class="yk21w-listbox-empty" role="presentation">{{ emptyText() }}</li>}
    </ul>`,
  host: { class: 'yk21w-combobox', '(document:pointerdown)': 'outside($event)' },
})
export class Yk21wCombobox {
  readonly label = input.required<string>();
  readonly options = input.required<ComboboxOption[]>();
  readonly placeholder = input('');
  readonly multiple = input(false, { transform: booleanAttribute });
  /** Enter adds typed text that matches no option. */
  readonly free = input(false, { transform: booleanAttribute });
  readonly emptyText = input('No results');
  readonly value = model<string | string[]>('');

  protected readonly id = uid('yk21w-combo');
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly inputEl = viewChild.required<ElementRef<HTMLInputElement>>('input');
  private readonly listEl = viewChild.required<ElementRef<HTMLElement>>('list');
  private readonly added = signal<ComboboxOption[]>([]);
  protected readonly query = signal('');
  protected readonly open = signal(false);
  protected readonly active = signal<string | null>(null);

  protected readonly all = computed(() => [...this.options(), ...this.added()]);
  private readonly values = computed(() => {
    const v = this.value();
    return Array.isArray(v) ? v : v ? [v] : [];
  });
  protected readonly chosen = computed(() => this.all().filter((o) => this.values().includes(o.value)));
  protected readonly visible = computed(() => this.all().filter((o) => this.shown(o) && !o.disabled));
  protected readonly activeId = computed(() => {
    const i = this.all().findIndex((o) => o.value === this.active());
    return i < 0 ? null : `${this.id}-o-${i}`;
  });

  protected shown(o: ComboboxOption): boolean {
    const q = this.query().trim();
    return !q || matchesQuery(`${o.label} ${o.keywords || ''}`, q);
  }

  protected isChosen(o: ComboboxOption): boolean {
    return this.values().includes(o.value);
  }

  protected show(): void {
    const list = this.listEl().nativeElement;
    if (!list.matches(':popover-open')) list.showPopover();
    this.open.set(true);
    this.active.set(this.visible()[0]?.value ?? null);
  }

  protected hide(): void {
    const list = this.listEl().nativeElement;
    if (list.matches(':popover-open')) list.hidePopover();
    this.open.set(false);
    this.active.set(null);
  }

  protected focusInput(): void {
    this.inputEl().nativeElement.focus();
  }

  protected toggle(o: ComboboxOption): void {
    const v = this.values();
    this.value.set(v.includes(o.value) ? v.filter((x) => x !== o.value) : [...v, o.value]);
  }

  protected pick(o: ComboboxOption): void {
    if (o.disabled) return;
    if (this.multiple()) {
      this.toggle(o);
      this.query.set('');
      this.active.set(this.visible()[0]?.value ?? null);
    } else {
      this.value.set(o.value);
      this.query.set(o.label);
      this.hide();
    }
    this.focusInput();
  }

  protected onInput(e: Event): void {
    this.query.set((e.target as HTMLInputElement).value);
    this.show();
  }

  protected outside(e: PointerEvent): void {
    if (this.open() && !this.el.contains(e.target as Node)) this.hide();
  }

  private move(dir: number): void {
    const vis = this.visible();
    if (!vis.length) return;
    const i = vis.findIndex((o) => o.value === this.active());
    const next = vis[(i + dir + vis.length) % vis.length];
    this.active.set(next.value);
    this.el.querySelector(`#${CSS.escape(this.activeId() || '')}`)?.scrollIntoView({ block: 'nearest' });
  }

  protected onKey(e: KeyboardEvent): void {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!this.open()) this.show();
      else this.move(e.key === 'ArrowDown' ? 1 : -1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const active = this.visible().find((o) => o.value === this.active());
      if (active) this.pick(active);
      else if (this.free() && this.query().trim()) {
        const text = this.query().trim();
        const opt = { value: text, label: text };
        this.added.update((list) => [...list, opt]);
        this.pick(opt);
      }
    } else if (e.key === 'Escape' && this.open()) {
      e.preventDefault();
      this.hide();
    } else if (e.key === 'Backspace' && this.multiple() && !this.query()) {
      const last = this.chosen().at(-1);
      if (last) this.toggle(last);
    } else if (e.key === 'Tab') {
      this.hide();
    }
  }
}
