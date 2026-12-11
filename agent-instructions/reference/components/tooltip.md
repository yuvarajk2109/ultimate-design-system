# Tooltip

Kind: CSS: classes on native HTML, no framework component.

Text shown on hover or keyboard focus, positioned with CSS anchor positioning.

Variants and properties: Placement; CSS only, scoped with anchor-scope so no ids are needed.

## Usage

- Tooltips hold short labels, never anything the user must act on.
- They open on hover after a short delay and immediately on keyboard focus.

## Placement

HTML

```html
<span class="yk21w-tooltip">
  <button class="yk21w-button yk21w-button-secondary">Top</button>
  <span class="yk21w-tooltip-content" role="tooltip">Shown above by default</span>
</span>
<span class="yk21w-tooltip yk21w-tooltip-bottom">
  <button class="yk21w-button yk21w-button-secondary">Bottom</button>
  <span class="yk21w-tooltip-content" role="tooltip">Shown below</span>
</span>
<span class="yk21w-tooltip yk21w-tooltip-start">
  <button class="yk21w-button yk21w-button-secondary">Start</button>
  <span class="yk21w-tooltip-content" role="tooltip">Shown before</span>
</span>
<span class="yk21w-tooltip yk21w-tooltip-end">
  <button class="yk21w-button yk21w-button-secondary">End</button>
  <span class="yk21w-tooltip-content" role="tooltip">Shown after</span>
</span>
```

## On Icon Buttons

HTML

```html
<span class="yk21w-tooltip">
  <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary" aria-label="Copy link">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-copy"></use></svg>
  </button>
  <span class="yk21w-tooltip-content" role="tooltip">Copy link</span>
</span>
<span class="yk21w-tooltip">
  <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary" aria-label="Download">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-download"></use></svg>
  </button>
  <span class="yk21w-tooltip-content" role="tooltip">Download</span>
</span>
<span class="yk21w-tooltip">
  <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary" aria-label="Delete">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-trash"></use></svg>
  </button>
  <span class="yk21w-tooltip-content" role="tooltip">Delete</span>
</span>
```
