# Marker

Kind: CSS: classes on native HTML, no framework component.

Inline status, system note, bordered row or labelled separator in a conversation.

Variants and properties: Events; each of the four kinds.

## Status, Note, Row and Separator

HTML

```html
<div class="yk21w-stack yk21w-stack-row">
  <span class="yk21w-marker-status">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-clock"></use></svg>
    Sending
  </span>
  <span class="yk21w-marker-status yk21w-info">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-info"></use></svg>
    Edited
  </span>
  <span class="yk21w-marker-status yk21w-success">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-success"></use></svg>
    Delivered
  </span>
  <span class="yk21w-marker-status yk21w-warning">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-warning"></use></svg>
    Slow connection
  </span>
  <span class="yk21w-marker-status yk21w-error">
    <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-error"></use></svg>
    Not sent
  </span>
</div>
<p class="yk21w-marker-note">Grace joined the conversation</p>
<div class="yk21w-marker-row">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-paperclip"></use></svg>
  Ada shared design-tokens.pdf
</div>
<div class="yk21w-marker-row yk21w-info">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-info"></use></svg>
  Info row
</div>
<div class="yk21w-marker-row yk21w-success">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-success"></use></svg>
  Success row
</div>
<div class="yk21w-marker-row yk21w-warning">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-warning"></use></svg>
  Warning row
</div>
<div class="yk21w-marker-row yk21w-error">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-error"></use></svg>
  Error row
</div>
<div class="yk21w-marker-separator" role="separator">Today</div>
```
