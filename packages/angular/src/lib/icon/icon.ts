import { Component, input } from '@angular/core';

/**
 * An icon from the yk21-web sprite: `<svg yk21wIcon="search"></svg>`.
 * Needs: the icon sprite (icons.js) on the page.
 */
@Component({
  selector: 'svg[yk21wIcon]',
  template: `<svg:use [attr.href]="'#yk21w-icon-' + yk21wIcon()" />`,
  host: {
    class: 'yk21w-icon',
    'aria-hidden': 'true',
    '[class.yk21w-icon-sm]': "size() === 'sm'",
    '[class.yk21w-icon-md]': "size() === 'md'",
    '[class.yk21w-icon-lg]': "size() === 'lg'",
  },
})
export class Yk21wIcon {
  /** Icon name, as in packages/icons/svg. */
  readonly yk21wIcon = input.required<string>();
  /** Leave unset for the size the surrounding component gives it. */
  readonly size = input<'sm' | 'md' | 'lg' | undefined>(undefined);
}
