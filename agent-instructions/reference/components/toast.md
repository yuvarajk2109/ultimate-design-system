# Toast

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Notification stacked at the top right, starting just below the app header when there is one.

Variants and properties: Events; dismisses after a set time or stays until dismissed; optional action.

## Events

HTML

```html
<button class="yk21w-button yk21w-button-secondary">Neutral</button>
<button class="yk21w-button yk21w-button-secondary">Info</button>
<button class="yk21w-button yk21w-button-secondary">Success</button>
<button class="yk21w-button yk21w-button-secondary">Warning</button>
<button class="yk21w-button yk21w-button-secondary">Error</button>
```

Angular (import from `yk21.web/angular`)

```ts
private readonly toast = inject(Yk21wToastService);

save() {
  this.toast.show({ tone: 'success', title: 'Invoice sent', message: 'The client will get it in a minute.' });
}
```

Vue (import from `yk21.web/vue`)

```ts
import { toast } from 'yk21.web/vue';

toast({ tone: 'success', title: 'Invoice sent', message: 'The client will get it in a minute.' });
```

## Persistent and With Action

HTML

```html
<button class="yk21w-button yk21w-button-secondary" id="toast-sticky">Stays until dismissed</button>
<button class="yk21w-button yk21w-button-secondary" id="toast-action">With undo</button>
```

Angular (import from `yk21.web/angular`)

```ts
this.toast.show({ tone: 'warning', title: 'Maintenance tonight', duration: null });
this.toast.show({ title: 'File deleted', action: { label: 'Undo', onClick: () => this.restore() } });
```

Vue (import from `yk21.web/vue`)

```ts
toast({ tone: 'warning', title: 'Maintenance tonight', duration: null });
toast({ title: 'File deleted', action: { label: 'Undo', onClick: restore } });
```

## Plain JavaScript

The showcase drives this demo with the code below; plain HTML projects use the same `window.yk21w` calls and events. `root` is the page, and an element found by a `#sc-…` id is the element your own page provides. `S.icon(name)` and `i(name)` stand for `<svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-name"></use></svg>`. Angular and Vue projects use the components above instead.

```js
function mount(root) {
  var copy = { '': ['Draft saved', 'Your changes are stored on this device.'], info: ['New version', 'Reload to get the latest features.'], success: ['Invoice sent', 'The client will get it in a minute.'], warning: ['Storage almost full', 'You have used 90% of your space.'], error: ['Upload failed', 'Check your connection and try again.'] };
  root.querySelectorAll('[data-sc-toast]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-sc-toast');
      window.yk21w.toast({ tone: t, title: copy[t][0], message: copy[t][1] });
    });
  });
  root.querySelector('#sc-toast-sticky').addEventListener('click', function () {
    window.yk21w.toast({ tone: 'warning', title: 'Maintenance tonight', message: 'The service pauses from 2 to 4 in the morning.', duration: null });
  });
  root.querySelector('#sc-toast-action').addEventListener('click', function () {
    window.yk21w.toast({ title: 'File deleted', message: 'report.pdf moved to the bin.', action: { label: 'Undo', onClick: function () { window.yk21w.toast({ tone: 'success', title: 'File restored' }); } } });
  });
}
```
