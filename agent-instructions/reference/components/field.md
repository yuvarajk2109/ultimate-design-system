# Field

Kind: CSS: classes on native HTML, no framework component.

Label, control, help text and error text composed accessibly.

Variants and properties: Vertical or horizontal; required; optional; grouped fieldset.

## Vertical

HTML

```html
<div class="yk21w-card">
  <div class="yk21w-card-content">
    <form class="yk21w-form">
      <div class="yk21w-form-row">
        <div class="yk21w-field">
          <label class="yk21w-label yk21w-label-required" for="f1">First name</label>
          <input class="yk21w-input" id="f1" value="Ada">
        </div>
        <div class="yk21w-field">
          <label class="yk21w-label yk21w-label-optional" for="f2">Nickname</label>
          <input class="yk21w-input" id="f2">
        </div>
      </div>
      <div class="yk21w-field">
        <label class="yk21w-label" for="f3">Email</label>
        <input class="yk21w-input" id="f3" type="email" value="ada@" aria-invalid="true" aria-describedby="f3-m">
        <p class="yk21w-field-message yk21w-field-message-error" id="f3-m">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-error"></use></svg>
          Enter a complete email address.
        </p>
      </div>
      <div class="yk21w-field">
        <label class="yk21w-label" for="f4">Username</label>
        <input class="yk21w-input yk21w-success" id="f4" value="ada" aria-describedby="f4-m">
        <p class="yk21w-field-message yk21w-field-message-success" id="f4-m">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-success"></use></svg>
          That username is free.
        </p>
      </div>
      <div class="yk21w-field">
        <label class="yk21w-label" for="f5">Bio</label>
        <textarea class="yk21w-textarea" id="f5" aria-describedby="f5-h"></textarea>
        <p class="yk21w-help" id="f5-h">Shown on your public profile.</p>
      </div>
      <fieldset class="yk21w-field">
        <legend class="yk21w-fieldset-legend">Notifications</legend>
        <div class="yk21w-choice-group">
          <label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox" checked>Mentions</label>
          <label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox">Weekly summary</label>
        </div>
      </fieldset>
      <div class="yk21w-button-group yk21w-button-group-end">
        <button class="yk21w-button yk21w-button-secondary" type="button">Cancel</button>
        <button class="yk21w-button">Save</button>
      </div>
    </form>
  </div>
</div>
```

## Horizontal

HTML

```html
<div class="yk21w-field yk21w-field-horizontal">
  <label class="yk21w-label" for="h1">Display name</label>
  <input class="yk21w-input" id="h1" value="Ada Lovelace">
</div>
<div class="yk21w-field yk21w-field-horizontal">
  <label class="yk21w-label" for="h2">Time zone</label>
  <select class="yk21w-select" id="h2">
    <option>London</option>
    <option>Chennai</option>
    <option>New York</option>
  </select>
</div>
```
