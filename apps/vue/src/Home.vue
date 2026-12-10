<script setup lang="ts">
import { computed, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { Yk21wIcon } from 'yk21.web/vue';
import { Showcase, sectionPages } from './showcase';
import { DEMOS } from './demos/registry';

const query = ref('');
const filtered = computed(() => {
  const words = query.value.toLowerCase().split(/\s+/).filter(Boolean);
  return Showcase.sections
    .map((s) => ({
      ...s,
      pages: sectionPages(s.id).filter((p) => words.every((w) => `${p.title} ${p.keywords || ''} ${p.kind || ''}`.toLowerCase().includes(w))),
    }))
    .filter((s) => s.pages.length);
});
</script>

<template>
  <div class="yk21w-page yk21w-page-wide sc-page">
    <h1>yk21-web Vue</h1>
    <div class="yk21w-input-group sc-home-search">
      <Yk21wIcon name="search" />
      <input v-model="query" class="yk21w-input yk21w-input-lg" type="search" placeholder="Search tokens, components and layouts" aria-label="Search" autocomplete="off" />
    </div>
    <section v-for="sec in filtered" :key="sec.id" class="sc-block">
      <h2>{{ sec.title }}</h2>
      <div class="yk21w-grid yk21w-grid-sm">
        <RouterLink v-for="p in sec.pages" :key="p.id" class="yk21w-card yk21w-card-interactive sc-home-card" :to="`/${p.id}`">
          <span class="sc-home-card-icon"><Yk21wIcon :name="p.icon || 'layout'" /></span>
          <span class="sc-home-card-title">{{ p.title }}</span>
          <span class="yk21w-text-xs yk21w-muted">{{ DEMOS[p.id] ? 'Vue component' : p.kind || 'Tokens' }}</span>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
