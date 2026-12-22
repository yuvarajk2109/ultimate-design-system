import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Yk21wIcon, Yk21wIconButton, Yk21wSidebar, Yk21wToastService, store } from 'yk21.web/angular';
import { Showcase, sectionPages } from './showcase';

const THEME_KEY = 'yk21w-showcase-theme';

@Component({
  selector: 'demo-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Yk21wIcon, Yk21wIconButton, Yk21wSidebar],
  template: `<div class="yk21w-app">
    <header class="yk21w-header">
      <span yk21wIconButton class="yk21w-header-menu" icon="menu" place="bottom" [label]="side.toggleLabel()" [expanded]="side.expanded()" (click)="side.toggle()"></span>
      <a class="yk21w-header-brand" routerLink="/">yk21-web Angular</a>
      <div class="yk21w-header-actions">
        <span yk21wIconButton [icon]="dark() ? 'sun' : 'moon'" [label]="dark() ? 'Switch to light mode' : 'Switch to dark mode'" place="bottom" (click)="toggleTheme()"></span>
      </div>
    </header>
    <aside yk21wSidebar #side="yk21wSidebar" aria-label="Showcase" remember>
      <nav class="yk21w-sidebar-content">
        <div class="yk21w-sidebar-group">
          <span class="yk21w-tooltip yk21w-tooltip-end"><a class="yk21w-sidebar-item" routerLink="/" [routerLinkActiveOptions]="{ exact: true }" routerLinkActive #home="routerLinkActive" [attr.aria-current]="home.isActive ? 'page' : null"><svg yk21wIcon="home"></svg><span class="yk21w-sidebar-label">Home</span></a><span class="yk21w-tooltip-content" role="tooltip">Home</span></span>
        </div>
        @for (sec of sections; track sec.id) {
          <div class="yk21w-sidebar-group">
            <h2 class="yk21w-sidebar-group-title">{{ sec.title }}</h2>
            @for (p of sec.pages; track p.id) {
              <span class="yk21w-tooltip yk21w-tooltip-end"><a class="yk21w-sidebar-item" [routerLink]="['/', p.id]" routerLinkActive #rla="routerLinkActive" [attr.aria-current]="rla.isActive ? 'page' : null"><svg [yk21wIcon]="p.icon || 'layout'"></svg><span class="yk21w-sidebar-label">{{ p.title }}</span></a><span class="yk21w-tooltip-content" role="tooltip">{{ p.title }}</span></span>
            }
          </div>
        }
      </nav>
    </aside>
    <div class="yk21w-app-backdrop"></div>
    <main class="yk21w-app-main" id="sc-main"><router-outlet /></main>
  </div>`,
  styles: `:host { display: contents; }`,
})
export class App {
  private readonly toasts = inject(Yk21wToastService);
  protected readonly sections = Showcase.sections.map((s) => ({ ...s, pages: sectionPages(s.id) }));
  protected readonly dark = signal(this.isDark());

  constructor() {
    Showcase.keepDemoLinks((opts) => this.toasts.show(opts));
  }

  private isDark(): boolean {
    const t = document.documentElement.getAttribute('data-theme');
    return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  }

  protected toggleTheme(): void {
    const next = this.dark() ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    store.set(THEME_KEY, next);
    this.dark.set(next === 'dark');
  }
}
