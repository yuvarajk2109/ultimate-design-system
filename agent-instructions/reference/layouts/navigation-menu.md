# Navigation Menu

Kind: CSS: classes on native HTML, no framework component.

Header navigation with dropdown panels built on popovers.

Variants and properties: Links; panels of titled links; below 640px the links move into a side sheet opened from the header menu button.

## Header With Panels

HTML

```html
<header class="yk21w-header">
  <span class="yk21w-tooltip yk21w-tooltip-bottom yk21w-header-menu">
    <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary" aria-label="Open navigation" data-yk21w-dialog-open="nav-sheet">
      <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-menu"></use></svg>
    </button>
    <span class="yk21w-tooltip-content" role="tooltip">Open navigation</span>
  </span>
  <a class="yk21w-header-brand" href="#">Acme</a>
  <nav class="yk21w-header-nav" aria-label="Main">
    <ul class="yk21w-nav-menu">
      <li>
        <button class="yk21w-header-link yk21w-nav-trigger" popovertarget="nav-1">Products</button>
        <div class="yk21w-popover yk21w-nav-panel" id="nav-1" popover>
          <div class="yk21w-nav-panel-grid">
            <a class="yk21w-nav-panel-link" href="#">
              <strong>Analytics</strong>
              <span>Dashboards for every team</span>
            </a>
            <a class="yk21w-nav-panel-link" href="#">
              <strong>Automation</strong>
              <span>Workflows without code</span>
            </a>
            <a class="yk21w-nav-panel-link" href="#">
              <strong>Reports</strong>
              <span>Scheduled and shareable</span>
            </a>
            <a class="yk21w-nav-panel-link" href="#">
              <strong>Integrations</strong>
              <span>Connect the tools you use</span>
            </a>
          </div>
        </div>
      </li>
      <li>
        <button class="yk21w-header-link yk21w-nav-trigger" popovertarget="nav-2">Resources</button>
        <div class="yk21w-popover yk21w-nav-panel" id="nav-2" popover>
          <div class="yk21w-nav-panel-grid">
            <a class="yk21w-nav-panel-link" href="#"><strong>Guides</strong><span>Step by step help</span></a>
            <a class="yk21w-nav-panel-link" href="#">
              <strong>Changelog</strong>
              <span>What shipped recently</span>
            </a>
          </div>
        </div>
      </li>
      <li><a class="yk21w-header-link" href="#">Pricing</a></li>
    </ul>
  </nav>
  <div class="yk21w-header-actions">
    <button class="yk21w-button yk21w-button-secondary yk21w-button-sm">Sign in</button>
  </div>
</header>
<dialog class="yk21w-dialog yk21w-dialog-side" id="nav-sheet" aria-labelledby="nav-sheet-t">
  <div class="yk21w-dialog-header">
    <h2 id="nav-sheet-t">Menu</h2>
    <span class="yk21w-tooltip">
      <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary" aria-label="Close" data-yk21w-dialog-close>
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-x"></use></svg>
      </button>
      <span class="yk21w-tooltip-content" role="tooltip">Close</span>
    </span>
  </div>
  <div class="yk21w-dialog-content">
    <div class="yk21w-accordion">
      <details class="yk21w-accordion-item" name="nav-acc" open>
        <summary>Products</summary>
        <div class="yk21w-accordion-content">
          <ul class="yk21w-nav-list">
            <li><a class="yk21w-link" href="#">Analytics</a></li>
            <li><a class="yk21w-link" href="#">Automation</a></li>
            <li><a class="yk21w-link" href="#">Reports</a></li>
            <li><a class="yk21w-link" href="#">Integrations</a></li>
          </ul>
        </div>
      </details>
      <details class="yk21w-accordion-item" name="nav-acc">
        <summary>Resources</summary>
        <div class="yk21w-accordion-content">
          <ul class="yk21w-nav-list">
            <li><a class="yk21w-link" href="#">Guides</a></li>
            <li><a class="yk21w-link" href="#">Changelog</a></li>
          </ul>
        </div>
      </details>
    </div>
    <p><a class="yk21w-link" href="#">Pricing</a></p>
  </div>
</dialog>
```
