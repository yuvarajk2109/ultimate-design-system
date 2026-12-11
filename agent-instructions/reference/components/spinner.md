# Spinner

Kind: CSS: classes on native HTML, no framework component.

Two rings of four dots turning, drawn with SVG masks in the primary colour.

Variants and properties: Small 16, default 24, large 40; inline with text; inside busy buttons; full page at 56 on the scrim with a plain message beneath; in place of one region's content at 40, with no scrim, appearing only after 200ms so fast loads never flash it.

## Inline

HTML

```html
<span class="yk21w-spinner yk21w-spinner-sm" role="status" aria-label="Loading"></span>
<span class="yk21w-spinner" role="status" aria-label="Loading"></span>
<span class="yk21w-spinner yk21w-spinner-lg" role="status" aria-label="Loading"></span>
<span class="yk21w-stack yk21w-stack-row yk21w-stack-gap-2 yk21w-muted">
  <span class="yk21w-spinner yk21w-spinner-sm" aria-hidden="true"></span>
  Loading results
</span>
```

## Full Page

HTML

```html
<button class="yk21w-button yk21w-button-secondary" id="spin-page">Show for two seconds</button>
```

## In Place of Content

HTML

```html
<div class="yk21w-button-group">
  <button class="yk21w-button yk21w-button-secondary" id="spin-slow">Load in two seconds</button>
  <button class="yk21w-button yk21w-button-secondary" id="spin-fast">Load in 100ms</button>
</div>
<div class="yk21w-card" id="spin-region" aria-live="polite">
  <div class="yk21w-card-content">
    <p>Report ready. Open it from the list or start a new one.</p>
  </div>
</div>
```

## Plain JavaScript

The showcase drives this demo with the code below; plain HTML projects use the same `window.yk21w` calls and events. `root` is the page, and an element found by a `#sc-…` id is the element your own page provides. `S.icon(name)` and `i(name)` stand for `<svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-name"></use></svg>`. Angular and Vue projects use the components above instead.

```js
function mount(root) {
  root.querySelector('#sc-spin-page').addEventListener('click', function () {
    var el = document.createElement('div');
    el.className = 'yk21w-spinner-page';
    el.setAttribute('role', 'status');
    el.innerHTML = '<span class="yk21w-spinner" aria-hidden="true"></span><p>Loading workspace</p>';
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 2000);
  });

  // The region swaps to the spinner at once; the spinner itself only shows if loading outlasts its delay.
  var region = root.querySelector('#sc-spin-region');
  var loaded = region.innerHTML;
  function load(ms) {
    region.innerHTML = '<div class="yk21w-spinner-content" role="status"><span class="yk21w-spinner" aria-hidden="true"></span><p>Loading report</p></div>';
    setTimeout(function () { region.innerHTML = loaded; }, ms);
  }
  root.querySelector('#sc-spin-slow').addEventListener('click', function () { load(2000); });
  root.querySelector('#sc-spin-fast').addEventListener('click', function () { load(100); });
}
```
