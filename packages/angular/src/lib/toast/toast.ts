import {
  ApplicationRef,
  Component,
  ComponentRef,
  ElementRef,
  EnvironmentInjector,
  Service,
  createComponent,
  inject,
  signal,
} from '@angular/core';
import { Yk21wIcon } from '../icon/icon';
import { Yk21wIconButton } from '../icon-button/icon-button';
import type { Tone } from '../core/core';

export interface ToastOptions {
  title?: string;
  message?: string;
  tone?: Tone;
  /** Milliseconds before it closes. null keeps it until dismissed. Default 5000. */
  duration?: number | null;
  action?: { label: string; onClick?: () => void };
}

export interface ToastRef {
  close(): void;
}

interface ToastItem extends ToastOptions {
  id: number;
  leaving: boolean;
}

const ICONS: Record<string, string> = { info: 'info', success: 'success', warning: 'warning', error: 'error' };

/** The stack of toasts. Created by Yk21wToastService; you do not place it yourself. */
@Component({
  selector: 'section[yk21wToaster]',
  imports: [Yk21wIcon, Yk21wIconButton],
  template: `@for (t of toasts(); track t.id) {
    <div
      class="yk21w-alert yk21w-toast"
      [class]="t.tone ? 'yk21w-alert-' + t.tone : ''"
      [attr.role]="t.tone === 'error' ? 'alert' : 'status'"
      [attr.data-leaving]="t.leaving ? '' : null"
      (mouseenter)="pause(t.id)"
      (mouseleave)="arm(t)"
    >
      <svg [yk21wIcon]="icons[t.tone || ''] || 'bell'"></svg>
      <div class="yk21w-alert-body">
        @if (t.title) {<p class="yk21w-alert-title">{{ t.title }}</p>}
        @if (t.message) {<p class="yk21w-toast-message">{{ t.message }}</p>}
        @if (t.action) {
          <div class="yk21w-toast-action"><button type="button" class="yk21w-button yk21w-button-secondary yk21w-button-sm" (click)="act(t)">{{ t.action.label }}</button></div>
        }
      </div>
      <span yk21wIconButton icon="x" label="Dismiss" size="sm" (click)="close(t.id)"></span>
    </div>
  }`,
  host: { class: 'yk21w-toaster', popover: 'manual', 'aria-label': 'Notifications' },
})
export class Yk21wToaster {
  protected readonly icons = ICONS;
  readonly toasts = signal<ToastItem[]>([]);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly timers = new Map<number, ReturnType<typeof setTimeout>>();
  private next = 1;

  add(opts: ToastOptions): ToastRef {
    const item: ToastItem = { ...opts, duration: opts.duration === undefined ? 5000 : opts.duration, id: this.next++, leaving: false };
    this.toasts.update((list) => [...list, item]);
    // Re-show so the stack sits above anything opened since, such as a dialog.
    if (this.el.matches(':popover-open')) this.el.hidePopover();
    this.el.showPopover();
    this.arm(item);
    return { close: () => this.close(item.id) };
  }

  close(id: number): void {
    this.pause(id);
    const item = this.toasts().find((t) => t.id === id);
    if (!item || item.leaving) return;
    this.toasts.update((list) => list.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
    setTimeout(() => {
      this.toasts.update((list) => list.filter((t) => t.id !== id));
      if (!this.toasts().length && this.el.matches(':popover-open')) this.el.hidePopover();
    }, 200);
  }

  protected pause(id: number): void {
    clearTimeout(this.timers.get(id));
    this.timers.delete(id);
  }

  protected arm(t: ToastItem): void {
    if (t.duration) this.timers.set(t.id, setTimeout(() => this.close(t.id), t.duration));
  }

  protected act(t: ToastItem): void {
    t.action?.onClick?.();
    this.close(t.id);
  }
}

/**
 * Shows toasts: `inject(Yk21wToastService).show({ tone: 'success', title: 'Saved' })`.
 * Needs folders: icon-button, icon, core.
 */
@Service()
export class Yk21wToastService {
  private readonly appRef = inject(ApplicationRef);
  private readonly injector = inject(EnvironmentInjector);
  private toaster?: ComponentRef<Yk21wToaster>;

  show(opts: ToastOptions): ToastRef {
    if (!this.toaster) {
      this.toaster = createComponent(Yk21wToaster, { environmentInjector: this.injector, hostElement: document.createElement('section') });
      this.appRef.attachView(this.toaster.hostView);
      document.body.appendChild(this.toaster.location.nativeElement);
      this.toaster.changeDetectorRef.detectChanges();
    }
    return this.toaster.instance.add(opts);
  }
}
