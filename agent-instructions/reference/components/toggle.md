# Toggle

Kind: CSS: classes on native HTML, no framework component.

Two-state button, a checkbox styled as a button.

Variants and properties: Sizes; with icon; disabled.

## Default

HTML

```html
<label class="yk21w-toggle">
  <input type="checkbox">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-star"></use></svg>
  Favourite
</label>
<label class="yk21w-toggle">
  <input type="checkbox" checked>
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-bell"></use></svg>
  Notify
</label>
<label class="yk21w-toggle"><input type="checkbox" disabled>Disabled</label>
```

## Sizes

HTML

```html
<label class="yk21w-toggle yk21w-toggle-sm"><input type="checkbox">Small</label>
<label class="yk21w-toggle"><input type="checkbox">Default</label>
<label class="yk21w-toggle yk21w-toggle-lg"><input type="checkbox">Large</label>
```

## Icon Only

HTML

```html
<span class="yk21w-tooltip">
  <label class="yk21w-toggle yk21w-toggle-icon">
    <input type="checkbox" aria-label="Bold">
    <span aria-hidden="true">B</span>
  </label>
  <span class="yk21w-tooltip-content" role="tooltip">Bold</span>
</span>
<span class="yk21w-tooltip">
  <label class="yk21w-toggle yk21w-toggle-icon">
    <input type="checkbox" aria-label="Pin" checked>
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-heart"></use></svg>
  </label>
  <span class="yk21w-tooltip-content" role="tooltip">Pin</span>
</span>
```
