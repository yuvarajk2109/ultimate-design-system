import { booleanAttribute, Component, computed, input, output, signal } from '@angular/core';
import { Yk21wIcon } from '../icon/icon';
import { AttachmentState, Yk21wAttachment } from '../attachment/attachment';
import { fileAccepted, fileSize } from '../core/core';

export interface UploadItem {
  id: number;
  file: File;
  state: AttachmentState;
  progress: number;
  message: string;
}

/**
 * Drop zone and file picker that lists files as Attachments. Report progress back with progress(), done() and fail().
 * `<div yk21wFileUpload accept="image/*,.pdf" multiple [maxSize]="5242880" (added)="upload($event)"></div>`
 * Needs folders: attachment, icon, core.
 */
@Component({
  selector: 'div[yk21wFileUpload]',
  imports: [Yk21wIcon, Yk21wAttachment],
  template: `<label class="yk21w-dropzone" [attr.data-dragover]="dragging() ? '' : null" (dragenter)="over($event)" (dragover)="over($event)" (dragleave)="leave($event)" (drop)="drop($event)">
      <input type="file" [multiple]="multiple()" [accept]="accept()" [disabled]="disabled()" (change)="picked($event)" />
      <span class="yk21w-dropzone-icon"><svg yk21wIcon="upload" size="lg"></svg></span>
      <span class="yk21w-dropzone-title">Drop files here or <u>browse</u></span>
      <span class="yk21w-dropzone-hint">{{ hintText() }}</span>
    </label>
    <ul class="yk21w-attachment-list" aria-live="polite">
      @for (it of items(); track it.id) {
        <li yk21wAttachment [name]="it.file.name" [size]="it.file.size" [state]="it.state" [progress]="it.progress" [message]="it.message" (retry)="retry.emit(it)" (remove)="removeItem(it.id)"></li>
      }
    </ul>`,
  host: { class: 'yk21w-upload' },
})
export class Yk21wFileUpload {
  readonly accept = input('');
  readonly multiple = input(false, { transform: booleanAttribute });
  /** Largest accepted file in bytes; 0 for no limit. */
  readonly maxSize = input(0);
  readonly hint = input('');
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Accepted files, already listed as uploading. */
  readonly added = output<UploadItem[]>();
  readonly retry = output<UploadItem>();
  readonly removed = output<UploadItem>();

  readonly items = signal<UploadItem[]>([]);
  protected readonly dragging = signal(false);
  protected readonly hintText = computed(() => this.hint() || (this.maxSize() ? `Up to ${fileSize(this.maxSize())}` : ''));
  private next = 1;

  progress(id: number, pct: number): void {
    this.patch(id, { state: 'uploading', progress: pct });
  }

  done(id: number): void {
    this.patch(id, { state: 'done', progress: 100 });
  }

  fail(id: number, message = 'Upload failed'): void {
    this.patch(id, { state: 'failed', message });
  }

  removeItem(id: number): void {
    const it = this.items().find((i) => i.id === id);
    this.items.update((list) => list.filter((i) => i.id !== id));
    if (it) this.removed.emit(it);
  }

  private patch(id: number, change: Partial<UploadItem>): void {
    this.items.update((list) => list.map((i) => (i.id === id ? { ...i, ...change } : i)));
  }

  protected over(e: DragEvent): void {
    if (this.disabled()) return;
    e.preventDefault();
    this.dragging.set(true);
  }

  protected leave(e: DragEvent): void {
    if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node)) this.dragging.set(false);
  }

  protected drop(e: DragEvent): void {
    e.preventDefault();
    this.dragging.set(false);
    if (!this.disabled() && e.dataTransfer) this.handle(e.dataTransfer.files);
  }

  protected picked(e: Event): void {
    const input = e.target as HTMLInputElement;
    if (input.files) this.handle(input.files);
    input.value = '';
  }

  private handle(list: FileList): void {
    let files: File[] = [];
    const rejected: UploadItem[] = [];
    for (const f of Array.from(list)) {
      const reason = !fileAccepted(this.accept(), f) ? 'This file type is not accepted' : this.maxSize() && f.size > this.maxSize() ? `Larger than ${fileSize(this.maxSize())}` : '';
      if (reason) rejected.push({ id: this.next++, file: f, state: 'failed', progress: 0, message: reason });
      else files.push(f);
    }
    if (!this.multiple()) files = files.slice(0, 1);
    const fresh = files.map((file) => ({ id: this.next++, file, state: 'uploading' as const, progress: 0, message: '' }));
    this.items.update((cur) => [...(this.multiple() ? cur : []), ...fresh, ...rejected]);
    if (fresh.length) this.added.emit(fresh);
  }
}
