<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { ref } from 'vue';
import { Yk21wMenu, vYk21wContextMenu } from 'yk21.web/vue';
import MenuItems from './MenuItems.vue';
const menu = ref();
</script>

<template>
  <DemoBlock block="default"><h2>Right Click</h2><div class="sc-preview">
    <div class="yk21w-context-area sc-w-full" v-yk21w-context-menu="() => menu">Right click anywhere in this area</div>
    <Yk21wMenu ref="menu" label="Actions"><MenuItems /></Yk21wMenu>
  </div></DemoBlock>
</template>
