<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { ref } from 'vue';
import { Yk21wIcon, Yk21wIconButton, Yk21wSidebar } from 'yk21.web-vue';
const side = ref<InstanceType<typeof Yk21wSidebar>>();
const items = [
  { icon: 'home', label: 'Dashboard' },
  { icon: 'folder', label: 'Projects' },
  { icon: 'user', label: 'Team' },
  { icon: 'settings', label: 'Settings' },
];
</script>

<template>
  <DemoBlock block="collapse"><h2>Collapse and Off Canvas</h2><div class="sc-preview sc-preview-plain sc-preview-stack">
    <p class="yk21w-muted yk21w-text-xs">The menu button in the header collapses the sidebar into a rail. Drag the frame below 768px and the same button opens it as a panel.</p>
    <div class="sc-frame"><div class="yk21w-app">
      <header class="yk21w-header">
        <Yk21wIconButton class="yk21w-header-menu" icon="menu" place="bottom" :label="side?.toggleLabel ?? 'Collapse sidebar'" :expanded="side?.expanded" @click="side?.toggle()" />
        <a class="yk21w-header-brand" href="#">Acme</a>
        <nav class="yk21w-header-nav"><a class="yk21w-header-link" href="#" aria-current="page">Overview</a><a class="yk21w-header-link" href="#">Reports</a><a class="yk21w-header-link" href="#">Billing</a></nav>
        <div class="yk21w-header-actions"><Yk21wIconButton icon="bell" label="Notifications" place="bottom" /></div>
      </header>
      <Yk21wSidebar ref="side" aria-label="Demo navigation"><nav class="yk21w-sidebar-content"><div class="yk21w-sidebar-group">
        <span v-for="(n, k) in items" :key="n.label" class="yk21w-tooltip yk21w-tooltip-end"
          ><a class="yk21w-sidebar-item" href="#" :aria-current="k === 0 ? 'page' : undefined" @click.prevent><Yk21wIcon :name="n.icon" /><span class="yk21w-sidebar-label">{{ n.label }}</span></a
          ><span class="yk21w-tooltip-content" role="tooltip">{{ n.label }}</span></span
        >
      </div></nav></Yk21wSidebar>
      <div class="yk21w-app-backdrop"></div>
      <main class="yk21w-app-main"><div class="yk21w-page"><div class="yk21w-grid"><div class="sc-box">Content</div><div class="sc-box">Content</div><div class="sc-box">Content</div></div></div></main>
    </div></div>
  </div></DemoBlock>
</template>
