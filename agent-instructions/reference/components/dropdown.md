# Dropdown

Kind: CSS: classes on native HTML, no framework component.

Native `<select>` with styled control and options panel.

Variants and properties: Sizes; disabled; events for validation.

## Default

HTML

```html
<div class="yk21w-field">
  <label class="yk21w-label" for="dd">Team</label>
  <select class="yk21w-select" id="dd">
    <option>Design</option>
    <option selected>Engineering</option>
    <option>Marketing</option>
    <option disabled>Legal</option>
    <option>Sales</option>
  </select>
</div>
```

## Sizes

HTML

```html
<select class="yk21w-select yk21w-select-sm" aria-label="Team">
  <option>Design</option>
  <option selected>Engineering</option>
  <option>Marketing</option>
  <option disabled>Legal</option>
  <option>Sales</option>
</select>
<select class="yk21w-select" aria-label="Team">
  <option>Design</option>
  <option selected>Engineering</option>
  <option>Marketing</option>
  <option disabled>Legal</option>
  <option>Sales</option>
</select>
<select class="yk21w-select yk21w-select-lg" aria-label="Team">
  <option>Design</option>
  <option selected>Engineering</option>
  <option>Marketing</option>
  <option disabled>Legal</option>
  <option>Sales</option>
</select>
```

## States

HTML

```html
<select class="yk21w-select" disabled aria-label="Team">
  <option>Design</option>
  <option selected>Engineering</option>
  <option>Marketing</option>
  <option disabled>Legal</option>
  <option>Sales</option>
</select>
<select class="yk21w-select" aria-invalid="true" aria-label="Team">
  <option>Design</option>
  <option selected>Engineering</option>
  <option>Marketing</option>
  <option disabled>Legal</option>
  <option>Sales</option>
</select>
```
