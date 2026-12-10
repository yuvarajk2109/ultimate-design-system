<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { Yk21wCommand, Yk21wIcon } from 'yk21.web/vue';
import { Showcase, sectionPages } from '../showcase';
const router = useRouter();
const palette = ref<InstanceType<typeof Yk21wCommand>>();
const items = Showcase.sections.flatMap((s) =>
  sectionPages(s.id).map((p) => ({ value: p.id, label: p.title, group: s.title, icon: p.icon || 'layout', hint: p.kind, keywords: p.keywords }))
);
</script>

<template>
  <DemoBlock block="default"><h2>Palette</h2><div class="sc-preview">
    <button class="yk21w-button yk21w-button-secondary" @click="palette?.open()"><Yk21wIcon name="search" />Open the showcase palette</button>
    <span class="yk21w-kbd-combo"><kbd class="yk21w-kbd">Ctrl</kbd><kbd class="yk21w-kbd">K</kbd></span>
    <Yk21wCommand ref="palette" label="Go to page" placeholder="Go to a token, component or layout" shortcut="k" :items="items" @command="(id) => router.push(`/${id}`)" />
  </div></DemoBlock>
</template>
