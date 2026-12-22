# Input Group

Kind: CSS: classes on native HTML, no framework component.

Input with addons, icons and buttons.

Variants and properties: Leading and trailing addons, icons and icon buttons inside the field; a text button beside it in an input row.

## Usage

- A button with text sits beside the field, in an input row. Only icon buttons, such as show password, go inside it.

## Addons

HTML

```html
<div class="yk21w-input-group">
  <span class="yk21w-input-addon">https://</span>
  <input class="yk21w-input" placeholder="yoursite" aria-label="Website">
  <span class="yk21w-input-addon">.com</span>
</div>
<div class="yk21w-input-group">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-mail"></use></svg>
  <input class="yk21w-input" placeholder="Email address" aria-label="Email">
</div>
<div class="yk21w-input-group">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-lock"></use></svg>
  <input class="yk21w-input" type="password" value="secret-value" aria-label="Password">
  <span class="yk21w-tooltip yk21w-tooltip-start">
    <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary yk21w-button-sm" aria-label="Show password">
      <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-eye"></use></svg>
    </button>
    <span class="yk21w-tooltip-content" role="tooltip">Show password</span>
  </span>
</div>
```

## With a Button

HTML

```html
<div class="yk21w-input-row">
  <div class="yk21w-input-group">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-search"></use></svg>
    <input class="yk21w-input" type="search" placeholder="Search files" aria-label="Search files">
  </div>
  <button type="button" class="yk21w-button">Search</button>
</div>
```
