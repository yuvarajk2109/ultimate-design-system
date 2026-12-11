# Collapsible

Kind: CSS: classes on native HTML, no framework component.

One panel that expands and collapses, built on `<details>`.

Variants and properties: Open by default; disabled.

## File System

HTML

```html
<details class="yk21w-collapsible" open>
  <summary><svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-folder"></use></svg>src</summary>
  <div class="yk21w-collapsible-content">
    <details class="yk21w-collapsible" open>
      <summary>
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-folder"></use></svg>
        components
      </summary>
      <div class="yk21w-collapsible-content">
        <div class="yk21w-collapsible-row">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-file"></use></svg>
          button.css
        </div>
        <div class="yk21w-collapsible-row">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-file"></use></svg>
          input.css
        </div>
      </div>
    </details>
    <details class="yk21w-collapsible">
      <summary>
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-folder"></use></svg>
        tokens
      </summary>
      <div class="yk21w-collapsible-content">
        <div class="yk21w-collapsible-row">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-file"></use></svg>
          palette.css
        </div>
      </div>
    </details>
    <div class="yk21w-collapsible-row">
      <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-file"></use></svg>
      index.css
    </div>
  </div>
</details>
```
