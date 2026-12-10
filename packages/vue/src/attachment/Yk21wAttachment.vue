<script setup lang="ts">
/**
 * A file or image with metadata, upload state and actions. Place it in <ul class="yk21w-attachment-list">.
 * <Yk21wAttachment name="report.pdf" :size="2400000" state="done" downloadable @remove="drop" />
 * Needs folders: icon, core.
 */
import { computed } from 'vue';
import Yk21wIcon from '../icon/Yk21wIcon.vue';
import { fileKind, fileSize } from '../core/core';

const props = withDefaults(
  defineProps<{
    name: string;
    size?: number;
    state?: 'uploading' | 'done' | 'failed';
    progress?: number;
    message?: string;
    variant?: 'file' | 'image';
    src?: string;
    downloadable?: boolean;
  }>(),
  { size: 0, state: 'done', progress: 0, message: 'Upload failed', variant: 'file' }
);
const emit = defineEmits<{ retry: []; remove: []; download: [] }>();
const sizeText = computed(() => fileSize(props.size));
const removeLabel = computed(() => (props.variant === 'image' ? 'Remove image' : 'Remove file'));
const status = computed(() => {
  if (props.state === 'failed') return props.message;
  if (props.state === 'uploading') return `${Math.round(props.progress)}%`;
  return fileKind(props.name);
});
const btn = 'yk21w-button yk21w-button-icon yk21w-button-sm yk21w-button-tertiary';
</script>

<template>
  <li class="yk21w-attachment" :class="{ 'yk21w-attachment-image': variant === 'image' }" :data-state="state">
    <span class="yk21w-attachment-media"
      ><img v-if="src" alt="" :src="src" /><Yk21wIcon v-else :name="variant === 'image' ? 'image' : 'file'" :size="variant === 'image' ? 'lg' : undefined"
    /></span>
    <div v-if="variant === 'image'" class="yk21w-attachment-row">
      <div class="yk21w-attachment-body">
        <span class="yk21w-attachment-name">{{ name }}</span>
        <span class="yk21w-attachment-meta"><span>{{ sizeText }}</span><span>{{ status }}</span></span>
      </div>
      <span class="yk21w-tooltip"
        ><button type="button" :class="btn" :aria-label="removeLabel" data-yk21w-attachment-action="remove" @click="emit('remove')"><Yk21wIcon name="trash" /></button
        ><span class="yk21w-tooltip-content" role="tooltip">{{ removeLabel }}</span></span
      >
    </div>
    <div v-else class="yk21w-attachment-body">
      <span class="yk21w-attachment-name">{{ name }}</span>
      <span class="yk21w-attachment-meta"><span>{{ sizeText }}</span><span>{{ status }}</span></span>
      <progress class="yk21w-progress" max="100" :value="progress" aria-label="Upload progress"></progress>
    </div>
    <div v-if="variant === 'file'" class="yk21w-attachment-actions">
      <span class="yk21w-tooltip"
        ><button type="button" :class="btn" aria-label="Retry upload" data-yk21w-attachment-action="retry" @click="emit('retry')"><Yk21wIcon name="refresh" /></button
        ><span class="yk21w-tooltip-content" role="tooltip">Retry upload</span></span
      >
      <span v-if="downloadable && state === 'done'" class="yk21w-tooltip"
        ><button type="button" :class="btn" aria-label="Download" @click="emit('download')"><Yk21wIcon name="download" /></button
        ><span class="yk21w-tooltip-content" role="tooltip">Download</span></span
      >
      <span class="yk21w-tooltip"
        ><button type="button" :class="btn" :aria-label="removeLabel" data-yk21w-attachment-action="remove" @click="emit('remove')"><Yk21wIcon name="trash" /></button
        ><span class="yk21w-tooltip-content" role="tooltip">{{ removeLabel }}</span></span
      >
    </div>
  </li>
</template>
