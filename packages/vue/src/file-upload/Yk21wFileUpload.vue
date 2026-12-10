<script setup lang="ts">
/**
 * Drop zone and file picker that lists files as Attachments. Report progress back with progress(), done() and fail().
 * <Yk21wFileUpload ref="up" accept="image/*,.pdf" multiple :max-size="5242880" @added="upload" />
 * Needs folders: attachment, icon, core.
 */
import { computed, ref } from 'vue';
import Yk21wIcon from '../icon/Yk21wIcon.vue';
import Yk21wAttachment from '../attachment/Yk21wAttachment.vue';
import { fileAccepted, fileSize } from '../core/core';
import type { UploadItem } from './upload';

const props = withDefaults(defineProps<{ accept?: string; multiple?: boolean; maxSize?: number; hint?: string; disabled?: boolean }>(), {
  accept: '',
  maxSize: 0,
  hint: '',
});
const emit = defineEmits<{ added: [UploadItem[]]; retry: [UploadItem]; removed: [UploadItem] }>();
const items = ref<UploadItem[]>([]);
const dragging = ref(false);
const hintText = computed(() => props.hint || (props.maxSize ? `Up to ${fileSize(props.maxSize)}` : ''));
let next = 1;

function patch(id: number, change: Partial<UploadItem>) {
  items.value = items.value.map((i) => (i.id === id ? { ...i, ...change } : i));
}
const progress = (id: number, pct: number) => patch(id, { state: 'uploading', progress: pct });
const done = (id: number) => patch(id, { state: 'done', progress: 100 });
const fail = (id: number, message = 'Upload failed') => patch(id, { state: 'failed', message });

function removeItem(id: number) {
  const it = items.value.find((i) => i.id === id);
  items.value = items.value.filter((i) => i.id !== id);
  if (it) emit('removed', it);
}

function over(e: DragEvent) {
  if (props.disabled) return;
  e.preventDefault();
  dragging.value = true;
}

function leave(e: DragEvent) {
  if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node)) dragging.value = false;
}

function handle(list: FileList) {
  let files: File[] = [];
  const rejected: UploadItem[] = [];
  for (const f of Array.from(list)) {
    const reason = !fileAccepted(props.accept, f) ? 'This file type is not accepted' : props.maxSize && f.size > props.maxSize ? `Larger than ${fileSize(props.maxSize)}` : '';
    if (reason) rejected.push({ id: next++, file: f, state: 'failed', progress: 0, message: reason });
    else files.push(f);
  }
  if (!props.multiple) files = files.slice(0, 1);
  const fresh: UploadItem[] = files.map((file) => ({ id: next++, file, state: 'uploading', progress: 0, message: '' }));
  items.value = [...(props.multiple ? items.value : []), ...fresh, ...rejected];
  if (fresh.length) emit('added', fresh);
}

function drop(e: DragEvent) {
  e.preventDefault();
  dragging.value = false;
  if (!props.disabled && e.dataTransfer) handle(e.dataTransfer.files);
}

function picked(e: Event) {
  const input = e.target as HTMLInputElement;
  if (input.files) handle(input.files);
  input.value = '';
}

defineExpose({ items, progress, done, fail, removeItem });
</script>

<template>
  <div class="yk21w-upload">
    <label class="yk21w-dropzone" :data-dragover="dragging ? '' : undefined" @dragenter="over" @dragover="over" @dragleave="leave" @drop="drop">
      <input type="file" :multiple="multiple" :accept="accept" :disabled="disabled" @change="picked" />
      <span class="yk21w-dropzone-icon"><Yk21wIcon name="upload" size="lg" /></span>
      <span class="yk21w-dropzone-title">Drop files here or <u>browse</u></span>
      <span class="yk21w-dropzone-hint">{{ hintText }}</span>
    </label>
    <ul class="yk21w-attachment-list" aria-live="polite">
      <Yk21wAttachment
        v-for="it in items"
        :key="it.id"
        :name="it.file.name"
        :size="it.file.size"
        :state="it.state"
        :progress="it.progress"
        :message="it.message"
        @retry="emit('retry', it)"
        @remove="removeItem(it.id)"
      />
    </ul>
  </div>
</template>
