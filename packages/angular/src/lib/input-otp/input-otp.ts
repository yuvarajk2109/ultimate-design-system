import { booleanAttribute, Component, ElementRef, computed, inject, input, model, output, linkedSignal } from '@angular/core';
import type { Tone } from '../core/core';

/**
 * One box per character; typing moves on, Backspace moves back, paste spreads across the boxes.
 * `<div yk21wInputOtp label="Six digit code" [length]="6" [(value)]="code" (complete)="verify($event)"></div>`
 */
@Component({
  selector: 'div[yk21wInputOtp]',
  template: `@for (n of slots(); track n) {
      @if (length() >= 6 && n === length() / 2) {<span class="yk21w-otp-gap" aria-hidden="true"></span>}
      <input
        #slot
        class="yk21w-otp-slot"
        maxlength="1"
        [attr.inputmode]="numeric() ? 'numeric' : 'text'"
        [attr.pattern]="numeric() ? '[0-9]*' : null"
        [attr.autocomplete]="n === 0 ? 'one-time-code' : 'off'"
        [attr.aria-label]="'Character ' + (n + 1) + ' of ' + length()"
        [disabled]="disabled()"
        [value]="chars()[n] || ''"
        (input)="onInput($event, n)"
        (keydown)="onKey($event, n)"
        (paste)="onPaste($event, n)"
        (focus)="slot.select()"
      />
    }
    <input type="hidden" [name]="name()" [value]="value()" />`,
  host: { class: 'yk21w-otp', role: 'group', '[attr.aria-label]': 'label()', '[class]': "tone() ? 'yk21w-' + tone() : ''" },
})
export class Yk21wInputOtp {
  readonly label = input.required<string>();
  readonly length = input(6);
  readonly type = input<'numeric' | 'alphanumeric'>('numeric');
  readonly name = input('code');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly tone = input<Tone | undefined>(undefined);
  readonly value = model('');
  /** Fires with the code once every box is filled. */
  readonly complete = output<string>();

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  /** What each box shows: follows the model, but keeps gaps while the reader types out of order. */
  private readonly boxes = linkedSignal<string, string[]>({
    source: this.value,
    computation: (v, prev) => (prev && prev.value.join('') === v ? prev.value : v.split('')),
  });
  protected readonly numeric = computed(() => this.type() !== 'alphanumeric');
  protected readonly slots = computed(() => Array.from({ length: this.length() }, (_, n) => n));
  protected readonly chars = this.boxes.asReadonly();

  private inputs(): HTMLInputElement[] {
    return Array.from(this.el.querySelectorAll<HTMLInputElement>('.yk21w-otp-slot'));
  }

  private clean(text: string): string {
    return (text || '').replace(this.numeric() ? /\D/g : /[^A-Za-z0-9]/g, '').toUpperCase();
  }

  private commit(): void {
    const chars = this.inputs().map((i) => i.value);
    this.boxes.set(chars);
    const v = chars.join('');
    this.value.set(v);
    if (v.length === this.length()) this.complete.emit(v);
  }

  private fill(from: number, text: string): void {
    const list = this.inputs();
    let i = from;
    for (const ch of this.clean(text)) if (i < list.length) list[i++].value = ch;
    list[Math.min(i, list.length - 1)].focus();
    this.commit();
  }

  protected onInput(e: Event, n: number): void {
    const t = e.target as HTMLInputElement;
    const v = this.clean(t.value);
    if (v.length > 1) return this.fill(n, v);
    t.value = v;
    if (v && n < this.length() - 1) this.inputs()[n + 1].focus();
    this.commit();
  }

  protected onKey(e: KeyboardEvent, n: number): void {
    const list = this.inputs();
    if (e.key === 'Backspace' && !list[n].value && n > 0) {
      e.preventDefault();
      list[n - 1].value = '';
      list[n - 1].focus();
      this.commit();
    } else if (e.key === 'ArrowLeft' && n > 0) {
      e.preventDefault();
      list[n - 1].focus();
    } else if (e.key === 'ArrowRight' && n < list.length - 1) {
      e.preventDefault();
      list[n + 1].focus();
    }
  }

  protected onPaste(e: ClipboardEvent, n: number): void {
    e.preventDefault();
    this.fill(n, e.clipboardData?.getData('text') || '');
  }
}
