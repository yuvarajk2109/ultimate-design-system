# Tabs

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Panels switched by a row of tabs.

Variants and properties: Line, or contained where tabs fill the frame edge to edge; scrolls on narrow screens; disabled tab.

## Line

HTML

```html
<div class="yk21w-tabs">
  <div class="yk21w-tab-list" role="tablist" aria-label="Project">
    <button class="yk21w-tab" role="tab" id="tab-1-t0" aria-controls="tab-1-p0" aria-selected="true">Overview</button>
    <button class="yk21w-tab" role="tab" id="tab-1-t1" aria-controls="tab-1-p1" aria-selected="false">Files</button>
    <button class="yk21w-tab" role="tab" id="tab-1-t2" aria-controls="tab-1-p2" aria-selected="false">Settings</button>
    <button class="yk21w-tab" role="tab" id="tab-1-t3" aria-controls="tab-1-p3" aria-selected="false" disabled>Archive</button>
  </div>
  <div class="yk21w-tab-panel" role="tabpanel" id="tab-1-p0" aria-labelledby="tab-1-t0" tabindex="0">
    <p>Project summary, owners and recent activity.</p>
  </div>
  <div class="yk21w-tab-panel" role="tabpanel" id="tab-1-p1" aria-labelledby="tab-1-t1" tabindex="0" hidden>
    <p>Every file in the project.</p>
  </div>
  <div class="yk21w-tab-panel" role="tabpanel" id="tab-1-p2" aria-labelledby="tab-1-t2" tabindex="0" hidden>
    <p>Permissions and integrations.</p>
  </div>
  <div class="yk21w-tab-panel" role="tabpanel" id="tab-1-p3" aria-labelledby="tab-1-t3" tabindex="0" hidden>
    <p></p>
  </div>
</div>
```

Angular (import from `yk21.web/angular`)

```html
<div yk21wTabs label="Project" [(selected)]="tab">
  <ng-template yk21wTab="overview" label="Overview">Project summary.</ng-template>
  <ng-template yk21wTab="files" label="Files">Every file.</ng-template>
  <ng-template yk21wTab="archive" label="Archive" disabled></ng-template>
</div>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wTabs v-model="tab" label="Project" :tabs="[
  { id: 'overview', label: 'Overview' },
  { id: 'files', label: 'Files' },
  { id: 'archive', label: 'Archive', disabled: true },
]">
  <template #overview>Project summary.</template>
  <template #files>Every file.</template>
</Yk21wTabs>
```

## Contained

HTML

```html
<div class="yk21w-tabs yk21w-tabs-contained">
  <div class="yk21w-tab-list" role="tablist" aria-label="Project">
    <button class="yk21w-tab" role="tab" id="tab-2-t0" aria-controls="tab-2-p0" aria-selected="true">Overview</button>
    <button class="yk21w-tab" role="tab" id="tab-2-t1" aria-controls="tab-2-p1" aria-selected="false">Files</button>
    <button class="yk21w-tab" role="tab" id="tab-2-t2" aria-controls="tab-2-p2" aria-selected="false">Settings</button>
    <button class="yk21w-tab" role="tab" id="tab-2-t3" aria-controls="tab-2-p3" aria-selected="false" disabled>Archive</button>
  </div>
  <div class="yk21w-tab-panel" role="tabpanel" id="tab-2-p0" aria-labelledby="tab-2-t0" tabindex="0">
    <p>Project summary, owners and recent activity.</p>
  </div>
  <div class="yk21w-tab-panel" role="tabpanel" id="tab-2-p1" aria-labelledby="tab-2-t1" tabindex="0" hidden>
    <p>Every file in the project.</p>
  </div>
  <div class="yk21w-tab-panel" role="tabpanel" id="tab-2-p2" aria-labelledby="tab-2-t2" tabindex="0" hidden>
    <p>Permissions and integrations.</p>
  </div>
  <div class="yk21w-tab-panel" role="tabpanel" id="tab-2-p3" aria-labelledby="tab-2-t3" tabindex="0" hidden>
    <p></p>
  </div>
</div>
```

Angular (import from `yk21.web/angular`)

```html
<div yk21wTabs variant="contained" label="Project">...</div>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wTabs variant="contained" label="Project" :tabs="tabs">...</Yk21wTabs>
```
