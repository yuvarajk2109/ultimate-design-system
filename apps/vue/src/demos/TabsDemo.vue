<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { Yk21wTabs } from 'yk21.web/vue';
const variants = [
  { id: 'line' as const, title: 'Line' },
  { id: 'contained' as const, title: 'Contained' },
];
const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'files', label: 'Files' },
  { id: 'settings', label: 'Settings' },
  { id: 'archive', label: 'Archive', disabled: true },
];
</script>

<template>
  <DemoBlock v-for="v in variants" :key="v.id" :block="v.id"><h2>{{ v.title }}</h2><div class="sc-preview">
    <Yk21wTabs class="sc-w-full" label="Project" :variant="v.id" :tabs="tabs">
      <template #overview><p>Project summary, owners and recent activity.</p></template>
      <template #files><p>Every file in the project.</p></template>
      <template #settings><p>Permissions and integrations.</p></template>
      <template #archive><p></p></template>
    </Yk21wTabs>
  </div></DemoBlock>
</template>
