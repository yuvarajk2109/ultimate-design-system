# Code Block

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Code, terminal output and diffs with our own highlighter.

Variants and properties: Optional header, line numbers and copy button; diff lines; terminal style.

## Header, Line Numbers and Copy

HTML

```html
<figure class="yk21w-code" data-yk21w-code data-lang="ts" data-line-numbers>
  <div class="yk21w-code-header">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-file"></use></svg>
    <span class="yk21w-code-title">save-button.ts</span>
    <span class="yk21w-tooltip">
      <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary yk21w-button-sm" aria-label="Copy code" data-yk21w-code-copy>
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-copy"></use></svg>
      </button>
      <span class="yk21w-tooltip-content" role="tooltip">Copy code</span>
    </span>
  </div>
  <pre><code>import { Component, input } from '@angular/core';

// A button that shows a spinner while busy
@Component({ selector: 'yk21w-save', template: '&lt;button class="yk21w-button"&gt;Save&lt;/button&gt;' })
export class SaveButton {
  busy = input(false);
  count = 42;
}</code></pre>
</figure>
```

Angular (import from `yk21.web/angular`)

```html
<figure yk21wCodeBlock lang="ts" title="save-button.ts" lineNumbers [code]="source"></figure>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wCodeBlock lang="ts" title="use-save.ts" line-numbers :code="source" />
```

## HTML and CSS

HTML

```html
<div class="yk21w-grid yk21w-grid-lg">
  <figure class="yk21w-code" data-yk21w-code data-lang="html">
    <pre><code>&lt;!-- Primary button --&gt;
&lt;button class="yk21w-button" type="submit"&gt;
  Save changes
&lt;/button&gt;</code></pre>
  </figure>
  <figure class="yk21w-code" data-yk21w-code data-lang="css">
    <pre><code>:root {
  /* Re-theme everything */
  --yk21w-primary-seed: oklch(53% 0.21 263);
}
.card { padding: 16px; }</code></pre>
  </figure>
</div>
```

Angular (import from `yk21.web/angular`)

```html
<figure yk21wCodeBlock lang="html" [code]="markup"></figure>
<figure yk21wCodeBlock lang="css" [code]="styles"></figure>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wCodeBlock lang="html" :code="markup" />
<Yk21wCodeBlock lang="css" :code="styles" />
```

## Terminal

HTML

```html
<figure class="yk21w-code" data-yk21w-code data-terminal>
  <div class="yk21w-code-header">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-terminal"></use></svg>
    <span class="yk21w-code-title">Terminal</span>
    <span class="yk21w-tooltip">
      <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary yk21w-button-sm" aria-label="Copy commands" data-yk21w-code-copy>
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-copy"></use></svg>
      </button>
      <span class="yk21w-tooltip-content" role="tooltip">Copy commands</span>
    </span>
  </div>
  <pre><code>$ npm run build
built in 42ms
$ npm run dev --silent
watching for changes</code></pre>
</figure>
```

Angular (import from `yk21.web/angular`)

```html
<!-- Lines starting with "$ " are commands; only they are copied -->
<figure yk21wCodeBlock mode="terminal" title="Terminal" icon="terminal" copyLabel="Copy commands" [code]="session"></figure>
```

Vue (import from `yk21.web/vue`)

```vue
<!-- Lines starting with "$ " are commands; only they are copied -->
<Yk21wCodeBlock mode="terminal" title="Terminal" icon="terminal" copy-label="Copy commands" :code="session" />
```

## Diff

HTML

```html
<figure class="yk21w-code" data-yk21w-code data-lang="css" data-diff>
  <pre><code> .yk21w-spinner {
-  border: 2px solid var(--yk21w-border);
+  display: inline-grid;
+  width: var(--_size);
 }</code></pre>
</figure>
```

Angular (import from `yk21.web/angular`)

```html
<!-- Lines start with +, - or a space -->
<figure yk21wCodeBlock lang="css" mode="diff" [code]="change"></figure>
```

Vue (import from `yk21.web/vue`)

```vue
<!-- Lines start with +, - or a space -->
<Yk21wCodeBlock lang="css" mode="diff" :code="change" />
```
