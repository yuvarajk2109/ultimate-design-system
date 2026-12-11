# Popover

Kind: CSS: classes on native HTML, no framework component.

Floating panel anchored to its trigger, built on `popover` and CSS anchor positioning.

Variants and properties: Placement; closes on outside click.

## Anchored Panel

HTML

```html
<div class="yk21w-popover-anchor">
  <button class="yk21w-button yk21w-button-secondary" popovertarget="pop-1">Share</button>
  <div class="yk21w-popover" id="pop-1" popover>
    <div class="yk21w-popover-header">
      <h3>Share Link</h3>
    </div>
    <div class="yk21w-stack yk21w-stack-gap-3">
      <p class="yk21w-muted">Anyone with the link can view.</p>
      <div class="yk21w-input-group">
        <input class="yk21w-input" value="yk21w.design/share/42" aria-label="Link" readonly>
        <span class="yk21w-tooltip yk21w-tooltip-start">
          <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary yk21w-button-sm" aria-label="Copy link">
            <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-copy"></use></svg>
          </button>
          <span class="yk21w-tooltip-content" role="tooltip">Copy link</span>
        </span>
      </div>
    </div>
  </div>
</div>
```
