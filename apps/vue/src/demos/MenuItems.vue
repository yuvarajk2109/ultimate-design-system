<script setup lang="ts">
/** The shared item set of the menu demos. */
import { ref } from 'vue';
import { Yk21wIcon, Yk21wMenuItem } from 'yk21.web-vue';
const grid = ref(true);
const rulers = ref(false);
</script>

<template>
  <Yk21wMenuItem><Yk21wIcon name="edit" />Rename<span class="yk21w-menu-shortcut">F2</span></Yk21wMenuItem>
  <Yk21wMenuItem><Yk21wIcon name="copy" />Duplicate<span class="yk21w-menu-shortcut">Ctrl D</span></Yk21wMenuItem>
  <Yk21wMenuItem disabled><Yk21wIcon name="lock" />Lock</Yk21wMenuItem>
  <hr class="yk21w-menu-separator" />
  <p class="yk21w-menu-label">View</p>
  <Yk21wMenuItem type="checkbox" v-model:checked="grid">Show grid</Yk21wMenuItem>
  <Yk21wMenuItem type="checkbox" v-model:checked="rulers">Show rulers</Yk21wMenuItem>
  <hr class="yk21w-menu-separator" />
  <Yk21wMenuItem tone="error"><Yk21wIcon name="trash" />Delete</Yk21wMenuItem>
</template>
