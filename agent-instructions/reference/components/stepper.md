# Stepper

Kind: CSS: classes on native HTML, no framework component.

Steps of a process with the current step marked.

Variants and properties: Horizontal or vertical; done, current, upcoming, error.

## Horizontal and Vertical

HTML

```html
<div class="yk21w-stepper-wrap">
  <ol class="yk21w-stepper">
    <li class="yk21w-step" data-state="done">
      <span class="yk21w-step-check" aria-hidden="true"></span>
      <span class="yk21w-step-label">Account</span>
      <span class="yk21w-step-hint">Email and password</span>
    </li>
    <li class="yk21w-step" data-state="done">
      <span class="yk21w-step-check" aria-hidden="true"></span>
      <span class="yk21w-step-label">Profile</span>
      <span class="yk21w-step-hint">Name and photo</span>
    </li>
    <li class="yk21w-step" data-state="current" aria-current="step">
      <span class="yk21w-step-label">Team</span>
      <span class="yk21w-step-hint">Invite people</span>
    </li>
    <li class="yk21w-step" data-state="upcoming">
      <span class="yk21w-step-label">Billing</span>
      <span class="yk21w-step-hint">Choose a plan</span>
    </li>
  </ol>
</div>
<div class="yk21w-stepper-wrap">
  <ol class="yk21w-stepper">
    <li class="yk21w-step" data-state="done">
      <span class="yk21w-step-check" aria-hidden="true"></span>
      <span class="yk21w-step-label">Upload</span>
    </li>
    <li class="yk21w-step" data-state="error" aria-current="step">
      <span class="yk21w-step-label">Validate</span>
      <span class="yk21w-step-hint">Two rows failed</span>
    </li>
    <li class="yk21w-step" data-state="upcoming"><span class="yk21w-step-label">Import</span></li>
  </ol>
</div>
```
