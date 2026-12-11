# Command

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Search palette for commands and pages, in a dialog.

Variants and properties: Grouped results; keyword matching; Ctrl or Cmd with a letter opens it.

## Palette

HTML

```html
<button class="yk21w-button yk21w-button-secondary">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-search"></use></svg>
  Open the showcase palette
</button>
<span class="yk21w-kbd-combo"><kbd class="yk21w-kbd">Ctrl</kbd><kbd class="yk21w-kbd">K</kbd></span>
```

Angular (import from `yk21.web/angular`)

```html
<button class="yk21w-button yk21w-button-secondary" (click)="palette.open()"><svg yk21wIcon="search"></svg>Open the palette</button>
<!-- items: { value, label, group, icon, hint, keywords }[] -->
<dialog yk21wCommand #palette="yk21wCommand" label="Go to page" shortcut="k" [items]="pages" (command)="go($event)"></dialog>
```

Vue (import from `yk21.web/vue`)

```vue
<button class="yk21w-button yk21w-button-secondary" @click="palette?.open()"><Yk21wIcon name="search" />Open the palette</button>
<!-- items: { value, label, group, icon, hint, keywords }[] -->
<Yk21wCommand ref="palette" label="Go to page" shortcut="k" :items="pages" @command="go" />
```
