# File Upload

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Drop zone and picker that produce Attachments.

Variants and properties: Single or multiple; accepted types; size limit.

## Drop Zone

HTML

```html
<div class="yk21w-upload">
  <label class="yk21w-dropzone" data-yk21w-dropzone data-max-size="5242880" data-yk21w-upload-list="up-list">
    <input type="file" multiple accept="image/*,.pdf">
    <span class="yk21w-dropzone-icon">
      <svg class="yk21w-icon yk21w-icon-lg" aria-hidden="true"><use href="#yk21w-icon-upload"></use></svg>
    </span>
    <span class="yk21w-dropzone-title">Drop files here or <u>browse</u></span>
    <span class="yk21w-dropzone-hint">Images and PDFs up to 5 MB</span>
  </label>
  <ul class="yk21w-attachment-list" id="up-list" aria-live="polite"></ul>
</div>
```

Angular (import from `yk21.web/angular`)

```html
<div yk21wFileUpload #up accept="image/*,.pdf" multiple [maxSize]="5242880" hint="Images and PDFs up to 5 MB" (added)="upload(up, $event)"></div>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wFileUpload ref="up" accept="image/*,.pdf" multiple :max-size="5242880" hint="Images and PDFs up to 5 MB" @added="upload" />
<!-- Report back with up.progress(id, pct), up.done(id) and up.fail(id, message) -->
```

## Plain JavaScript

The showcase drives this demo with the code below; plain HTML projects use the same `window.yk21w` calls and events. `root` is the page, and an element found by a `#sc-…` id is the element your own page provides. `S.icon(name)` and `i(name)` stand for `<svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-name"></use></svg>`. Angular and Vue projects use the components above instead.

```js
function mount(root) {
  root.addEventListener('yk21w-files', function (e) {
    e.detail.items.forEach(function (li, n) {
      var pct = 0;
      var fails = li._yk21wFile.name.toLowerCase().indexOf('fail') !== -1;
      var t = setInterval(function () {
        pct += 12 + n * 4;
        if (fails && pct > 50) { clearInterval(t); window.yk21w.attachment.fail(li, 'Connection lost'); return; }
        if (pct >= 100) { clearInterval(t); window.yk21w.attachment.done(li); return; }
        window.yk21w.attachment.progress(li, pct);
      }, 240);
    });
  });
}
```
