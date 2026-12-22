# Bubble

Kind: CSS: classes on native HTML, no framework component.

Conversational content in a message bubble.

Variants and properties: Neutral, primary, outline primary, the four events and ghost; start or end alignment; grouping; reactions; collapsible content.

## Variants

HTML

```html
<div class="yk21w-bubble">Default bubble for incoming messages.</div>
<div class="yk21w-bubble yk21w-bubble-primary">Primary bubble for your own messages.</div>
<div class="yk21w-bubble yk21w-bubble-outline">Outline bubble.</div>
<div class="yk21w-bubble yk21w-bubble-outline-primary">Outline primary bubble.</div>
<div class="yk21w-bubble yk21w-bubble-info">Info bubble.</div>
<div class="yk21w-bubble yk21w-bubble-success">Success bubble.</div>
<div class="yk21w-bubble yk21w-bubble-warning">Warning bubble.</div>
<div class="yk21w-bubble yk21w-bubble-error">Error bubble.</div>
```

## Grouped, Reactions and Collapsible

HTML

```html
<div class="yk21w-bubble-group">
  <div class="yk21w-bubble">Morning! The draft is ready.</div>
  <div class="yk21w-bubble">I left notes on the colour page.</div>
  <div class="yk21w-bubble">
    The release notes are long, so here is the summary.
    <details>
      <summary><span class="yk21w-bubble-more-label"></span></summary>
      <p>Tokens now drive every component, the primary colour comes from one seed, and the showcase lists every token in both modes.</p>
    </details>
  </div>
</div>
<div class="yk21w-reactions">
  <button class="yk21w-reaction" aria-pressed="true">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-heart"></use></svg>
    3
  </button>
  <button class="yk21w-reaction" aria-pressed="false">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-star"></use></svg>
    1
  </button>
  <span class="yk21w-tooltip">
    <button class="yk21w-reaction" aria-label="Add reaction">
      <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-smile"></use></svg>
    </button>
    <span class="yk21w-tooltip-content" role="tooltip">Add reaction</span>
  </span>
</div>
```

## Plain JavaScript

The showcase drives this demo with the code below; plain HTML projects use the same `window.yk21w` calls and events. `root` is the page, and an element found by a `#sc-…` id is the element your own page provides. `S.icon(name)` and `i(name)` stand for `<svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-name"></use></svg>`. Angular and Vue projects use the components above instead.

```js
function mount(root) {
  root.querySelectorAll('.yk21w-reaction[aria-pressed]').forEach(function (b) {
    b.addEventListener('click', function () { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); });
  });
}
```
