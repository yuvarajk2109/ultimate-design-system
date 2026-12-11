# Checkbox

Kind: CSS: classes on native HTML, no framework component.

Toggles between checked and not checked.

Variants and properties: Checked, unchecked, indeterminate; disabled; events for validation.

## States

HTML

```html
<label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox">Unchecked</label>
<label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox" checked>Checked</label>
<label class="yk21w-choice">
  <input type="checkbox" class="yk21w-checkbox" data-indeterminate>
  Indeterminate
</label>
<label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox" disabled>Disabled</label>
<label class="yk21w-choice">
  <input type="checkbox" class="yk21w-checkbox" checked disabled>
  Checked and disabled
</label>
```

## With Hint

HTML

```html
<label class="yk21w-choice">
  <input type="checkbox" class="yk21w-checkbox" checked>
  <span class="yk21w-choice-text">
    Email me about replies
    <span class="yk21w-choice-hint">At most one email a day.</span>
  </span>
</label>
```

## Events

HTML

```html
<label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox yk21w-info">Info</label>
<label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox yk21w-success">Success</label>
<label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox yk21w-warning">Warning</label>
<label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox yk21w-error">Error</label>
```

## Plain JavaScript

The showcase drives this demo with the code below; plain HTML projects use the same `window.yk21w` calls and events. `root` is the page, and an element found by a `#sc-…` id is the element your own page provides. `S.icon(name)` and `i(name)` stand for `<svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-name"></use></svg>`. Angular and Vue projects use the components above instead.

```js
function mount(root) {
  root.querySelectorAll('[data-indeterminate]').forEach(function (c) { c.indeterminate = true; });
}
```
