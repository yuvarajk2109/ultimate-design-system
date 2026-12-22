# Number Stepper

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Number input between a decrease and an increase button.

Variants and properties: Min, max and step; each button turns off at its end; disabled.

## Usage

- Use it for small counts, such as a quantity. For a rough value in a wide range use a slider.
- Set min and max where they exist: each button turns off at its end, and a typed value is brought back inside them.

## Default

HTML

```html
<div class="yk21w-field">
  <label class="yk21w-label" for="qty">Quantity</label>
  <div class="yk21w-number-stepper" role="group" aria-label="Quantity" data-yk21w-number-stepper>
    <span class="yk21w-tooltip">
      <button type="button" class="yk21w-button yk21w-button-secondary yk21w-button-icon" data-yk21w-step="-1" aria-label="Decrease quantity">
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-minus"></use></svg>
      </button>
      <span class="yk21w-tooltip-content" role="tooltip">Decrease quantity</span>
    </span>
    <input class="yk21w-input" id="qty" type="number" value="2" min="1" max="10">
    <span class="yk21w-tooltip">
      <button type="button" class="yk21w-button yk21w-button-secondary yk21w-button-icon" data-yk21w-step="1" aria-label="Increase quantity">
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-plus"></use></svg>
      </button>
      <span class="yk21w-tooltip-content" role="tooltip">Increase quantity</span>
    </span>
  </div>
</div>
```

Angular (import from `yk21.web/angular`)

```html
<label class="yk21w-label" for="qty">Quantity</label>
<div yk21wNumberStepper label="Quantity" inputId="qty" [min]="1" [max]="10" [(value)]="quantity"></div>
```

Vue (import from `yk21.web/vue`)

```vue
<label class="yk21w-label" for="qty">Quantity</label>
<Yk21wNumberStepper label="Quantity" input-id="qty" :min="1" :max="10" v-model="quantity" />
```

## Decimal Steps

HTML

```html
<div class="yk21w-field">
  <label class="yk21w-label" for="weight">Weight</label>
  <div class="yk21w-number-stepper" role="group" aria-label="Weight" data-yk21w-number-stepper>
    <span class="yk21w-tooltip">
      <button type="button" class="yk21w-button yk21w-button-secondary yk21w-button-icon" data-yk21w-step="-1" aria-label="Decrease weight">
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-minus"></use></svg>
      </button>
      <span class="yk21w-tooltip-content" role="tooltip">Decrease weight</span>
    </span>
    <input class="yk21w-input" id="weight" type="number" value="1.5" min="0" step="0.5">
    <span class="yk21w-tooltip">
      <button type="button" class="yk21w-button yk21w-button-secondary yk21w-button-icon" data-yk21w-step="1" aria-label="Increase weight">
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-plus"></use></svg>
      </button>
      <span class="yk21w-tooltip-content" role="tooltip">Increase weight</span>
    </span>
  </div>
</div>
```

Angular (import from `yk21.web/angular`)

```html
<div yk21wNumberStepper label="Weight" [min]="0" [stepSize]="0.5" [(value)]="weight"></div>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wNumberStepper label="Weight" :min="0" :step-size="0.5" v-model="weight" />
```

## Disabled

HTML

```html
<div class="yk21w-field">
  <label class="yk21w-label" for="seats">Seats</label>
  <div class="yk21w-number-stepper" role="group" aria-label="Seats" data-yk21w-number-stepper>
    <span class="yk21w-tooltip">
      <button type="button" class="yk21w-button yk21w-button-secondary yk21w-button-icon" data-yk21w-step="-1" aria-label="Decrease seats">
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-minus"></use></svg>
      </button>
      <span class="yk21w-tooltip-content" role="tooltip">Decrease seats</span>
    </span>
    <input class="yk21w-input" id="seats" type="number" value="4" disabled>
    <span class="yk21w-tooltip">
      <button type="button" class="yk21w-button yk21w-button-secondary yk21w-button-icon" data-yk21w-step="1" aria-label="Increase seats">
        <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-plus"></use></svg>
      </button>
      <span class="yk21w-tooltip-content" role="tooltip">Increase seats</span>
    </span>
  </div>
</div>
```

Angular (import from `yk21.web/angular`)

```html
<div yk21wNumberStepper label="Seats" disabled [value]="4"></div>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wNumberStepper label="Seats" disabled :model-value="4" />
```
