# Date Picker

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Input with a popover calendar.

Variants and properties: Single date; range; presets.

## Single Date

HTML

```html
<div class="yk21w-field">
  <label class="yk21w-label" for="dp-1">Due date</label>
  <div class="yk21w-date-picker" data-yk21w-date-picker data-mode="single" data-presets>
    <div class="yk21w-popover-anchor">
      <div class="yk21w-input-group">
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-calendar"></use></svg>
        <input class="yk21w-input" id="dp-1" readonly placeholder="Pick a date">
      </div>
      <div class="yk21w-popover yk21w-date-panel" popover></div>
    </div>
  </div>
</div>
```

Angular (import from `yk21.web/angular`)

```html
<label class="yk21w-label" for="due">Due date</label>
<div yk21wDatePicker inputId="due" presets [(value)]="due"></div>
```

Vue (import from `yk21.web/vue`)

```vue
<label class="yk21w-label" for="due">Due date</label>
<Yk21wDatePicker input-id="due" presets v-model="due" />
```

## Range With Presets

HTML

```html
<div class="yk21w-field">
  <label class="yk21w-label" for="dp-2">Reporting period</label>
  <div class="yk21w-date-picker" data-yk21w-date-picker data-mode="range" data-presets>
    <div class="yk21w-popover-anchor">
      <div class="yk21w-input-group">
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-calendar"></use></svg>
        <input class="yk21w-input" id="dp-2" readonly placeholder="Pick a date range">
      </div>
      <div class="yk21w-popover yk21w-date-panel" popover></div>
    </div>
  </div>
</div>
```

Angular (import from `yk21.web/angular`)

```html
<label class="yk21w-label" for="period">Reporting period</label>
<div yk21wDatePicker inputId="period" mode="range" presets placeholder="Pick a date range" [(start)]="from" [(end)]="to"></div>
```

Vue (import from `yk21.web/vue`)

```vue
<label class="yk21w-label" for="period">Reporting period</label>
<Yk21wDatePicker input-id="period" mode="range" presets placeholder="Pick a date range" v-model:start="from" v-model:end="to" />
```
