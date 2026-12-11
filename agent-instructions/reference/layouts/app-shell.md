# App Shell

Kind: CSS: classes on native HTML, no framework component.

Page frame placing header, sidebar, content and footer.

Variants and properties: With or without sidebar.

## Header, Sidebar and Content

HTML

```html
<div class="yk21w-app">
  <header class="yk21w-header">
    <span class="yk21w-tooltip yk21w-tooltip-bottom yk21w-header-menu">
      <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary" aria-label="Collapse sidebar" data-yk21w-sidebar-toggle="demo-side-1" aria-controls="demo-side-1">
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
  <aside class="yk21w-sidebar" id="demo-side-1" aria-label="Demo navigation">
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
