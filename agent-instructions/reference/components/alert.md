# Alert

Kind: CSS: classes on native HTML, no framework component.

Inline message inside page content.

Variants and properties: Events, neutral; optional title, icon and dismiss button.

## Usage

- Use an alert for a message that belongs to the content around it. For short-lived notifications use a toast.
- Use the error tone with role="alert" so screen readers announce it; the other tones use role="status".

## Events

HTML

```html
<div class="yk21w-alert" role="status">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-info"></use></svg>
  <div class="yk21w-alert-body">
    <p class="yk21w-alert-title">Neutral</p>
    <p>Your changes are saved as a draft.</p>
  </div>
</div>
<div class="yk21w-alert yk21w-alert-info" role="status">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-info"></use></svg>
  <div class="yk21w-alert-body">
    <p class="yk21w-alert-title">Info</p>
    <p>A new version is available.</p>
  </div>
</div>
<div class="yk21w-alert yk21w-alert-success" role="status">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-success"></use></svg>
  <div class="yk21w-alert-body">
    <p class="yk21w-alert-title">Success</p>
    <p>The invoice was sent.</p>
  </div>
</div>
<div class="yk21w-alert yk21w-alert-warning" role="status">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-warning"></use></svg>
  <div class="yk21w-alert-body">
    <p class="yk21w-alert-title">Warning</p>
    <p>Your trial ends in three days.</p>
  </div>
</div>
<div class="yk21w-alert yk21w-alert-error" role="alert">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-error"></use></svg>
  <div class="yk21w-alert-body">
    <p class="yk21w-alert-title">Error</p>
    <p>The file could not be uploaded.</p>
  </div>
</div>
```

## Dismissible

HTML

```html
<div class="yk21w-alert yk21w-alert-info" role="status">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-info"></use></svg>
  <div class="yk21w-alert-body">
    <p>Scheduled maintenance on Sunday from 2 to 4 in the morning.</p>
  </div>
  <span class="yk21w-tooltip">
    <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary yk21w-button-sm" aria-label="Dismiss">
      <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-x"></use></svg>
    </button>
    <span class="yk21w-tooltip-content" role="tooltip">Dismiss</span>
  </span>
</div>
```

## Without Title

HTML

```html
<div class="yk21w-alert yk21w-alert-warning" role="status">
  <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-warning"></use></svg>
  <div class="yk21w-alert-body">
    <p>Two fields still need your attention.</p>
  </div>
</div>
```
