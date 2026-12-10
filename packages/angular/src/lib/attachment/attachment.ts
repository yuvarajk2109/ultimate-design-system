import { booleanAttribute, Component, computed, input, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Yk21wIcon } from '../icon/icon';
import { fileKind, fileSize } from '../core/core';

export type AttachmentState = 'uploading' | 'done' | 'failed';

/**
 * A file or image with metadata, upload state and actions. Place it in `<ul class="yk21w-attachment-list">`.
 * `<li yk21wAttachment name="report.pdf" [size]="2400000" state="done" downloadable (remove)="drop()"></li>`
 * Needs folders: icon, core.
 */
@Component({
  selector: 'li[yk21wAttachment]',
  imports: [NgTemplateOutlet, Yk21wIcon],
  template: `<ng-template #actions>
      @if (variant() === 'file') {
        <span class="yk21w-tooltip"><button type="button" class="yk21w-button yk21w-button-icon yk21w-button-sm yk21w-button-tertiary" aria-label="Retry upload" data-yk21w-attachment-action="retry" (click)="retry.emit()"><svg yk21wIcon="refresh"></svg></button><span class="yk21w-tooltip-content" role="tooltip">Retry upload</span></span>
        @if (downloadable() && state() === 'done') {
          <span class="yk21w-tooltip"><button type="button" class="yk21w-button yk21w-button-icon yk21w-button-sm yk21w-button-tertiary" aria-label="Download" (click)="download.emit()"><svg yk21wIcon="download"></svg></button><span class="yk21w-tooltip-content" role="tooltip">Download</span></span>
        }
      }
      <span class="yk21w-tooltip"><button type="button" class="yk21w-button yk21w-button-icon yk21w-button-sm yk21w-button-tertiary" [attr.aria-label]="removeLabel()" data-yk21w-attachment-action="remove" (click)="remove.emit()"><svg yk21wIcon="trash"></svg></button><span class="yk21w-tooltip-content" role="tooltip">{{ removeLabel() }}</span></span>
    </ng-template>
    <ng-template #body>
      <div class="yk21w-attachment-body">
        <span class="yk21w-attachment-name">{{ name() }}</span>
        <span class="yk21w-attachment-meta"><span>{{ sizeText() }}</span><span>{{ status() }}</span></span>
        @if (variant() === 'file') {<progress class="yk21w-progress" max="100" [value]="progress()" aria-label="Upload progress"></progress>}
      </div>
    </ng-template>
    <span class="yk21w-attachment-media">
      @if (src()) {<img alt="" [src]="src()" />} @else {<svg [yk21wIcon]="variant() === 'image' ? 'image' : 'file'" [size]="variant() === 'image' ? 'lg' : undefined"></svg>}
    </span>
    @if (variant() === 'image') {
      <div class="yk21w-attachment-row"><ng-container *ngTemplateOutlet="body" /><ng-container *ngTemplateOutlet="actions" /></div>
    } @else {
      <ng-container *ngTemplateOutlet="body" />
      <div class="yk21w-attachment-actions"><ng-container *ngTemplateOutlet="actions" /></div>
    }`,
  host: { class: 'yk21w-attachment', '[class.yk21w-attachment-image]': "variant() === 'image'", '[attr.data-state]': 'state()' },
})
export class Yk21wAttachment {
  readonly name = input.required<string>();
  /** Size in bytes. */
  readonly size = input(0);
  readonly state = input<AttachmentState>('done');
  /** Upload progress from 0 to 100. */
  readonly progress = input(0);
  /** Shown when the upload failed. */
  readonly message = input('Upload failed');
  readonly variant = input<'file' | 'image'>('file');
  /** Image preview URL. */
  readonly src = input<string | undefined>(undefined);
  readonly downloadable = input(false, { transform: booleanAttribute });
  readonly retry = output<void>();
  readonly remove = output<void>();
  readonly download = output<void>();

  protected readonly sizeText = computed(() => fileSize(this.size()));
  protected readonly removeLabel = computed(() => (this.variant() === 'image' ? 'Remove image' : 'Remove file'));
  protected readonly status = computed(() => {
    if (this.state() === 'failed') return this.message();
    if (this.state() === 'uploading') return `${Math.round(this.progress())}%`;
    return fileKind(this.name());
  });
}
