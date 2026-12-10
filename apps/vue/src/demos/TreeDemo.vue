<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { ref } from 'vue';
import { Yk21wTree, type TreeNode } from 'yk21.web-vue';
const selected = ref(['index.css']);
const files: TreeNode[] = [
  {
    id: 'packages',
    label: 'packages',
    expanded: true,
    children: [
      {
        id: 'css',
        label: 'css',
        expanded: true,
        children: [
          { id: 'index.css', label: 'index.css' },
          { id: 'tokens', label: 'tokens', children: [{ id: 'palette.css', label: 'palette.css' }, { id: 'semantic.css', label: 'semantic.css' }] },
        ],
      },
      { id: 'icons', label: 'icons', children: [{ id: 'sprite.svg', label: 'sprite.svg' }] },
    ],
  },
  { id: 'readme', label: 'README.md' },
];
</script>

<template>
  <DemoBlock block="files"><h2>File Explorer</h2><div class="sc-preview">
    <Yk21wTree class="sc-max-sm" label="Project files" :nodes="files" v-model="selected" />
    <p class="yk21w-muted yk21w-text-xs">Use the arrow keys to move, open and close folders.</p>
  </div></DemoBlock>
</template>
