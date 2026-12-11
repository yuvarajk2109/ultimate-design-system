# Toggle Group

Kind: CSS: classes on native HTML, no framework component.

Set of toggles in one framed row, the chosen ones filling the frame edge to edge.

Variants and properties: Single choice using radios; multiple choice using checkboxes; scrolls sideways when out of room.

## Single Choice

HTML

```html
<fieldset class="yk21w-toggle-group" aria-label="View">
  <label class="yk21w-toggle">
    <input type="radio" name="tg1" checked>
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-list"></use></svg>
    List
  </label>
  <label class="yk21w-toggle">
    <input type="radio" name="tg1">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-grid"></use></svg>
    Grid
  </label>
  <label class="yk21w-toggle">
    <input type="radio" name="tg1">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-calendar"></use></svg>
    Calendar
  </label>
</fieldset>
```

## Multiple Choice

HTML

```html
<fieldset class="yk21w-toggle-group" aria-label="Days">
  <label class="yk21w-toggle"><input type="checkbox" checked>Mon</label>
  <label class="yk21w-toggle"><input type="checkbox">Tue</label>
  <label class="yk21w-toggle"><input type="checkbox" checked>Wed</label>
  <label class="yk21w-toggle"><input type="checkbox">Thu</label>
  <label class="yk21w-toggle"><input type="checkbox" checked>Fri</label>
</fieldset>
```
