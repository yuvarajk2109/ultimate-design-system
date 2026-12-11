# Dialog

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Window over the page or another dialog, making everything beneath inert, built on `<dialog>`.

Variants and properties: Standard dialog with any content; alert dialog with events, required header and content, no dismissal without a button response; centre, side or bottom placement; sizes.

## Usage

- The closed event carries the value of the button that closed the dialog: the yk21wDialogClose value in Angular, the value passed to close() in Vue. It is empty when the dialog was dismissed.
- The event fires once the dialog has closed, so act on the value there rather than in the button's own click handler.
- An alert dialog closes only from its buttons. Point aria-labelledby at its heading and aria-describedby at its message.

## Standard

HTML

```html
<button class="yk21w-button" data-yk21w-dialog-open="dlg-1">Edit profile</button>
<dialog class="yk21w-dialog" id="dlg-1" aria-labelledby="dlg-1-t">
  <div class="yk21w-dialog-header">
    <h2 id="dlg-1-t">Edit Profile</h2>
    <span class="yk21w-tooltip">
      <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary" aria-label="Close" data-yk21w-dialog-close>
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-x"></use></svg>
      </button>
      <span class="yk21w-tooltip-content" role="tooltip">Close</span>
    </span>
  </div>
  <div class="yk21w-dialog-content">
    <form class="yk21w-form" method="dialog" id="dlg-1-f">
      <div class="yk21w-field">
        <label class="yk21w-label" for="d1">Name</label>
        <input class="yk21w-input" id="d1" value="Ada Lovelace">
      </div>
      <div class="yk21w-field">
        <label class="yk21w-label" for="d2">Bio</label>
        <textarea class="yk21w-textarea" id="d2"></textarea>
      </div>
    </form>
  </div>
  <div class="yk21w-dialog-footer">
    <button class="yk21w-button yk21w-button-secondary" data-yk21w-dialog-close>Cancel</button>
    <button class="yk21w-button" form="dlg-1-f" value="save">Save</button>
  </div>
</dialog>
```

Angular (import from `yk21.web/angular`)

```html
<button class="yk21w-button" (click)="edit.show()">Edit profile</button>
<dialog yk21wDialog #edit="yk21wDialog" aria-labelledby="edit-title" (closed)="onClose($event)">
  <div class="yk21w-dialog-header"><h2 id="edit-title">Edit Profile</h2><span yk21wIconButton icon="x" label="Close" yk21wDialogClose></span></div>
  <div class="yk21w-dialog-content">...</div>
  <div class="yk21w-dialog-footer">
    <button class="yk21w-button yk21w-button-secondary" yk21wDialogClose>Cancel</button>
    <button class="yk21w-button" yk21wDialogClose="save">Save</button>
  </div>
</dialog>
```

Vue (import from `yk21.web/vue`)

```vue
<button class="yk21w-button" @click="editing = true">Edit profile</button>
<Yk21wDialog v-model:open="editing" aria-labelledby="edit-title" @closed="onClose" v-slot="{ close }">
  <div class="yk21w-dialog-header"><h2 id="edit-title">Edit Profile</h2><Yk21wIconButton icon="x" label="Close" @click="close()" /></div>
  <div class="yk21w-dialog-content">...</div>
  <div class="yk21w-dialog-footer">
    <button class="yk21w-button yk21w-button-secondary" @click="close()">Cancel</button>
    <button class="yk21w-button" @click="close('save')">Save</button>
  </div>
</Yk21wDialog>
```

## Alert Dialog

HTML

```html
<button class="yk21w-button yk21w-button-secondary" data-yk21w-dialog-open="alert-info">Info</button>
<dialog class="yk21w-dialog yk21w-dialog-sm yk21w-dialog-info" id="alert-info" role="alertdialog" aria-labelledby="alert-info-t" aria-describedby="alert-info-d">
  <div class="yk21w-dialog-header">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-info"></use></svg>
    <h2 id="alert-info-t">Update Available</h2>
  </div>
  <div class="yk21w-dialog-content">
    <p id="alert-info-d" class="yk21w-muted">Version 2 is ready to install. It takes about a minute.</p>
  </div>
  <div class="yk21w-dialog-footer">
    <button class="yk21w-button yk21w-button-secondary" data-yk21w-dialog-close="cancel">Cancel</button>
    <button class="yk21w-button" data-yk21w-dialog-close="confirm">Install</button>
  </div>
</dialog>
<button class="yk21w-button yk21w-button-secondary" data-yk21w-dialog-open="alert-success">Success</button>
<dialog class="yk21w-dialog yk21w-dialog-sm yk21w-dialog-success" id="alert-success" role="alertdialog" aria-labelledby="alert-success-t" aria-describedby="alert-success-d">
  <div class="yk21w-dialog-header">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-success"></use></svg>
    <h2 id="alert-success-t">Payment Received</h2>
  </div>
  <div class="yk21w-dialog-content">
    <p id="alert-success-d" class="yk21w-muted">Your invoice has been paid in full.</p>
  </div>
  <div class="yk21w-dialog-footer">
    <button class="yk21w-button" data-yk21w-dialog-close="confirm">Done</button>
  </div>
</dialog>
<button class="yk21w-button yk21w-button-secondary" data-yk21w-dialog-open="alert-warning">Warning</button>
<dialog class="yk21w-dialog yk21w-dialog-sm yk21w-dialog-warning" id="alert-warning" role="alertdialog" aria-labelledby="alert-warning-t" aria-describedby="alert-warning-d">
  <div class="yk21w-dialog-header">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-warning"></use></svg>
    <h2 id="alert-warning-t">Unsaved Changes</h2>
  </div>
  <div class="yk21w-dialog-content">
    <p id="alert-warning-d" class="yk21w-muted">Leaving now discards your edits.</p>
  </div>
  <div class="yk21w-dialog-footer">
    <button class="yk21w-button yk21w-button-secondary" data-yk21w-dialog-close="cancel">Cancel</button>
    <button class="yk21w-button yk21w-button-warning" data-yk21w-dialog-close="confirm">Leave anyway</button>
  </div>
</dialog>
<button class="yk21w-button yk21w-button-secondary" data-yk21w-dialog-open="alert-error">Error</button>
<dialog class="yk21w-dialog yk21w-dialog-sm yk21w-dialog-error" id="alert-error" role="alertdialog" aria-labelledby="alert-error-t" aria-describedby="alert-error-d">
  <div class="yk21w-dialog-header">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-error"></use></svg>
    <h2 id="alert-error-t">Delete Project</h2>
  </div>
  <div class="yk21w-dialog-content">
    <p id="alert-error-d" class="yk21w-muted">This removes the project and its files for everyone. It cannot be undone.</p>
  </div>
  <div class="yk21w-dialog-footer">
    <button class="yk21w-button yk21w-button-secondary" data-yk21w-dialog-close="cancel">Cancel</button>
    <button class="yk21w-button yk21w-button-error" data-yk21w-dialog-close="confirm">Delete</button>
  </div>
</dialog>
```

Angular (import from `yk21.web/angular`)

```html
<!-- Closes only from its buttons. (closed) receives the pressed button's yk21wDialogClose value -->
<dialog yk21wDialog alert size="sm" tone="error" [(open)]="confirming" aria-labelledby="delete-title" aria-describedby="delete-text" (closed)="$event === 'confirm' && deleteProject()">
  <div class="yk21w-dialog-header"><svg yk21wIcon="error"></svg><h2 id="delete-title">Delete Project</h2></div>
  <div class="yk21w-dialog-content"><p id="delete-text" class="yk21w-muted">This cannot be undone.</p></div>
  <div class="yk21w-dialog-footer">
    <button class="yk21w-button yk21w-button-secondary" yk21wDialogClose="cancel">Cancel</button>
    <button class="yk21w-button yk21w-button-error" yk21wDialogClose="confirm">Delete</button>
  </div>
</dialog>
```

Vue (import from `yk21.web/vue`)

```vue
<!-- Closes only from its buttons. @closed receives the value passed to close() -->
<Yk21wDialog v-model:open="confirming" alert size="sm" tone="error" aria-labelledby="delete-title" aria-describedby="delete-text" @closed="(v) => v === 'confirm' && deleteProject()" v-slot="{ close }">
  <div class="yk21w-dialog-header"><Yk21wIcon name="error" /><h2 id="delete-title">Delete Project</h2></div>
  <div class="yk21w-dialog-content"><p id="delete-text" class="yk21w-muted">This cannot be undone.</p></div>
  <div class="yk21w-dialog-footer">
    <button class="yk21w-button yk21w-button-secondary" @click="close('cancel')">Cancel</button>
    <button class="yk21w-button yk21w-button-error" @click="close('confirm')">Delete</button>
  </div>
</Yk21wDialog>
```

## Side and Bottom Sheets

HTML

```html
<button class="yk21w-button yk21w-button-secondary" data-yk21w-dialog-open="sheet-side">Open side sheet</button>
<button class="yk21w-button yk21w-button-secondary" data-yk21w-dialog-open="sheet-bottom">Open bottom sheet</button>
<dialog class="yk21w-dialog yk21w-dialog-side" id="sheet-side" aria-labelledby="sheet-side-t">
  <div class="yk21w-dialog-header">
    <h2 id="sheet-side-t">Filters</h2>
    <span class="yk21w-tooltip">
      <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary" aria-label="Close" data-yk21w-dialog-close>
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-x"></use></svg>
      </button>
      <span class="yk21w-tooltip-content" role="tooltip">Close</span>
    </span>
  </div>
  <div class="yk21w-dialog-content">
    <div class="yk21w-choice-group">
      <label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox" checked>Open</label>
      <label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox" checked>In review</label>
      <label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox">Closed</label>
    </div>
  </div>
  <div class="yk21w-dialog-footer">
    <button class="yk21w-button yk21w-button-secondary" data-yk21w-dialog-close>Reset</button>
    <button class="yk21w-button" data-yk21w-dialog-close>Apply</button>
  </div>
</dialog>
<dialog class="yk21w-dialog yk21w-dialog-bottom" id="sheet-bottom" aria-labelledby="sheet-bottom-t">
  <div class="yk21w-dialog-header">
    <h2 id="sheet-bottom-t">Filters</h2>
    <span class="yk21w-tooltip">
      <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary" aria-label="Close" data-yk21w-dialog-close>
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-x"></use></svg>
      </button>
      <span class="yk21w-tooltip-content" role="tooltip">Close</span>
    </span>
  </div>
  <div class="yk21w-dialog-content">
    <div class="yk21w-choice-group">
      <label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox" checked>Open</label>
      <label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox" checked>In review</label>
      <label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox">Closed</label>
    </div>
  </div>
  <div class="yk21w-dialog-footer">
    <button class="yk21w-button yk21w-button-secondary" data-yk21w-dialog-close>Reset</button>
    <button class="yk21w-button" data-yk21w-dialog-close>Apply</button>
  </div>
</dialog>
```

Angular (import from `yk21.web/angular`)

```html
<dialog yk21wDialog placement="side" [(open)]="filtersOpen" aria-labelledby="filters-title">...</dialog>
<dialog yk21wDialog placement="bottom" [(open)]="sheetOpen" aria-labelledby="sheet-title">...</dialog>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wDialog v-model:open="filtersOpen" placement="side" aria-labelledby="filters-title">...</Yk21wDialog>
<Yk21wDialog v-model:open="sheetOpen" placement="bottom" aria-labelledby="sheet-title">...</Yk21wDialog>
```
