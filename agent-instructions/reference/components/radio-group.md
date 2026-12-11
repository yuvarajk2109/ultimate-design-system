# Radio Group

Kind: CSS: classes on native HTML, no framework component.

Set of radios where only one is checked.

Variants and properties: Vertical or horizontal; disabled; events for validation.

## Vertical

HTML

```html
<fieldset class="yk21w-choice-group">
  <legend class="yk21w-fieldset-legend">Delivery</legend>
  <label class="yk21w-choice">
    <input type="radio" class="yk21w-radio" name="r1" checked>
    <span class="yk21w-choice-text">
      Standard
      <span class="yk21w-choice-hint">Three to five working days</span>
    </span>
  </label>
  <label class="yk21w-choice">
    <input type="radio" class="yk21w-radio" name="r1">
    <span class="yk21w-choice-text">Express<span class="yk21w-choice-hint">Next working day</span></span>
  </label>
  <label class="yk21w-choice"><input type="radio" class="yk21w-radio" name="r1" disabled>Same day</label>
</fieldset>
```

## Horizontal

HTML

```html
<fieldset class="yk21w-choice-group yk21w-choice-group-horizontal">
  <legend class="yk21w-visually-hidden">Size</legend>
  <label class="yk21w-choice"><input type="radio" class="yk21w-radio" name="r2">Small</label>
  <label class="yk21w-choice"><input type="radio" class="yk21w-radio" name="r2" checked>Medium</label>
  <label class="yk21w-choice"><input type="radio" class="yk21w-radio" name="r2">Large</label>
</fieldset>
```

## Invalid

HTML

```html
<label class="yk21w-choice"><input type="radio" class="yk21w-radio" name="r3" aria-invalid="true">Yes</label>
<label class="yk21w-choice"><input type="radio" class="yk21w-radio" name="r3" aria-invalid="true">No</label>
```
