# Icon Button

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Circular button with only an icon, always paired with a tooltip.

Variants and properties: The same seven styles as Button, set with one `variant`; sizes; required label.

## Usage

- Every icon button has a tooltip and an aria-label with the same text.
- Without a variant it is tertiary. Use primary only for the main action of its area, such as sending a message.
- It is a plain button by default. Inside a form, set type="submit" to send the form.

## Variants

HTML

```html
<span class="yk21w-tooltip">
  <button type="button" class="yk21w-button yk21w-button-icon" aria-label="Add item">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-plus"></use></svg>
  </button>
  <span class="yk21w-tooltip-content" role="tooltip">Add item</span>
</span>
<span class="yk21w-tooltip">
  <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-secondary" aria-label="Edit">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-edit"></use></svg>
  </button>
  <span class="yk21w-tooltip-content" role="tooltip">Edit</span>
</span>
<span class="yk21w-tooltip">
  <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary" aria-label="More actions">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-more-horizontal"></use></svg>
  </button>
  <span class="yk21w-tooltip-content" role="tooltip">More actions</span>
</span>
<span class="yk21w-tooltip">
  <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-info" aria-label="Details">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-info"></use></svg>
  </button>
  <span class="yk21w-tooltip-content" role="tooltip">Details</span>
</span>
<span class="yk21w-tooltip">
  <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-success" aria-label="Approve">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-success"></use></svg>
  </button>
  <span class="yk21w-tooltip-content" role="tooltip">Approve</span>
</span>
<span class="yk21w-tooltip">
  <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-warning" aria-label="Flag">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-warning"></use></svg>
  </button>
  <span class="yk21w-tooltip-content" role="tooltip">Flag</span>
</span>
<span class="yk21w-tooltip">
  <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-error" aria-label="Delete">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-trash"></use></svg>
  </button>
  <span class="yk21w-tooltip-content" role="tooltip">Delete</span>
</span>
```

Angular (import from `yk21.web/angular`)

```html
<span yk21wIconButton icon="plus" label="Add item" variant="primary" (click)="add()"></span>
<span yk21wIconButton icon="edit" label="Edit" variant="secondary"></span>
<span yk21wIconButton icon="more-horizontal" label="More actions"></span>
<span yk21wIconButton icon="trash" label="Delete" variant="error"></span>
<!-- Without variant it is tertiary. In a form, type="submit" sends the form -->
<span yk21wIconButton icon="send" label="Send message" variant="primary" type="submit"></span>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wIconButton icon="plus" label="Add item" variant="primary" @click="add" />
<Yk21wIconButton icon="edit" label="Edit" variant="secondary" />
<Yk21wIconButton icon="more-horizontal" label="More actions" />
<Yk21wIconButton icon="trash" label="Delete" variant="error" />
<!-- Without variant it is tertiary. In a form, type="submit" sends the form -->
<Yk21wIconButton icon="send" label="Send message" variant="primary" type="submit" />
```

## Sizes

HTML

```html
<span class="yk21w-tooltip">
  <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-secondary yk21w-button-sm" aria-label="Settings">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-settings"></use></svg>
  </button>
  <span class="yk21w-tooltip-content" role="tooltip">Settings</span>
</span>
<span class="yk21w-tooltip">
  <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-secondary" aria-label="Settings">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-settings"></use></svg>
  </button>
  <span class="yk21w-tooltip-content" role="tooltip">Settings</span>
</span>
<span class="yk21w-tooltip">
  <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-secondary yk21w-button-lg" aria-label="Settings">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-settings"></use></svg>
  </button>
  <span class="yk21w-tooltip-content" role="tooltip">Settings</span>
</span>
```

Angular (import from `yk21.web/angular`)

```html
<span yk21wIconButton icon="settings" label="Settings" variant="secondary" size="sm"></span>
<span yk21wIconButton icon="settings" label="Settings" variant="secondary" size="lg"></span>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wIconButton icon="settings" label="Settings" variant="secondary" size="sm" />
<Yk21wIconButton icon="settings" label="Settings" variant="secondary" size="lg" />
```
