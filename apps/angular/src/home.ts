import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Yk21wIcon } from 'yk21.web/angular';
import { Showcase, sectionPages } from './showcase';
import { DEMOS } from './demos/registry';

@Component({
  selector: 'demo-home',
  imports: [RouterLink, Yk21wIcon],
  template: `<div class="yk21w-page yk21w-page-wide sc-page">
    <h1>yk21-web Angular</h1>
    <div class="yk21w-input-group sc-home-search">
      <svg yk21wIcon="search"></svg>
      <input #search class="yk21w-input yk21w-input-lg" type="search" placeholder="Search tokens, components and layouts" aria-label="Search" autocomplete="off" [value]="query()" (input)="query.set(search.value)" />
    </div>
    @for (sec of filtered(); track sec.id) {
      <section class="sc-block">
        <h2>{{ sec.title }}</h2>
        <div class="yk21w-grid yk21w-grid-sm">
          @for (p of sec.pages; track p.id) {
            <a class="yk21w-card yk21w-card-interactive sc-home-card" [routerLink]="['/', p.id]">
              <span class="sc-home-card-icon"><svg [yk21wIcon]="p.icon || 'layout'"></svg></span>
              <span class="sc-home-card-title">{{ p.title }}</span>
              <span class="yk21w-text-xs yk21w-muted">{{ demos[p.id] ? 'Angular component' : p.kind || 'Tokens' }}</span>
            </a>
          }
        </div>
      </section>
    }
  </div>`,
  styles: `:host { display: contents; }`,
})
export class HomePage {
  protected readonly demos = DEMOS;
  protected readonly query = signal('');
  protected readonly filtered = computed(() => {
    const words = this.query().toLowerCase().split(/\s+/).filter(Boolean);
    return Showcase.sections
      .map((s) => ({
        ...s,
        pages: sectionPages(s.id).filter((p) => {
          const hay = `${p.title} ${p.keywords || ''} ${p.kind || ''}`.toLowerCase();
          return words.every((w) => hay.includes(w));
        }),
      }))
      .filter((s) => s.pages.length);
  });
}
