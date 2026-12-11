# Sidebar

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Composable side navigation, toggled by the menu button at the start of the header.

Variants and properties: Expanded; collapsed to a rail on wide screens; off-canvas panel on narrow screens; remembers its state.

## Usage

- Mark the current page's item with aria-current="page". Angular's routerLinkActive with ariaCurrentWhenActive="page" and Vue's RouterLink set it for you.
- Keep each item inside its end-placed tooltip, so the rail still names every item.
- Add remember to keep the expanded or collapsed state between visits.

## Collapse and Off Canvas

HTML

```html
<div class="yk21w-app">
  <header class="yk21w-header">
    <span class="yk21w-tooltip yk21w-tooltip-bottom yk21w-header-menu">
      <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary" aria-label="Collapse sidebar" data-yk21w-sidebar-toggle="demo-side-2" aria-controls="demo-side-2">
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-menu"></use></svg>
      </button>
      <span class="yk21w-tooltip-content" role="tooltip">Collapse sidebar</span>
    </span>
    <a class="yk21w-header-brand" href="#">Acme</a>
    <nav class="yk21w-header-nav">
      <a class="yk21w-header-link" href="#" aria-current="page">Overview</a>
      <a class="yk21w-header-link" href="#">Reports</a>
      <a class="yk21w-header-link" href="#">Billing</a>
    </nav>
    <div class="yk21w-header-actions">
      <span class="yk21w-tooltip yk21w-tooltip-bottom">
        <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary" aria-label="Notifications">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-bell"></use></svg>
        </button>
        <span class="yk21w-tooltip-content" role="tooltip">Notifications</span>
      </span>
    </div>
  </header>
  <aside class="yk21w-sidebar" id="demo-side-2" aria-label="Demo navigation">
    <nav class="yk21w-sidebar-content">
      <div class="yk21w-sidebar-group">
        <span class="yk21w-tooltip yk21w-tooltip-end">
          <a class="yk21w-sidebar-item" href="#" aria-current="page">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-home"></use></svg>
            <span class="yk21w-sidebar-label">Dashboard</span>
          </a>
          <span class="yk21w-tooltip-content" role="tooltip">Dashboard</span>
        </span>
        <span class="yk21w-tooltip yk21w-tooltip-end">
          <a class="yk21w-sidebar-item" href="#">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-folder"></use></svg>
            <span class="yk21w-sidebar-label">Projects</span>
          </a>
          <span class="yk21w-tooltip-content" role="tooltip">Projects</span>
        </span>
        <span class="yk21w-tooltip yk21w-tooltip-end">
          <a class="yk21w-sidebar-item" href="#">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-user"></use></svg>
            <span class="yk21w-sidebar-label">Team</span>
          </a>
          <span class="yk21w-tooltip-content" role="tooltip">Team</span>
        </span>
        <span class="yk21w-tooltip yk21w-tooltip-end">
          <a class="yk21w-sidebar-item" href="#">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-settings"></use></svg>
            <span class="yk21w-sidebar-label">Settings</span>
          </a>
          <span class="yk21w-tooltip-content" role="tooltip">Settings</span>
        </span>
      </div>
    </nav>
  </aside>
  <div class="yk21w-app-backdrop"></div>
  <main class="yk21w-app-main">
    <div class="yk21w-page">
      <div class="yk21w-grid">
        <div>Content</div>
        <div>Content</div>
        <div>Content</div>
      </div>
    </div>
  </main>
</div>
```

Angular (import from `yk21.web/angular`)

```html
<div class="yk21w-app">
  <header class="yk21w-header">
    <span yk21wIconButton class="yk21w-header-menu" icon="menu" place="bottom" [label]="side.toggleLabel()" [expanded]="side.expanded()" (click)="side.toggle()"></span>
    ...
  </header>
  <aside yk21wSidebar #side="yk21wSidebar" aria-label="Main" remember>
    <nav class="yk21w-sidebar-content">
      <div class="yk21w-sidebar-group">
        <!-- The tooltip names the item when the sidebar is a rail. RouterLinkActive sets aria-current on the current page -->
        <span class="yk21w-tooltip yk21w-tooltip-end">
          <a class="yk21w-sidebar-item" routerLink="/settings" routerLinkActive ariaCurrentWhenActive="page">
            <svg yk21wIcon="settings"></svg><span class="yk21w-sidebar-label">Settings</span>
          </a>
          <span class="yk21w-tooltip-content" role="tooltip">Settings</span>
        </span>
      </div>
    </nav>
  </aside>
  <div class="yk21w-app-backdrop"></div>
  <main class="yk21w-app-main">...</main>
</div>
```

Vue (import from `yk21.web/vue`)

```vue
<div class="yk21w-app">
  <header class="yk21w-header">
    <Yk21wIconButton class="yk21w-header-menu" icon="menu" place="bottom" :label="side?.toggleLabel ?? 'Collapse sidebar'" :expanded="side?.expanded" @click="side?.toggle()" />
    ...
  </header>
  <Yk21wSidebar ref="side" aria-label="Main" remember>
    <nav class="yk21w-sidebar-content">
      <div class="yk21w-sidebar-group">
        <!-- The tooltip names the item when the sidebar is a rail. RouterLink sets aria-current="page" on the current page -->
        <span class="yk21w-tooltip yk21w-tooltip-end">
          <RouterLink class="yk21w-sidebar-item" to="/settings">
            <Yk21wIcon name="settings" /><span class="yk21w-sidebar-label">Settings</span>
          </RouterLink>
          <span class="yk21w-tooltip-content" role="tooltip">Settings</span>
        </span>
      </div>
    </nav>
  </Yk21wSidebar>
  <div class="yk21w-app-backdrop"></div>
  <main class="yk21w-app-main">...</main>
</div>
```
