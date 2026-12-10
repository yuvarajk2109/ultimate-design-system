import { booleanAttribute, Component, ElementRef, computed, input, viewChild } from '@angular/core';
import { Yk21wIcon } from '../icon/icon';
import type { Placement, Size, Tone } from '../core/core';

/**
 * Circular icon-only button, always inside a tooltip that repeats its label.
 * `variant` is exactly one style: primary, secondary, tertiary (default), info, success, warning or error.
 * `<span yk21wIconButton icon="edit" label="Edit" (click)="edit()"></span>`
 * Needs folders: icon, core.
 */
@Component({
  selector: 'span[yk21wIconButton]',
  imports: [Yk21wIcon],
  template: `<button
      #button
      [attr.type]="type()"
      class="yk21w-button yk21w-button-icon"
      [class]="buttonClass()"
      [attr.aria-label]="label()"
      [attr.aria-expanded]="expanded()"
      [attr.aria-controls]="controls()"
      [attr.aria-haspopup]="haspopup()"
      [attr.aria-pressed]="pressed()"
      [disabled]="disabled()"
    ><svg [yk21wIcon]="icon()"></svg></button
    ><span class="yk21w-tooltip-content" role="tooltip">{{ label() }}</span>`,
  host: {
    class: 'yk21w-tooltip',
    '[class.yk21w-tooltip-bottom]': "place() === 'bottom'",
    '[class.yk21w-tooltip-start]': "place() === 'start'",
    '[class.yk21w-tooltip-end]': "place() === 'end'",
  },
})
export class Yk21wIconButton {
  readonly icon = input.required<string>();
  /** Accessible name, also shown in the tooltip. */
  readonly label = input.required<string>();
  readonly variant = input<'primary' | 'secondary' | 'tertiary' | Tone>('tertiary');
  readonly size = input<Size>('md');
  readonly place = input<Placement>('top');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly expanded = input<boolean | undefined>(undefined);
  readonly pressed = input<boolean | undefined>(undefined);
  readonly controls = input<string | undefined>(undefined);
  readonly haspopup = input<string | undefined>(undefined);

  /** The inner button, for focus or popover wiring. */
  readonly button = viewChild.required<ElementRef<HTMLButtonElement>>('button');

  protected readonly buttonClass = computed(() => {
    const c: string[] = [];
    if (this.variant() !== 'primary') c.push(`yk21w-button-${this.variant()}`);
    if (this.size() !== 'md') c.push(`yk21w-button-${this.size()}`);
    return c.join(' ');
  });
}
