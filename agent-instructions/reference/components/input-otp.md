# Input OTP

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

One box per character with paste spread across boxes.

Variants and properties: 4, 6 or 8 characters; numeric or alphanumeric; events for validation.

## Four, Six and Eight

HTML

```html
<div class="yk21w-otp" data-yk21w-otp data-length="4" role="group" aria-label="Four digit code"></div>
<div class="yk21w-otp" data-yk21w-otp data-length="6" role="group" aria-label="Six digit code" id="otp-6"></div>
<div class="yk21w-otp" data-yk21w-otp data-length="8" data-type="alphanumeric" role="group" aria-label="Recovery code"></div>
```

Angular (import from `yk21.web/angular`)

```html
<div yk21wInputOtp label="Four digit code" [length]="4"></div>
<div yk21wInputOtp label="Six digit code" [length]="6" [(value)]="code" (complete)="verify($event)"></div>
<div yk21wInputOtp label="Recovery code" [length]="8" type="alphanumeric"></div>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wInputOtp label="Four digit code" :length="4" />
<Yk21wInputOtp label="Six digit code" :length="6" v-model="code" @complete="verify" />
<Yk21wInputOtp label="Recovery code" :length="8" type="alphanumeric" />
```

## Events

HTML

```html
<div class="yk21w-otp yk21w-info" data-yk21w-otp data-length="4" role="group" aria-label="Info code"></div>
<div class="yk21w-otp yk21w-success" data-yk21w-otp data-length="4" role="group" aria-label="Success code"></div>
<div class="yk21w-otp yk21w-warning" data-yk21w-otp data-length="4" role="group" aria-label="Warning code"></div>
<div class="yk21w-otp yk21w-error" data-yk21w-otp data-length="4" role="group" aria-label="Error code"></div>
```

Angular (import from `yk21.web/angular`)

```html
<div yk21wInputOtp label="Code" [length]="4" tone="error"></div>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wInputOtp label="Code" :length="4" tone="error" />
```

## Plain JavaScript

The showcase drives this demo with the code below; plain HTML projects use the same `window.yk21w` calls and events. `root` is the page, and an element found by a `#sc-…` id is the element your own page provides. `S.icon(name)` and `i(name)` stand for `<svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-name"></use></svg>`. Angular and Vue projects use the components above instead.

```js
function mount(root) {
  root.addEventListener('yk21w-otp-complete', function (e) {
    if (e.target.id !== 'sc-otp-6') return;
    var ok = e.detail.value === '123456';
    e.target.classList.toggle('yk21w-success', ok);
    e.target.classList.toggle('yk21w-error', !ok);
    root.querySelector('#sc-otp-out').textContent = ok ? 'Code accepted.' : 'That code is not right. Try 123456.';
  });
}
```
