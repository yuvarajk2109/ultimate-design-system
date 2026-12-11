# Button

Kind: CSS: classes on native HTML, no framework component.

Native button or link styled as a button.

Variants and properties: One style per button: primary, secondary, tertiary, info, success, warning or error; sizes; disabled; loading; fully rounded ends from `--yk21w-button-radius`.

## Usage

- One primary button per area. Secondary for the alternatives, tertiary for low-emphasis actions.
- Status tones are for actions with a clear outcome, such as error for deleting.
- Set aria-busy="true" while an action runs; the label stays for screen readers.

## Styles

HTML

```html
<button class="yk21w-button">Primary</button>
<button class="yk21w-button yk21w-button-secondary">Secondary</button>
<button class="yk21w-button yk21w-button-tertiary">Tertiary</button>
```

## Status

HTML

```html
<button class="yk21w-button yk21w-button-info">Info</button>
<button class="yk21w-button yk21w-button-success">Success</button>
<button class="yk21w-button yk21w-button-warning">Warning</button>
<button class="yk21w-button yk21w-button-error">Error</button>
```

## Sizes

HTML

```html
<button class="yk21w-button yk21w-button-sm">Small</button>
<button class="yk21w-button">Default</button>
<button class="yk21w-button yk21w-button-lg">Large</button>
```

## With Icon

HTML

```html
<button class="yk21w-button">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-plus"></use></svg>
  New project
</button>
<button class="yk21w-button yk21w-button-secondary">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-download"></use></svg>
  Export
</button>
<button class="yk21w-button yk21w-button-tertiary">
  Next
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-arrow-right"></use></svg>
</button>
<a class="yk21w-button yk21w-button-secondary" href="#">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-external-link"></use></svg>
  Link as button
</a>
```

## States

HTML

```html
<button class="yk21w-button" disabled>Disabled</button>
<button class="yk21w-button yk21w-button-secondary" disabled>Disabled</button>
<button class="yk21w-button yk21w-button-tertiary" disabled>Disabled</button>
<button class="yk21w-button" aria-busy="true">Saving</button>
<button class="yk21w-button yk21w-button-secondary" aria-busy="true">Saving</button>
```
