# Header

Kind: CSS: classes on native HTML, no framework component.

Page header using the fixed header colours.

Variants and properties: Brand, navigation and actions; navigation collapses into a menu on narrow screens.

## Brand, Navigation and Actions

HTML

```html
<header class="yk21w-header">
  <span class="yk21w-tooltip yk21w-tooltip-bottom yk21w-header-menu">
    <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary" aria-label="Open navigation">
      <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-menu"></use></svg>
    </button>
    <span class="yk21w-tooltip-content" role="tooltip">Open navigation</span>
  </span>
  <a class="yk21w-header-brand" href="#">Acme</a>
  <nav class="yk21w-header-nav">
    <a class="yk21w-header-link" href="#" aria-current="page">Overview</a>
    <a class="yk21w-header-link" href="#">Reports</a>
    <a class="yk21w-header-link" href="#">Billing</a>
  </nav>
  <div class="yk21w-header-actions">
    <div class="yk21w-search">
      <div class="yk21w-search-field">
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-search"></use></svg>
        <input class="yk21w-input" type="search" placeholder="Search" aria-label="Search">
      </div>
    </div>
    <span class="yk21w-tooltip yk21w-tooltip-bottom">
      <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary" aria-label="Notifications">
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-bell"></use></svg>
      </button>
      <span class="yk21w-tooltip-content" role="tooltip">Notifications</span>
    </span>
  </div>
</header>
```
