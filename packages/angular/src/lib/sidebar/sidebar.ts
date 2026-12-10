import { booleanAttribute, Component, DestroyRef, ElementRef, afterNextRender, computed, inject, input, signal } from '@angular/core';
import { store } from '../core/core';

const KEY = 'yk21w-sidebar-collapsed';

/**
 * Side navigation inside `.yk21w-app`: collapses to a rail when inline, slides in as a panel when the CSS
 * switches it to overlay. Bind a header icon button to it:
 * `<span yk21wIconButton icon="menu" [label]="side.toggleLabel()" [expanded]="side.expanded()" (click)="side.toggle()"></span>`
 * `<aside yk21wSidebar #side="yk21wSidebar" aria-label="Main" remember>...</aside>`
 * Needs folders: core.
 */
@Component({
  selector: 'aside[yk21wSidebar]',
  exportAs: 'yk21wSidebar',
  template: `<ng-content />`,
  host: {
    class: 'yk21w-sidebar',
    '[attr.data-collapsed]': "collapsed() ? '' : null",
    '[attr.data-open]': "opened() ? '' : null",
    '(click)': 'onClick($event)',
    '(document:keydown.escape)': 'close()',
    '(document:click)': 'onDocClick($event)',
  },
})
export class Yk21wSidebar {
  /** Remembers the collapsed rail between visits. */
  readonly remember = input(false, { transform: booleanAttribute });

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  protected readonly collapsed = signal(false);
  protected readonly opened = signal(false);
  private readonly mode = signal<'inline' | 'overlay'>('inline');

  readonly expanded = computed(() => (this.mode() === 'overlay' ? this.opened() : !this.collapsed()));
  readonly toggleLabel = computed(() =>
    this.mode() === 'overlay' ? (this.opened() ? 'Close navigation' : 'Open navigation') : this.collapsed() ? 'Expand sidebar' : 'Collapse sidebar'
  );

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (this.remember() && store.get(KEY) === '1') this.collapsed.set(true);
      this.mode.set(this.readMode());
      const app = this.el.closest('.yk21w-app');
      if (!app) return;
      const ro = new ResizeObserver(() => {
        const now = this.readMode();
        if (now === this.mode()) return;
        this.mode.set(now);
        this.opened.set(false);
      });
      ro.observe(app);
      destroy.onDestroy(() => ro.disconnect());
    });
  }

  private readMode(): 'inline' | 'overlay' {
    return getComputedStyle(this.el).getPropertyValue('--yk21w-sidebar-mode').trim() === 'overlay' ? 'overlay' : 'inline';
  }

  toggle(): void {
    this.mode.set(this.readMode());
    if (this.mode() === 'overlay') this.opened.set(!this.opened());
    else {
      this.collapsed.set(!this.collapsed());
      store.set(KEY, this.collapsed() ? '1' : '0');
    }
  }

  close(): void {
    this.opened.set(false);
  }

  protected onClick(e: MouseEvent): void {
    if (this.mode() === 'overlay' && (e.target as HTMLElement).closest('a[href]')) this.close();
  }

  protected onDocClick(e: MouseEvent): void {
    const backdrop = (e.target as HTMLElement).closest?.('.yk21w-app-backdrop');
    if (backdrop && backdrop.parentElement === this.el.parentElement) this.close();
  }
}
