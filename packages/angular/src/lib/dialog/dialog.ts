import { booleanAttribute, Component, Directive, ElementRef, effect, inject, input, model, output } from '@angular/core';
import type { Tone } from '../core/core';

/**
 * Modal window built on `<dialog>`. Write the header, content and footer with the CSS classes inside it.
 * `<dialog yk21wDialog [(open)]="editing" aria-labelledby="edit-title">...</dialog>`
 * A standard dialog closes on Escape and backdrop click; `alert` (role="alertdialog") closes only from its buttons.
 */
@Component({
  selector: 'dialog[yk21wDialog]',
  exportAs: 'yk21wDialog',
  template: `<ng-content />`,
  host: {
    class: 'yk21w-dialog',
    '[class.yk21w-dialog-sm]': "size() === 'sm'",
    '[class.yk21w-dialog-lg]': "size() === 'lg'",
    '[class.yk21w-dialog-full]': "size() === 'full'",
    '[class.yk21w-dialog-side]': "placement() === 'side'",
    '[class.yk21w-dialog-bottom]': "placement() === 'bottom'",
    '[class]': "tone() ? 'yk21w-dialog-' + tone() : ''",
    '[attr.role]': "alert() ? 'alertdialog' : null",
    '(close)': 'onClose()',
    '(cancel)': 'onCancel($event)',
    '(click)': 'onClick($event)',
  },
})
export class Yk21wDialog {
  readonly open = model(false);
  readonly size = input<'sm' | 'md' | 'lg' | 'full'>('md');
  readonly placement = input<'center' | 'side' | 'bottom'>('center');
  readonly tone = input<Tone | undefined>(undefined);
  readonly alert = input(false, { transform: booleanAttribute });
  /** Fires with the dialog's return value when it closes. */
  readonly closed = output<string>();

  readonly element = inject<ElementRef<HTMLDialogElement>>(ElementRef).nativeElement;

  constructor() {
    effect(() => {
      const d = this.element;
      if (this.open() && !d.open) {
        // A dialog dismissed with Escape keeps the last return value, so clear it on each opening.
        d.returnValue = '';
        d.showModal();
      } else if (!this.open() && d.open) d.close();
    });
  }

  show(): void {
    this.open.set(true);
  }

  close(value = ''): void {
    if (this.element.open) this.element.close(value);
  }

  protected onClose(): void {
    this.open.set(false);
    this.closed.emit(this.element.returnValue);
  }

  protected onCancel(e: Event): void {
    if (this.alert()) e.preventDefault();
  }

  protected onClick(e: MouseEvent): void {
    if (this.alert() || e.target !== this.element) return;
    const r = this.element.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) this.close('');
  }
}

/** Closes the surrounding dialog with an optional return value: `<button yk21wDialogClose="cancel">`. */
@Directive({ selector: '[yk21wDialogClose]', host: { '(click)': 'dialog.close(yk21wDialogClose())' } })
export class Yk21wDialogClose {
  readonly yk21wDialogClose = input('');
  protected readonly dialog = inject(Yk21wDialog);
}
