import { booleanAttribute, Component, computed, input, signal } from '@angular/core';
import { Yk21wIcon } from '../icon/icon';
import { Yk21wIconButton } from '../icon-button/icon-button';
import { renderCode } from '../core/core';

/**
 * Code, terminal output or a diff, highlighted by our own highlighter, with an optional header and copy button.
 * `<figure yk21wCodeBlock lang="ts" title="save-button.ts" lineNumbers [code]="source"></figure>`
 * Needs folders: icon-button, icon, core.
 */
@Component({
  selector: 'figure[yk21wCodeBlock]',
  imports: [Yk21wIcon, Yk21wIconButton],
  template: `@if (title()) {
      <div class="yk21w-code-header">
        <svg [yk21wIcon]="icon()"></svg><span class="yk21w-code-title">{{ title() }}</span>
        <span yk21wIconButton [icon]="copied() ? 'check' : 'copy'" [label]="copied() ? 'Copied' : copyLabel()" size="sm" (click)="copy()"></span>
      </div>
    }
    <pre><code [innerHTML]="rendered().html"></code></pre>`,
  host: {
    class: 'yk21w-code',
    '[attr.data-lang]': 'lang()',
    '[attr.data-line-numbers]': "lineNumbers() ? '' : null",
    '[attr.data-diff]': "mode() === 'diff' ? '' : null",
    '[attr.data-terminal]': "mode() === 'terminal' ? '' : null",
  },
})
export class Yk21wCodeBlock {
  readonly code = input.required<string>();
  /** js, ts, html, vue, angular, css, json or bash. */
  readonly lang = input('');
  /** Terminal lines starting with "$ " are commands; diff lines start with +, - or a space. */
  readonly mode = input<'code' | 'diff' | 'terminal'>('code');
  /** Shows the header with this title and a copy button. */
  readonly title = input('');
  readonly icon = input('file');
  readonly copyLabel = input('Copy code');
  readonly lineNumbers = input(false, { transform: booleanAttribute });

  protected readonly copied = signal(false);
  protected readonly rendered = computed(() => renderCode(this.code(), this.mode() === 'terminal' ? 'bash' : this.lang(), this.mode()));

  async copy(): Promise<void> {
    try {
      await navigator.clipboard?.writeText(this.rendered().copy);
    } catch {
      /* clipboard blocked; still confirm so the reader is not left waiting */
    }
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1500);
  }
}
