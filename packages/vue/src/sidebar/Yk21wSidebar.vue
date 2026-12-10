<script setup lang="ts">
/**
 * Side navigation inside .yk21w-app: collapses to a rail when inline, slides in as a panel when the CSS
 * switches it to overlay. Bind a header icon button to it:
 * <Yk21wIconButton icon="menu" :label="side?.toggleLabel" :expanded="side?.expanded" @click="side?.toggle()" />
 * <Yk21wSidebar ref="side" aria-label="Main" remember>...</Yk21wSidebar>
 * Needs folders: core.
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { store } from '../core/core';

const props = defineProps<{ remember?: boolean }>();
const KEY = 'yk21w-sidebar-collapsed';
const el = ref<HTMLElement>();
const collapsed = ref(false);
const opened = ref(false);
const mode = ref<'inline' | 'overlay'>('inline');
let ro: ResizeObserver | undefined;

const expanded = computed(() => (mode.value === 'overlay' ? opened.value : !collapsed.value));
const toggleLabel = computed(() =>
  mode.value === 'overlay' ? (opened.value ? 'Close navigation' : 'Open navigation') : collapsed.value ? 'Expand sidebar' : 'Collapse sidebar'
);

function readMode(): 'inline' | 'overlay' {
  return el.value && getComputedStyle(el.value).getPropertyValue('--yk21w-sidebar-mode').trim() === 'overlay' ? 'overlay' : 'inline';
}

function toggle() {
  mode.value = readMode();
  if (mode.value === 'overlay') opened.value = !opened.value;
  else {
    collapsed.value = !collapsed.value;
    store.set(KEY, collapsed.value ? '1' : '0');
  }
}

function close() {
  opened.value = false;
}

function onClick(e: MouseEvent) {
  if (mode.value === 'overlay' && (e.target as HTMLElement).closest('a[href]')) close();
}

function onDocClick(e: MouseEvent) {
  const backdrop = (e.target as HTMLElement).closest?.('.yk21w-app-backdrop');
  if (backdrop && backdrop.parentElement === el.value?.parentElement) close();
}

function onEscape(e: KeyboardEvent) {
  if (e.key === 'Escape') close();
}

onMounted(() => {
  if (props.remember && store.get(KEY) === '1') collapsed.value = true;
  mode.value = readMode();
  document.addEventListener('click', onDocClick);
  document.addEventListener('keydown', onEscape);
  const app = el.value?.closest('.yk21w-app');
  if (!app) return;
  ro = new ResizeObserver(() => {
    const now = readMode();
    if (now === mode.value) return;
    mode.value = now;
    opened.value = false;
  });
  ro.observe(app);
});
onBeforeUnmount(() => {
  ro?.disconnect();
  document.removeEventListener('click', onDocClick);
  document.removeEventListener('keydown', onEscape);
});

defineExpose({ toggle, close, expanded, toggleLabel });
</script>

<template>
  <aside ref="el" class="yk21w-sidebar" :data-collapsed="collapsed ? '' : undefined" :data-open="opened ? '' : undefined" @click="onClick"><slot /></aside>
</template>
