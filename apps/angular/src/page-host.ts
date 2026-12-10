import { Component, ElementRef, Injector, afterNextRender, computed, effect, inject, untracked } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Yk21wCodeBlock } from 'yk21.web-angular';
import { Showcase, findPage } from './showcase';
import { DEMOS } from './demos/registry';

/**
 * One page. Component pages render their Angular demo; every other page renders the shared showcase
 * markup unchanged and runs its mount function. CSS pages show that markup as HTML under each demo.
 */
@Component({
  selector: 'demo-page',
  imports: [NgComponentOutlet, Yk21wCodeBlock],
  template: `@if (page(); as p) {
      <div class="yk21w-page yk21w-page-wide sc-page">
        <h1>{{ p.title }}</h1>
        @if (demo(); as d) {
          <ng-container *ngComponentOutlet="d" />
        } @else {
          @for (b of blocks(); track b.id) {
            <section class="sc-block" [id]="p.id + '-' + b.id">
              @if (b.title) {<h2>{{ b.title }}</h2>}
              <div class="sc-preview" [class.sc-preview-plain]="b.plain" [class.sc-preview-stack]="b.stack" [class.sc-preview-center]="b.center" [innerHTML]="b.html"></div>
              @if (b.code) {<figure yk21wCodeBlock lang="html" title="HTML" icon="code" [code]="b.code"></figure>}
            </section>
          }
        }
      </div>
    } @else {
      <div class="yk21w-page sc-page"><h1>Page Not Found</h1></div>
    }`,
  styles: `:host { display: contents; }`,
})
export class PageHost {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  private readonly id = toSignal(inject(ActivatedRoute).paramMap.pipe(map((m) => m.get('page') || '')), { initialValue: '' });

  protected readonly page = computed(() => findPage(this.id()));
  protected readonly demo = computed(() => DEMOS[this.id()] ?? null);
  // The showcase markup is our own, written in this repository, so it is trusted as is.
  protected readonly blocks = computed(() =>
    (this.page()?.blocks || []).map((b) => ({
      ...b,
      html: this.sanitizer.bypassSecurityTrustHtml(b.html) as SafeHtml,
      code: this.page()?.kind === 'CSS' ? Showcase.markup(b.html) : '',
    }))
  );

  constructor() {
    effect(() => {
      const p = this.page();
      const demo = this.demo();
      untracked(() => {
        document.title = `${p ? p.title + ' ' : ''}yk21-web Angular`;
        document.getElementById('sc-main')?.scrollTo({ top: 0 });
        if (p?.mount && !demo) afterNextRender(() => p.mount!(this.el.parentElement as HTMLElement), { injector: this.injector });
      });
    });
  }
}
