# Tree

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Nested, expandable list such as a file system.

Variants and properties: Selection; keyboard navigation; icons per node.

## File Explorer

HTML

```html
<ul class="yk21w-tree" role="tree" aria-label="Project files">
  <li role="treeitem" aria-expanded="true">
    <div class="yk21w-tree-row">
      <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-folder"></use></svg>
      <span class="yk21w-tree-label">packages</span>
    </div>
    <ul role="group">
      <li role="treeitem" aria-expanded="true">
        <div class="yk21w-tree-row">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-folder"></use></svg>
          <span class="yk21w-tree-label">css</span>
        </div>
        <ul role="group">
          <li role="treeitem" aria-selected="true">
            <div class="yk21w-tree-row">
              <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-file"></use></svg>
              <span class="yk21w-tree-label">index.css</span>
            </div>
          </li>
          <li role="treeitem">
            <div class="yk21w-tree-row">
              <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-folder"></use></svg>
              <span class="yk21w-tree-label">tokens</span>
            </div>
            <ul role="group">
              <li role="treeitem">
                <div class="yk21w-tree-row">
                  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-file"></use></svg>
                  <span class="yk21w-tree-label">palette.css</span>
                </div>
              </li>
              <li role="treeitem">
                <div class="yk21w-tree-row">
                  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-file"></use></svg>
                  <span class="yk21w-tree-label">semantic.css</span>
                </div>
              </li>
            </ul>
          </li>
        </ul>
      </li>
      <li role="treeitem">
        <div class="yk21w-tree-row">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-folder"></use></svg>
          <span class="yk21w-tree-label">icons</span>
        </div>
        <ul role="group">
          <li role="treeitem">
            <div class="yk21w-tree-row">
              <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-file"></use></svg>
              <span class="yk21w-tree-label">sprite.svg</span>
            </div>
          </li>
        </ul>
      </li>
    </ul>
  </li>
  <li role="treeitem">
    <div class="yk21w-tree-row">
      <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-file"></use></svg>
      <span class="yk21w-tree-label">README.md</span>
    </div>
  </li>
</ul>
```

Angular (import from `yk21.web/angular`)

```html
<!-- nodes: { id, label, icon?, expanded?, children? }[] -->
<ul yk21wTree label="Project files" [nodes]="files" [(selected)]="selected"></ul>
```

Vue (import from `yk21.web/vue`)

```vue
<!-- nodes: { id, label, icon?, expanded?, children? }[] -->
<Yk21wTree label="Project files" :nodes="files" v-model="selected" />
```
