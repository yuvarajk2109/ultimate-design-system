# Input

Kind: CSS: classes on native HTML, no framework component.

Text input.

Variants and properties: Sizes; disabled; read only; events for validation; icon-only search that collapses to a circle on narrow containers.

## Usage

- Pair every input with a visible label through Field, or an aria-label where a label would repeat nearby text.

## Sizes

HTML

```html
<input class="yk21w-input yk21w-input-sm" placeholder="Small" aria-label="Small">
<input class="yk21w-input" placeholder="Default" aria-label="Default">
<input class="yk21w-input yk21w-input-lg" placeholder="Large" aria-label="Large">
```

## States

HTML

```html
<input class="yk21w-input" disabled value="Disabled" aria-label="Disabled">
<input class="yk21w-input" readonly value="Read only" aria-label="Read only">
```

## Events

HTML

```html
<input class="yk21w-input yk21w-info" value="Info" aria-label="Info">
<input class="yk21w-input yk21w-success" value="Success" aria-label="Success">
<input class="yk21w-input yk21w-warning" value="Warning" aria-label="Warning">
<input class="yk21w-input yk21w-error" value="Error" aria-label="Error">
```

## Search That Collapses

HTML

```html
<div class="yk21w-search">
  <div class="yk21w-search-field">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-search"></use></svg>
    <input class="yk21w-input" type="search" placeholder="Search" aria-label="Search">
  </div>
</div>
```
