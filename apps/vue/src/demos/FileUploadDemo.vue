<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { ref } from 'vue';
import { Yk21wFileUpload, type UploadItem } from 'yk21.web-vue';
const up = ref<InstanceType<typeof Yk21wFileUpload>>();

/** Pretends to upload; files with "fail" in the name fail halfway. */
function simulate(items: UploadItem[]) {
  items.forEach((it, n) => {
    let pct = 0;
    const fails = it.file.name.toLowerCase().includes('fail');
    const t = setInterval(() => {
      pct += 12 + n * 4;
      if (fails && pct > 50) {
        clearInterval(t);
        up.value?.fail(it.id, 'Connection lost');
      } else if (pct >= 100) {
        clearInterval(t);
        up.value?.done(it.id);
      } else up.value?.progress(it.id, pct);
    }, 240);
  });
}
</script>

<template>
  <DemoBlock block="default"><h2>Drop Zone</h2><div class="sc-preview sc-preview-stack">
    <Yk21wFileUpload ref="up" class="sc-max-md" accept="image/*,.pdf" multiple :max-size="5242880" hint="Images and PDFs up to 5 MB" @added="simulate" />
  </div></DemoBlock>
</template>
