# Attachment

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

A file or image with media, metadata, upload state and actions.

Variants and properties: File or image; uploading, done, failed; remove, retry and open actions.

## Upload States

HTML

```html
<ul class="yk21w-attachment-list">
  <li class="yk21w-attachment" data-state="done">
    <span class="yk21w-attachment-media">
      <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-file"></use></svg>
    </span>
    <div class="yk21w-attachment-body">
      <span class="yk21w-attachment-name">quarterly-report.pdf</span>
      <span class="yk21w-attachment-meta"><span>2.4 MB</span><span>PDF</span></span>
    </div>
    <div class="yk21w-attachment-actions">
      <span class="yk21w-tooltip">
        <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary yk21w-button-sm" aria-label="Retry upload" data-yk21w-attachment-action="retry">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-refresh"></use></svg>
        </button>
        <span class="yk21w-tooltip-content" role="tooltip">Retry upload</span>
      </span>
      <span class="yk21w-tooltip">
        <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary yk21w-button-sm" aria-label="Download">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-download"></use></svg>
        </button>
        <span class="yk21w-tooltip-content" role="tooltip">Download</span>
      </span>
      <span class="yk21w-tooltip">
        <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary yk21w-button-sm" aria-label="Remove file" data-yk21w-attachment-action="remove">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-trash"></use></svg>
        </button>
        <span class="yk21w-tooltip-content" role="tooltip">Remove file</span>
      </span>
    </div>
  </li>
  <li class="yk21w-attachment" data-state="uploading">
    <span class="yk21w-attachment-media">
      <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-file"></use></svg>
    </span>
    <div class="yk21w-attachment-body">
      <span class="yk21w-attachment-name">brand-guidelines.zip</span>
      <span class="yk21w-attachment-meta"><span>18 MB</span><span>64%</span></span>
      <progress class="yk21w-progress" max="100" value="64" aria-label="Upload progress"></progress>
    </div>
    <div class="yk21w-attachment-actions">
      <span class="yk21w-tooltip">
        <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary yk21w-button-sm" aria-label="Retry upload" data-yk21w-attachment-action="retry">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-refresh"></use></svg>
        </button>
        <span class="yk21w-tooltip-content" role="tooltip">Retry upload</span>
      </span>
      <span class="yk21w-tooltip">
        <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary yk21w-button-sm" aria-label="Remove file" data-yk21w-attachment-action="remove">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-trash"></use></svg>
        </button>
        <span class="yk21w-tooltip-content" role="tooltip">Remove file</span>
      </span>
    </div>
  </li>
  <li class="yk21w-attachment" data-state="failed">
    <span class="yk21w-attachment-media">
      <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-file"></use></svg>
    </span>
    <div class="yk21w-attachment-body">
      <span class="yk21w-attachment-name">holiday-video.mov</span>
      <span class="yk21w-attachment-meta"><span>1.2 GB</span><span>Larger than 500 MB</span></span>
    </div>
    <div class="yk21w-attachment-actions">
      <span class="yk21w-tooltip">
        <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary yk21w-button-sm" aria-label="Retry upload" data-yk21w-attachment-action="retry">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-refresh"></use></svg>
        </button>
        <span class="yk21w-tooltip-content" role="tooltip">Retry upload</span>
      </span>
      <span class="yk21w-tooltip">
        <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary yk21w-button-sm" aria-label="Remove file" data-yk21w-attachment-action="remove">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-trash"></use></svg>
        </button>
        <span class="yk21w-tooltip-content" role="tooltip">Remove file</span>
      </span>
    </div>
  </li>
</ul>
```

Angular (import from `yk21.web/angular`)

```html
<ul class="yk21w-attachment-list">
  <li yk21wAttachment name="quarterly-report.pdf" [size]="2516582" state="done" downloadable (download)="save()" (remove)="drop()"></li>
  <li yk21wAttachment name="brand-guidelines.zip" [size]="18874368" state="uploading" [progress]="64"></li>
  <li yk21wAttachment name="holiday-video.mov" [size]="1288490188" state="failed" message="Larger than 500 MB" (retry)="retry()"></li>
</ul>
```

Vue (import from `yk21.web/vue`)

```vue
<ul class="yk21w-attachment-list">
  <Yk21wAttachment name="quarterly-report.pdf" :size="2516582" state="done" downloadable @download="save" @remove="drop" />
  <Yk21wAttachment name="brand-guidelines.zip" :size="18874368" state="uploading" :progress="64" />
  <Yk21wAttachment name="holiday-video.mov" :size="1288490188" state="failed" message="Larger than 500 MB" @retry="retry" />
</ul>
```

## Image

HTML

```html
<ul class="yk21w-attachment-list">
  <li class="yk21w-attachment yk21w-attachment-image" data-state="done">
    <span class="yk21w-attachment-media">
      <svg class="yk21w-icon yk21w-icon-lg" aria-hidden="true"><use href="#yk21w-icon-image"></use></svg>
    </span>
    <div class="yk21w-attachment-row">
      <div class="yk21w-attachment-body">
        <span class="yk21w-attachment-name">photo-1.jpg</span>
        <span class="yk21w-attachment-meta"><span>2.1 MB</span><span>JPG</span></span>
      </div>
      <span class="yk21w-tooltip">
        <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary yk21w-button-sm" aria-label="Remove image" data-yk21w-attachment-action="remove">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-trash"></use></svg>
        </button>
        <span class="yk21w-tooltip-content" role="tooltip">Remove image</span>
      </span>
    </div>
  </li>
  <li class="yk21w-attachment yk21w-attachment-image" data-state="done">
    <span class="yk21w-attachment-media">
      <svg class="yk21w-icon yk21w-icon-lg" aria-hidden="true"><use href="#yk21w-icon-image"></use></svg>
    </span>
    <div class="yk21w-attachment-row">
      <div class="yk21w-attachment-body">
        <span class="yk21w-attachment-name">photo-2.jpg</span>
        <span class="yk21w-attachment-meta"><span>3.1 MB</span><span>JPG</span></span>
      </div>
      <span class="yk21w-tooltip">
        <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary yk21w-button-sm" aria-label="Remove image" data-yk21w-attachment-action="remove">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-trash"></use></svg>
        </button>
        <span class="yk21w-tooltip-content" role="tooltip">Remove image</span>
      </span>
    </div>
  </li>
  <li class="yk21w-attachment yk21w-attachment-image" data-state="done">
    <span class="yk21w-attachment-media">
      <svg class="yk21w-icon yk21w-icon-lg" aria-hidden="true"><use href="#yk21w-icon-image"></use></svg>
    </span>
    <div class="yk21w-attachment-row">
      <div class="yk21w-attachment-body">
        <span class="yk21w-attachment-name">photo-3.jpg</span>
        <span class="yk21w-attachment-meta"><span>4.1 MB</span><span>JPG</span></span>
      </div>
      <span class="yk21w-tooltip">
        <button type="button" class="yk21w-button yk21w-button-icon yk21w-button-tertiary yk21w-button-sm" aria-label="Remove image" data-yk21w-attachment-action="remove">
          <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-trash"></use></svg>
        </button>
        <span class="yk21w-tooltip-content" role="tooltip">Remove image</span>
      </span>
    </div>
  </li>
</ul>
```

Angular (import from `yk21.web/angular`)

```html
<ul class="yk21w-attachment-list">
  <li yk21wAttachment variant="image" name="photo-1.jpg" [size]="2202009" [src]="previewUrl" (remove)="drop()"></li>
</ul>
```

Vue (import from `yk21.web/vue`)

```vue
<ul class="yk21w-attachment-list">
  <Yk21wAttachment variant="image" name="photo-1.jpg" :size="2202009" :src="previewUrl" @remove="drop" />
</ul>
```
