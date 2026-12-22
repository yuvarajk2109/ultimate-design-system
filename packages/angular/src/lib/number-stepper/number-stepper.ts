import { booleanAttribute, Component, computed, ElementRef, input, model, viewChild } from '@angular/core';
import { Yk21wIconButton } from '../icon-button/icon-button';

/**
 * Number input between a decrease and an increase button. Buttons turn off at `min` and `max`.
 * `<div yk21wNumberStepper label="Quantity" [min]="1" [max]="10" [(value)]="quantity"></div>`
 * Needs folders: icon-button, icon, core.
 */
@Component({
  selector: 'div[yk21wNumberStepper]',
  imports: [Yk21wIconButton],
  template: `<span yk21wIconButton icon="minus" variant="secondary" [label]="'Decrease ' + label().toLowerCase()" [disabled]="atMin()" (click)="step(-1)"></span>
    <input
      #field
      class="yk21w-input"
      type="number"
      [attr.id]="inputId()"
      [attr.aria-label]="label()"
      [attr.min]="min()"
      [attr.max]="max()"
      [attr.step]="stepSize()"
      [disabled]="disabled()"
      [value]="value()"
      (change)="commit()"
    />
    <span yk21wIconButton icon="plus" variant="secondary" [label]="'Increase ' + label().toLowerCase()" [disabled]="atMax()" (click)="step(1)"></span>`,
  host: { class: 'yk21w-number-stepper', role: 'group', '[attr.aria-label]': 'label()' },
})
export class Yk21wNumberStepper {
  readonly value = model(0);
  /** Accessible name of the field, also used in the button labels. */
  readonly label = input.required<string>();
  readonly min = input<number | undefined>(undefined);
  readonly max = input<number | undefined>(undefined);
  readonly stepSize = input(1);
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Id for the input, so a visible label can point at it. */
  readonly inputId = input<string | undefined>(undefined);

  private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');
  protected readonly atMin = computed(() => this.disabled() || this.value() <= (this.min() ?? -Infinity));
  protected readonly atMax = computed(() => this.disabled() || this.value() >= (this.max() ?? Infinity));

  protected step(direction: 1 | -1): void {
    if (direction === 1 ? this.atMax() : this.atMin()) return;
    const el = this.field().nativeElement;
    if (direction === 1) el.stepUp();
    else el.stepDown();
    this.commit();
    // The button that reached its end is about to turn off; keep the keyboard inside the control.
    if (direction === 1 ? this.atMax() : this.atMin()) el.focus();
  }

  /** Brings a typed value back inside min and max. An emptied field returns to the last value. */
  protected commit(): void {
    const el = this.field().nativeElement;
    const typed = Number.isNaN(el.valueAsNumber) ? this.value() : el.valueAsNumber;
    const next = Math.min(Math.max(typed, this.min() ?? -Infinity), this.max() ?? Infinity);
    el.value = String(next);
    this.value.set(next);
  }
}
