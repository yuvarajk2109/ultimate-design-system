<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink, RouterView, useRoute } from 'vue-router';
import { Yk21wIcon, Yk21wIconButton, Yk21wSidebar, store, toast } from 'yk21.web/vue';
import { Showcase, sectionPages } from './showcase';

const route = useRoute();
Showcase.keepDemoLinks(toast);
const side = ref<InstanceType<typeof Yk21wSidebar>>();
const sections = Showcase.sections.map((s) => ({ ...s, pages: sectionPages(s.id) }));
const isDark = () => {
  const t = document.documentElement.getAttribute('data-theme');
  return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
};
const dark = ref(isDark());

function toggleTheme() {
  const next = dark.value ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  store.set('yk21w-showcase-theme', next);
  dark.value = next === 'dark';
}
</script>

<template>
  <div class="yk21w-app">
    <header class="yk21w-header">
      <Yk21wIconButton class="yk21w-header-menu" icon="menu" place="bottom" :label="side?.toggleLabel ?? 'Collapse sidebar'" :expanded="side?.expanded" @click="side?.toggle()" />
      <RouterLink class="yk21w-header-brand" to="/">yk21-web Vue</RouterLink>
      <div class="yk21w-header-actions">
        <Yk21wIconButton :icon="dark ? 'sun' : 'moon'" :label="dark ? 'Switch to light mode' : 'Switch to dark mode'" place="bottom" @click="toggleTheme" />
      </div>
    </header>
    <Yk21wSidebar ref="side" aria-label="Showcase" remember>
      <nav class="yk21w-sidebar-content">
        <div class="yk21w-sidebar-group">
          <span class="yk21w-tooltip yk21w-tooltip-end"
            ><RouterLink class="yk21w-sidebar-item" to="/" :aria-current="route.path === '/' ? 'page' : undefined"><Yk21wIcon name="home" /><span class="yk21w-sidebar-label">Home</span></RouterLink
            ><span class="yk21w-tooltip-content" role="tooltip">Home</span></span
          >
        </div>
        <div v-for="sec in sections" :key="sec.id" class="yk21w-sidebar-group">
          <h2 class="yk21w-sidebar-group-title">{{ sec.title }}</h2>
          <span v-for="p in sec.pages" :key="p.id" class="yk21w-tooltip yk21w-tooltip-end"
            ><RouterLink class="yk21w-sidebar-item" :to="`/${p.id}`" :aria-current="route.params.page === p.id ? 'page' : undefined"
              ><Yk21wIcon :name="p.icon || 'layout'" /><span class="yk21w-sidebar-label">{{ p.title }}</span></RouterLink
            ><span class="yk21w-tooltip-content" role="tooltip">{{ p.title }}</span></span
          >
        </div>
      </nav>
    </Yk21wSidebar>
    <div class="yk21w-app-backdrop"></div>
    <main class="yk21w-app-main" id="sc-main"><RouterView /></main>
  </div>
</template>
