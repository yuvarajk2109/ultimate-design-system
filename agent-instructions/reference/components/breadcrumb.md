# Breadcrumb

Kind: CSS: classes on native HTML, no framework component.

Trail of links to the current page.

Variants and properties: Collapses middle items on narrow screens.

## Folds When Narrow

HTML

```html
<nav class="yk21w-breadcrumb" aria-label="Breadcrumb">
  <ol>
    <li><a href="#">Home</a></li>
    <li class="yk21w-breadcrumb-fold">
      <span class="yk21w-tooltip">
        <button class="yk21w-button yk21w-button-tertiary yk21w-button-icon yk21w-button-sm" aria-label="Show full path">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-more-horizontal"></use></svg>
        </button>
        <span class="yk21w-tooltip-content" role="tooltip">Show full path</span>
      </span>
    </li>
    <li><a href="#">Projects</a></li>
    <li><a href="#">Website</a></li>
    <li><a href="#">Design</a></li>
    <li><span aria-current="page">Colour tokens</span></li>
  </ol>
</nav>
```
