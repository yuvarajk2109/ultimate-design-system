import { booleanAttribute, Component, DestroyRef, ElementRef, afterNextRender, computed, inject, input, signal, viewChild } from '@angular/core';
import { Yk21wIconButton } from '../icon-button/icon-button';

/**
 * Horizontal slides with swipe, buttons, dots and optional autoplay.
 * `<div yk21wCarousel label="Highlights" [autoplay]="5000" loop><div class="yk21w-carousel-slide">...</div></div>`
 * Needs folders: icon-button, icon, core.
 */
@Component({
  selector: 'div[yk21wCarousel]',
  imports: [Yk21wIconButton],
  template: `<div #track class="yk21w-carousel-track" (scroll)="onScroll()"><ng-content /></div>
    <div class="yk21w-carousel-controls">
      <div class="yk21w-carousel-dots">
        @for (n of dots(); track n) {
          <button type="button" class="yk21w-carousel-dot" [attr.aria-current]="n === current() ? 'true' : null" [attr.aria-label]="'Go to slide ' + (n + 1)" (click)="goTo(n)"></button>
        }
      </div>
      <div class="yk21w-carousel-buttons">
        @if (autoplay() && !reduced()) {
          <span yk21wIconButton [icon]="playing() ? 'pause' : 'play'" [label]="playing() ? 'Pause slides' : 'Play slides'" variant="secondary" size="sm" (click)="togglePlay()"></span>
        }
        <span yk21wIconButton icon="chevron-left" label="Previous slide" variant="secondary" size="sm" [disabled]="!loop() && current() === 0" (click)="goTo(current() - 1)"></span>
        <span yk21wIconButton icon="chevron-right" label="Next slide" variant="secondary" size="sm" [disabled]="!loop() && atEnd()" (click)="goTo(current() + 1)"></span>
      </div>
    </div>`,
  host: {
    class: 'yk21w-carousel',
    role: 'region',
    'aria-roledescription': 'carousel',
    '[attr.aria-label]': 'label()',
    '(mouseenter)': 'hold(true)',
    '(mouseleave)': 'hold(false)',
    '(focusin)': 'hold(true)',
    '(focusout)': 'hold(false)',
  },
})
export class Yk21wCarousel {
  readonly label = input.required<string>();
  /** Milliseconds between slides; 0 turns autoplay off. Ignored when the reader prefers reduced motion. */
  readonly autoplay = input(0);
  readonly loop = input(false, { transform: booleanAttribute });

  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  protected readonly count = signal(0);
  protected readonly current = signal(0);
  protected readonly atEnd = signal(false);
  protected readonly playing = signal(true);
  protected readonly dots = computed(() => Array.from({ length: this.count() }, (_, n) => n));
  protected readonly reduced = signal(false);
  private held = false;
  private timer?: ReturnType<typeof setInterval>;
  private raf = 0;

  constructor() {
    afterNextRender(() => {
      this.reduced.set(matchMedia('(prefers-reduced-motion: reduce)').matches);
      const list = this.slides();
      list.forEach((s, n) => {
        s.setAttribute('role', 'group');
        s.setAttribute('aria-roledescription', 'slide');
        s.setAttribute('aria-label', `${n + 1} of ${list.length}`);
      });
      this.count.set(list.length);
      this.sync();
      this.start();
    });
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  private slides(): HTMLElement[] {
    return Array.from(this.track().nativeElement.querySelectorAll<HTMLElement>('.yk21w-carousel-slide'));
  }

  goTo(n: number): void {
    const list = this.slides();
    const t = this.track().nativeElement;
    if (n >= list.length || (n > this.current() && this.atEnd())) n = this.loop() ? 0 : list.length - 1;
    if (n < 0) n = this.loop() ? list.length - 1 : 0;
    t.scrollTo({ left: list[n].offsetLeft - list[0].offsetLeft });
  }

  protected onScroll(): void {
    cancelAnimationFrame(this.raf);
    this.raf = requestAnimationFrame(() => this.sync());
  }

  private sync(): void {
    const t = this.track().nativeElement;
    const list = this.slides();
    if (!list.length) return;
    const base = list[0].offsetLeft;
    let best = 0;
    list.forEach((s, n) => {
      if (Math.abs(s.offsetLeft - base - t.scrollLeft) < Math.abs(list[best].offsetLeft - base - t.scrollLeft)) best = n;
    });
    this.current.set(best);
    this.atEnd.set(t.scrollLeft >= t.scrollWidth - t.clientWidth - 2 || best === list.length - 1);
  }

  protected togglePlay(): void {
    this.playing.set(!this.playing());
    this.start();
  }

  protected hold(on: boolean): void {
    this.held = on;
    this.start();
  }

  private start(): void {
    clearInterval(this.timer);
    if (this.autoplay() && !this.reduced() && this.playing() && !this.held) this.timer = setInterval(() => this.goTo(this.current() + 1), this.autoplay());
  }
}
