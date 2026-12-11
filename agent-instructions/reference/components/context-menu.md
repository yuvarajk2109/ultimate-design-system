# Context Menu

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Menu of actions opened by right click, replacing the browser menu.

Variants and properties: Items, groups, separators, checkable items, submenus, shortcuts.

## Right Click

HTML

```html
<div class="yk21w-context-area" data-yk21w-context-menu="ctx">Right click anywhere in this area</div>
<div class="yk21w-menu" id="ctx" popover role="menu" aria-label="Actions">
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
```

Angular (import from `yk21.web/angular`)

```html
<div class="yk21w-context-area" [yk21wContextMenu]="actions">Right click anywhere in this area</div>
<div yk21wMenu #actions="yk21wMenu" label="Actions">
  <button yk21wMenuItem (select)="rename()"><svg yk21wIcon="edit"></svg>Rename<span class="yk21w-menu-shortcut">F2</span></button>
  <button yk21wMenuItem disabled><svg yk21wIcon="lock"></svg>Lock</button>
  <hr class="yk21w-menu-separator" />
  <button yk21wMenuItem type="checkbox" [(checked)]="grid">Show grid</button>
  <button yk21wMenuItem tone="error"><svg yk21wIcon="trash"></svg>Delete</button>
</div>
```

Vue (import from `yk21.web/vue`)

```vue
<div class="yk21w-context-area" v-yk21w-context-menu="() => actions">Right click anywhere in this area</div>
<Yk21wMenu ref="actions" label="Actions">
  <Yk21wMenuItem @select="rename"><Yk21wIcon name="edit" />Rename<span class="yk21w-menu-shortcut">F2</span></Yk21wMenuItem>
  <Yk21wMenuItem disabled><Yk21wIcon name="lock" />Lock</Yk21wMenuItem>
  <hr class="yk21w-menu-separator" />
  <Yk21wMenuItem type="checkbox" v-model:checked="grid">Show grid</Yk21wMenuItem>
  <Yk21wMenuItem tone="error"><Yk21wIcon name="trash" />Delete</Yk21wMenuItem>
</Yk21wMenu>
```
