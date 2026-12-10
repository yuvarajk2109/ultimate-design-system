import { Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { Yk21wCodeBlock } from 'yk21.web-angular';
import { Showcase } from './showcase';

/**
 * One demo block on a Component page: the live demo, then its Angular usage snippet from
 * showcase/angular/snippets.js, keyed by page id and block id.
 * `<section demoBlock="sizes"><h2>Sizes</h2><div class="sc-preview">...</div></section>`
 */
@Component({
  selector: 'section[demoBlock]',
  imports: [Yk21wCodeBlock],
  template: `<ng-content />
    @if (snippet(); as s) {<figure yk21wCodeBlock title="Angular" icon="code" [lang]="s.lang" [code]="s.code"></figure>}`,
  host: { class: 'sc-block', '[id]': "page() + '-' + demoBlock()" },
})
export class DemoBlock {
  readonly demoBlock = input.required<string>();
  protected readonly page = toSignal(inject(ActivatedRoute).paramMap.pipe(map((m) => m.get('page') || '')), { initialValue: '' });
  protected readonly snippet = computed(() => {
    const s = Showcase.snippets.angular[this.page()]?.[this.demoBlock()];
    if (!s) return null;
    return typeof s === 'string' ? { lang: 'angular', code: s } : s;
  });
}
