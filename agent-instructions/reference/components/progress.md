# Progress

Kind: CSS: classes on native HTML, no framework component.

Completion bar, built on `<progress>`.

Variants and properties: Events; indeterminate; sizes.

## Default

HTML

```html
<div class="yk21w-progress-field">
  <div class="yk21w-progress-label"><span>Uploading report.pdf</span><span>64%</span></div>
  <progress class="yk21w-progress" value="64" max="100">64%</progress>
</div>
<progress class="yk21w-progress" aria-label="Loading"></progress>
```

## Events

HTML

```html
<progress class="yk21w-progress yk21w-progress-info" value="30" max="100" aria-label="Info"></progress>
<progress class="yk21w-progress yk21w-progress-success" value="50" max="100" aria-label="Success"></progress>
<progress class="yk21w-progress yk21w-progress-warning" value="70" max="100" aria-label="Warning"></progress>
<progress class="yk21w-progress yk21w-progress-error" value="90" max="100" aria-label="Error"></progress>
```

## Sizes

HTML

```html
<progress class="yk21w-progress yk21w-progress-sm" value="48" max="100" aria-label="Progress"></progress>
<progress class="yk21w-progress" value="48" max="100" aria-label="Progress"></progress>
<progress class="yk21w-progress yk21w-progress-lg" value="48" max="100" aria-label="Progress"></progress>
```
