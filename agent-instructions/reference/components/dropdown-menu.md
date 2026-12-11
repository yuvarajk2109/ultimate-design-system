# Dropdown Menu

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Menu of actions opened from a button.

Variants and properties: Same items as Context Menu.

## From a Button

HTML

```html
<div class="yk21w-popover-anchor">
  <button class="yk21w-button yk21w-button-secondary" popovertarget="dm-1" aria-haspopup="menu" aria-expanded="false">
    Options
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-chevron-down"></use></svg>
  </button>
  <div class="yk21w-menu" id="dm-1" popover role="menu" aria-label="Options">
    <button class="yk21w-menu-item" role="menuitem">
      <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-edit"></use></svg>
      Rename
      <span class="yk21w-menu-shortcut">F2</span>
    </button>
    <button class="yk21w-menu-item" role="menuitem">
      <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-copy"></use></svg>
      Duplicate
      <span class="yk21w-menu-shortcut">Ctrl D</span>
    </button>
    <button class="yk21w-menu-item" role="menuitem" disabled>
      <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-lock"></use></svg>
      Lock
    </button>
    <hr class="yk21w-menu-separator">
    <p class="yk21w-menu-label">View</p>
    <button class="yk21w-menu-item" role="menuitemcheckbox" aria-checked="true">Show grid</button>
    <button class="yk21w-menu-item" role="menuitemcheckbox" aria-checked="false">Show rulers</button>
    <hr class="yk21w-menu-separator">
    <button class="yk21w-menu-item yk21w-menu-item-error" role="menuitem">
      <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-trash"></use></svg>
      Delete
    </button>
  </div>
</div>
<div class="yk21w-popover-anchor">
  <span class="yk21w-tooltip">
    <button class="yk21w-button yk21w-button-tertiary yk21w-button-icon" popovertarget="dm-2" aria-haspopup="menu" aria-expanded="false" aria-label="More actions">
      <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-more-horizontal"></use></svg>
    </button>
    <span class="yk21w-tooltip-content" role="tooltip">More actions</span>
  </span>
  <div class="yk21w-menu" id="dm-2" popover role="menu" aria-label="More actions">
    <button class="yk21w-menu-item" role="menuitem">
      <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-external-link"></use></svg>
      Open in new tab
    </button>
    <div class="yk21w-submenu-anchor">
      <button class="yk21w-menu-item" role="menuitem" aria-haspopup="menu" aria-expanded="false">
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-send"></use></svg>
        Share
      </button>
      <div class="yk21w-menu" popover role="menu" aria-label="Share">
        <button class="yk21w-menu-item" role="menuitem">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-mail"></use></svg>
          Email
        </button>
        <button class="yk21w-menu-item" role="menuitem">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-link"></use></svg>
          Copy link
        </button>
      </div>
    </div>
    <hr class="yk21w-menu-separator">
    <div role="group" aria-label="Sort">
      <p class="yk21w-menu-label">Sort by</p>
      <button class="yk21w-menu-item" role="menuitemradio" aria-checked="true">Name</button>
      <button class="yk21w-menu-item" role="menuitemradio" aria-checked="false">Date</button>
    </div>
  </div>
</div>
```

Angular (import from `yk21.web/angular`)

```html
<div class="yk21w-popover-anchor">
  <button class="yk21w-button yk21w-button-secondary" [yk21wMenuTrigger]="options">Options<svg yk21wIcon="chevron-down"></svg></button>
  <div yk21wMenu #options="yk21wMenu" label="Options">
    <button yk21wMenuItem><svg yk21wIcon="external-link"></svg>Open in new tab</button>
    <div class="yk21w-submenu-anchor">
      <button yk21wMenuItem><svg yk21wIcon="send"></svg>Share</button>
      <div yk21wMenu label="Share"><button yk21wMenuItem>Email</button><button yk21wMenuItem>Copy link</button></div>
    </div>
    <hr class="yk21w-menu-separator" />
    <div yk21wMenuGroup label="Sort" [(value)]="sort">
      <p class="yk21w-menu-label">Sort by</p>
      <button yk21wMenuItem type="radio" value="name">Name</button>
      <button yk21wMenuItem type="radio" value="date">Date</button>
    </div>
  </div>
</div>
```

Vue (import from `yk21.web/vue`)

```vue
<div class="yk21w-popover-anchor">
  <button class="yk21w-button yk21w-button-secondary" v-yk21w-menu-trigger="() => options">Options<Yk21wIcon name="chevron-down" /></button>
  <Yk21wMenu ref="options" label="Options">
    <Yk21wMenuItem><Yk21wIcon name="external-link" />Open in new tab</Yk21wMenuItem>
    <div class="yk21w-submenu-anchor">
      <Yk21wMenuItem><Yk21wIcon name="send" />Share</Yk21wMenuItem>
      <Yk21wMenu label="Share"><Yk21wMenuItem>Email</Yk21wMenuItem><Yk21wMenuItem>Copy link</Yk21wMenuItem></Yk21wMenu>
    </div>
    <hr class="yk21w-menu-separator" />
    <Yk21wMenuGroup label="Sort" v-model="sort">
      <p class="yk21w-menu-label">Sort by</p>
      <Yk21wMenuItem type="radio" value="name">Name</Yk21wMenuItem>
      <Yk21wMenuItem type="radio" value="date">Date</Yk21wMenuItem>
    </Yk21wMenuGroup>
  </Yk21wMenu>
</div>
```
