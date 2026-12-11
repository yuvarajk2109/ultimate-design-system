# Menu Bar

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Persistent row of menus as in desktop applications.

Variants and properties: Same items as Context Menu; keyboard navigation across menus.

## Desktop Menus

HTML

```html
<div class="yk21w-menubar" role="menubar" aria-label="Editor">
  <div class="yk21w-menubar-anchor">
    <button class="yk21w-menubar-trigger" role="menuitem" popovertarget="mb-0" aria-haspopup="menu" aria-expanded="false">File</button>
    <div class="yk21w-menu" id="mb-0" popover role="menu" aria-label="File">
      <button class="yk21w-menu-item" role="menuitem">New file</button>
      <button class="yk21w-menu-item" role="menuitem">Open</button>
      <button class="yk21w-menu-item" role="menuitem">Save</button>
      <button class="yk21w-menu-item" role="menuitem">Export</button>
    </div>
  </div>
  <div class="yk21w-menubar-anchor">
    <button class="yk21w-menubar-trigger" role="menuitem" popovertarget="mb-1" aria-haspopup="menu" aria-expanded="false">Edit</button>
    <div class="yk21w-menu" id="mb-1" popover role="menu" aria-label="Edit">
      <button class="yk21w-menu-item" role="menuitem">Undo</button>
      <button class="yk21w-menu-item" role="menuitem">Redo</button>
      <button class="yk21w-menu-item" role="menuitem">Cut</button>
      <button class="yk21w-menu-item" role="menuitem">Copy</button>
      <button class="yk21w-menu-item" role="menuitem">Paste</button>
    </div>
  </div>
  <div class="yk21w-menubar-anchor">
    <button class="yk21w-menubar-trigger" role="menuitem" popovertarget="mb-2" aria-haspopup="menu" aria-expanded="false">View</button>
    <div class="yk21w-menu" id="mb-2" popover role="menu" aria-label="View">
      <button class="yk21w-menu-item" role="menuitem">Zoom in</button>
      <button class="yk21w-menu-item" role="menuitem">Zoom out</button>
      <button class="yk21w-menu-item" role="menuitem">Full screen</button>
    </div>
  </div>
</div>
```

Angular (import from `yk21.web/angular`)

```html
<div yk21wMenubar label="Editor">
  <div class="yk21w-menubar-anchor">
    <button [yk21wMenubarTrigger]="file">File</button>
    <div yk21wMenu #file="yk21wMenu" label="File">
      <button yk21wMenuItem>New file</button>
      <button yk21wMenuItem>Open</button>
    </div>
  </div>
</div>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wMenubar label="Editor">
  <div class="yk21w-menubar-anchor">
    <button v-yk21w-menubar-trigger="() => file">File</button>
    <Yk21wMenu ref="file" label="File">
      <Yk21wMenuItem>New file</Yk21wMenuItem>
      <Yk21wMenuItem>Open</Yk21wMenuItem>
    </Yk21wMenu>
  </div>
</Yk21wMenubar>
```
