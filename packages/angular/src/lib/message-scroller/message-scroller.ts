import { booleanAttribute, Component, DestroyRef, ElementRef, Injector, afterNextRender, inject, input, output, signal, viewChild } from '@angular/core';
import { Yk21wIcon } from '../icon/icon';

const NEAR = 32;

/**
 * Chat scroll container. Follows new content while the reader is at the bottom, offers a jump button when not,
 * anchors a new turn to the top, keeps its place when history is prepended and jumps to any message.
 * `<div yk21wMessageScroller history (loadHistory)="more()">@for (m of messages) {...}<form class="yk21w-scroller-composer">...</form></div>`
 * Needs folders: icon.
 */
@Component({
  selector: 'div[yk21wMessageScroller]',
  exportAs: 'yk21wMessageScroller',
  imports: [Yk21wIcon],
  template: `<div #viewport class="yk21w-scroller-viewport" (scroll)="onScroll()">
      <div #content class="yk21w-scroller-content">
        @if (history()) {
          <div #top class="yk21w-scroller-history">
            @if (done()) {Start of the conversation} @else {<span class="yk21w-spinner yk21w-spinner-sm" role="status" aria-label="Loading earlier messages"></span>}
          </div>
        }
        <ng-content />
        @if (anchored()) {<div #spacer class="yk21w-scroller-spacer" aria-hidden="true"></div>}
      </div>
    </div>
    <button type="button" class="yk21w-button yk21w-button-secondary yk21w-button-sm yk21w-scroller-jump" (click)="latest()"><svg yk21wIcon="arrow-down"></svg>Latest</button>
    <ng-content select=".yk21w-scroller-composer" />`,
  host: { class: 'yk21w-scroller', '[attr.data-away]': "away() ? '' : null" },
})
export class Yk21wMessageScroller {
  /** Shows a loader at the top and fires loadHistory when it comes into view. */
  readonly history = input(false, { transform: booleanAttribute });
  readonly loadHistory = output<void>();

  private readonly viewport = viewChild.required<ElementRef<HTMLElement>>('viewport');
  private readonly content = viewChild.required<ElementRef<HTMLElement>>('content');
  private readonly top = viewChild<ElementRef<HTMLElement>>('top');
  private readonly spacer = viewChild<ElementRef<HTMLElement>>('spacer');
  private readonly injector = inject(Injector);
  protected readonly away = signal(false);
  protected readonly done = signal(false);
  protected readonly anchored = signal(false);
  private anchorEl: HTMLElement | null = null;
  private follow = true;
  private loading = false;
  private frame = 0;

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const ro = new ResizeObserver(() => {
        // Defer so resizing the spacer never loops inside the observer.
        cancelAnimationFrame(this.frame);
        this.frame = requestAnimationFrame(() => {
          this.sizeSpacer();
          if (this.follow) this.vp.scrollTop = this.vp.scrollHeight;
        });
      });
      ro.observe(this.content().nativeElement);
      const top = this.top()?.nativeElement;
      let io: IntersectionObserver | undefined;
      if (top) {
        io = new IntersectionObserver(
          (entries) => {
            if (entries[0].isIntersecting && !this.loading && !this.done()) {
              this.loading = true;
              this.loadHistory.emit();
            }
          },
          { root: this.vp }
        );
        io.observe(top);
      }
      this.toBottom(false);
      destroy.onDestroy(() => {
        cancelAnimationFrame(this.frame);
        ro.disconnect();
        io?.disconnect();
      });
    });
  }

  private get vp(): HTMLElement {
    return this.viewport().nativeElement;
  }

  toBottom(smooth = true): void {
    this.vp.scrollTo({ top: this.vp.scrollHeight, behavior: smooth ? 'smooth' : 'instant' });
    this.follow = true;
  }

  /** Scrolls a new turn to the top and keeps it there while the reply streams in below. */
  anchor(turn: HTMLElement): void {
    this.anchorEl = turn;
    this.follow = false;
    this.anchored.set(true);
    afterNextRender(
      () => {
        this.sizeSpacer();
        const pad = parseFloat(getComputedStyle(this.content().nativeElement).paddingTop) || 0;
        this.vp.scrollTo({ top: turn.offsetTop - this.content().nativeElement.offsetTop - pad, behavior: 'smooth' });
      },
      { injector: this.injector }
    );
  }

  /** Run your update that adds older messages; the view keeps its place. */
  prepend(update: () => void): void {
    const before = this.vp.scrollHeight;
    update();
    afterNextRender(
      () => {
        this.vp.scrollTop += this.vp.scrollHeight - before;
        this.loading = false;
      },
      { injector: this.injector }
    );
  }

  /** Marks the start of the conversation as reached. */
  endHistory(): void {
    this.done.set(true);
    this.loading = false;
  }

  /** Starts over, for example after opening a saved transcript. */
  reset(): void {
    this.anchorEl = null;
    this.anchored.set(false);
    this.done.set(false);
    afterNextRender(() => this.toBottom(false), { injector: this.injector });
  }

  jumpTo(target: HTMLElement): void {
    target.scrollIntoView({ block: 'center', behavior: 'smooth' });
    target.removeAttribute('data-highlight');
    void target.offsetWidth;
    target.setAttribute('data-highlight', '');
    setTimeout(() => target.removeAttribute('data-highlight'), 1700);
  }

  protected latest(): void {
    this.anchorEl = null;
    this.anchored.set(false);
    this.toBottom(true);
  }

  protected onScroll(): void {
    const near = this.vp.scrollHeight - this.vp.scrollTop - this.vp.clientHeight < NEAR;
    this.follow = near && !this.anchorEl;
    this.away.set(!near);
  }

  private sizeSpacer(): void {
    const turn = this.anchorEl;
    const s = this.spacer()?.nativeElement;
    if (!turn || !turn.isConnected || !s) return;
    const style = getComputedStyle(this.content().nativeElement);
    const gap = parseFloat(style.rowGap) || 0;
    const padTop = parseFloat(style.paddingTop) || 0;
    const below = s.offsetTop - turn.offsetTop - gap;
    s.style.height = `${Math.max(0, this.vp.clientHeight - below - padTop * 2 - gap)}px`;
  }
}
