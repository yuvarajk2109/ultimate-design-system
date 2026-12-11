# Combobox

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Text input that filters a list of options.

Variants and properties: Single or multiple selection; free text; empty state.

## Single

HTML

```html
<div class="yk21w-combobox" data-yk21w-combobox>
  <label class="yk21w-label" for="cb-1">Framework</label>
  <div class="yk21w-input-group">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-search"></use></svg>
    <input class="yk21w-input" id="cb-1" role="combobox" aria-controls="cb-1-list" aria-autocomplete="list" autocomplete="off" placeholder="Search frameworks">
  </div>
  <ul class="yk21w-listbox yk21w-combobox-panel" id="cb-1-list" role="listbox" popover="manual" aria-label="Framework">
    <li class="yk21w-option" role="option" data-value="angular">Angular</li>
    <li class="yk21w-option" role="option" data-value="astro">Astro</li>
    <li class="yk21w-option" role="option" data-value="ember">Ember</li>
    <li class="yk21w-option" role="option" data-value="next">Next</li>
    <li class="yk21w-option" role="option" data-value="nuxt">Nuxt</li>
    <li class="yk21w-option" role="option" data-value="preact">Preact</li>
    <li class="yk21w-option" role="option" data-value="qwik">Qwik</li>
    <li class="yk21w-option" role="option" data-value="react">React</li>
    <li class="yk21w-option" role="option" data-value="remix">Remix</li>
    <li class="yk21w-option" role="option" data-value="solid">Solid</li>
    <li class="yk21w-option" role="option" data-value="svelte">Svelte</li>
    <li class="yk21w-option" role="option" data-value="vue">Vue</li>
  </ul>
</div>
```

Angular (import from `yk21.web/angular`)

```html
<div yk21wCombobox label="Framework" placeholder="Search frameworks" [options]="frameworks" [(value)]="framework"></div>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wCombobox label="Framework" placeholder="Search frameworks" :options="frameworks" v-model="framework" />
```

## Multiple With Free Text

HTML

```html
<div class="yk21w-combobox" data-yk21w-combobox data-multiple data-free>
  <label class="yk21w-label" for="cb-2">Tech stack</label>
  <div class="yk21w-input-group">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-search"></use></svg>
    <input class="yk21w-input" id="cb-2" role="combobox" aria-controls="cb-2-list" aria-autocomplete="list" autocomplete="off" placeholder="Type and press Enter">
  </div>
  <ul class="yk21w-listbox yk21w-combobox-panel" id="cb-2-list" role="listbox" popover="manual" aria-label="Tech stack">
    <li class="yk21w-option" role="option" data-value="angular">Angular</li>
    <li class="yk21w-option" role="option" data-value="astro">Astro</li>
    <li class="yk21w-option" role="option" data-value="ember">Ember</li>
    <li class="yk21w-option" role="option" data-value="next">Next</li>
    <li class="yk21w-option" role="option" data-value="nuxt">Nuxt</li>
    <li class="yk21w-option" role="option" data-value="preact">Preact</li>
    <li class="yk21w-option" role="option" data-value="qwik">Qwik</li>
    <li class="yk21w-option" role="option" data-value="react">React</li>
    <li class="yk21w-option" role="option" data-value="remix">Remix</li>
    <li class="yk21w-option" role="option" data-value="solid">Solid</li>
    <li class="yk21w-option" role="option" data-value="svelte">Svelte</li>
    <li class="yk21w-option" role="option" data-value="vue">Vue</li>
  </ul>
</div>
```

Angular (import from `yk21.web/angular`)

```html
<div yk21wCombobox label="Tech stack" placeholder="Type and press Enter" multiple free [options]="frameworks" [(value)]="stack"></div>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wCombobox label="Tech stack" placeholder="Type and press Enter" multiple free :options="frameworks" v-model="stack" />
```
