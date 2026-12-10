<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { Yk21wMenu, Yk21wMenuItem, Yk21wMenubar, vYk21wMenubarTrigger } from 'yk21.web-vue';
const menus = [
  { title: 'File', items: ['New file', 'Open', 'Save', 'Export'] },
  { title: 'Edit', items: ['Undo', 'Redo', 'Cut', 'Copy', 'Paste'] },
  { title: 'View', items: ['Zoom in', 'Zoom out', 'Full screen'] },
];
type Menu = InstanceType<typeof Yk21wMenu>;
const refs: Menu[] = [];
</script>

<template>
  <DemoBlock block="default"><h2>Desktop Menus</h2><div class="sc-preview">
    <Yk21wMenubar label="Editor">
      <div v-for="(m, n) in menus" :key="m.title" class="yk21w-menubar-anchor">
        <button v-yk21w-menubar-trigger="() => refs[n]">{{ m.title }}</button>
        <Yk21wMenu :ref="(el) => (refs[n] = el as Menu)" :label="m.title">
          <Yk21wMenuItem v-for="it in m.items" :key="it">{{ it }}</Yk21wMenuItem>
        </Yk21wMenu>
      </div>
    </Yk21wMenubar>
  </div></DemoBlock>
</template>
