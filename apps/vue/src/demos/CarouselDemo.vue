<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { Yk21wCarousel } from 'yk21.web-vue';
const highlights = [
  { color: 'data-1', title: 'Plan' },
  { color: 'data-7', title: 'Design' },
  { color: 'data-3', title: 'Build' },
  { color: 'data-2', title: 'Ship' },
];
const projects = [1, 2, 3, 4, 5, 6];
</script>

<template>
  <DemoBlock block="default"><h2>Swipe, Buttons and Autoplay</h2><div class="sc-preview sc-preview-plain">
    <Yk21wCarousel class="sc-w-full" label="Highlights" :autoplay="5000" loop>
      <div v-for="s in highlights" :key="s.title" class="yk21w-carousel-slide"><div class="demo-slide" :style="{ background: `var(--yk21w-${s.color})` }">{{ s.title }}</div></div>
    </Yk21wCarousel>
  </div></DemoBlock>
  <DemoBlock block="multi"><h2>Several per View</h2><div class="sc-preview sc-preview-plain">
    <Yk21wCarousel class="yk21w-carousel-multi sc-w-full" label="Projects">
      <div v-for="n in projects" :key="n" class="yk21w-carousel-slide"><div class="demo-slide" :style="{ background: `var(--yk21w-data-${n})` }">Project {{ n }}</div></div>
    </Yk21wCarousel>
  </div></DemoBlock>
</template>

<style scoped>
.demo-slide {
  display: grid;
  place-items: center;
  aspect-ratio: 16 / 7;
  min-height: 160px;
  color: var(--yk21w-on-primary);
  font-family: var(--yk21w-font-heading);
  font-size: var(--yk21w-text-2xl);
  line-height: var(--yk21w-leading-2xl);
}
</style>
