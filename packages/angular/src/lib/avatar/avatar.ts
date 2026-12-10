import { Component, computed, input, signal } from '@angular/core';

/**
 * Profile image with an initials fallback when the image is missing or fails.
 * `<span yk21wAvatar name="Ada Lovelace" src="/ada.jpg"></span>`
 * Without a name, project an icon instead: `<span yk21wAvatar label="Unknown user"><svg yk21wIcon="user"></svg></span>`.
 */
@Component({
  selector: 'span[yk21wAvatar]',
  template: `@if (src()) {<img [src]="src()" alt="" [attr.data-failed]="failed() ? '' : null" (error)="failed.set(true)" (load)="failed.set(false)" />}{{ initials() }}<ng-content />`,
  host: {
    class: 'yk21w-avatar',
    role: 'img',
    '[attr.aria-label]': 'label() || name()',
    '[class.yk21w-avatar-sm]': "size() === 'sm'",
    '[class.yk21w-avatar-lg]': "size() === 'lg'",
    '[class.yk21w-avatar-xl]': "size() === 'xl'",
  },
})
export class Yk21wAvatar {
  readonly name = input('');
  readonly src = input<string | undefined>(undefined);
  readonly size = input<'sm' | 'md' | 'lg' | 'xl'>('md');
  /** Overrides the accessible name, which is the name by default. */
  readonly label = input<string | undefined>(undefined);

  protected readonly failed = signal(false);
  protected readonly initials = computed(() =>
    this.name()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('')
  );
}
