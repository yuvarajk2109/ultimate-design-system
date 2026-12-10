<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { Yk21wAttachment } from 'yk21.web-vue';
const images = ['data-1', 'data-3', 'data-7'];
</script>

<template>
  <DemoBlock block="states"><h2>Upload States</h2><div class="sc-preview sc-preview-plain"><ul class="yk21w-attachment-list sc-w-full">
    <Yk21wAttachment name="quarterly-report.pdf" :size="2516582" state="done" downloadable />
    <Yk21wAttachment name="brand-guidelines.zip" :size="18874368" state="uploading" :progress="64" />
    <Yk21wAttachment name="holiday-video.mov" :size="1288490188" state="failed" message="Larger than 500 MB" />
  </ul></div></DemoBlock>
  <DemoBlock block="image"><h2>Image</h2><div class="sc-preview sc-preview-plain"><ul class="yk21w-attachment-list sc-w-full">
    <Yk21wAttachment v-for="(c, n) in images" :key="c" class="demo-fill" variant="image" :name="`photo-${n + 1}.jpg`" :size="(n + 2.1) * 1048576" :style="{ '--demo-fill': `var(--yk21w-${c})` }" />
  </ul></div></DemoBlock>
</template>

<style scoped>
.demo-fill :deep(.yk21w-attachment-media) {
  background: var(--demo-fill);
  color: var(--yk21w-on-primary);
}
</style>
