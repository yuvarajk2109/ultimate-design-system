<script setup lang="ts">
/**
 * Panels switched by a row of tabs, with arrow, Home and End keys. Each tab's panel is the slot named by its id.
 * <Yk21wTabs v-model="tab" label="Project" :tabs="[{ id: 'overview', label: 'Overview' }]"><template #overview>...</template></Yk21wTabs>
 * Needs folders: core.
 */
import { computed, ref } from 'vue';
import { uid } from '../core/core';

export interface TabItem {
  id: string;
  label: string;
  disabled?: boolean;
}

const props = withDefaults(defineProps<{ label: string; tabs: TabItem[]; variant?: 'line' | 'contained' }>(), { variant: 'line' });
const selected = defineModel<string>();
const base = uid('yk21w-tabs');
const list = ref<HTMLElement>();

const current = computed(() =>
  selected.value && props.tabs.some((t) => t.id === selected.value) ? selected.value : props.tabs.find((t) => !t.disabled)?.id
);

function select(id: string, focus: boolean) {
  selected.value = id;
  const button = list.value?.querySelector<HTMLElement>(`#${CSS.escape(`${base}-t-${id}`)}`);
  if (focus) button?.focus();
  button?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

function onKey(e: KeyboardEvent) {
  const enabled = props.tabs.filter((t) => !t.disabled);
  const i = enabled.findIndex((t) => t.id === current.value);
  const next = ({ ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: enabled.length - 1 } as Record<string, number>)[e.key];
  if (next === undefined || !enabled.length) return;
  e.preventDefault();
  select(enabled[(next + enabled.length) % enabled.length].id, true);
}
</script>

<template>
  <div class="yk21w-tabs" :class="{ 'yk21w-tabs-contained': variant === 'contained' }">
    <div ref="list" class="yk21w-tab-list" role="tablist" :aria-label="label" @keydown="onKey">
      <button
        v-for="t in tabs"
        :key="t.id"
        type="button"
        class="yk21w-tab"
        role="tab"
        :id="`${base}-t-${t.id}`"
        :aria-controls="`${base}-p-${t.id}`"
        :aria-selected="t.id === current"
        :tabindex="t.id === current ? 0 : -1"
        :disabled="t.disabled"
        @click="select(t.id, false)"
      >{{ t.label }}</button>
    </div>
    <div
      v-for="t in tabs"
      :key="t.id"
      class="yk21w-tab-panel"
      role="tabpanel"
      :id="`${base}-p-${t.id}`"
      :aria-labelledby="`${base}-t-${t.id}`"
      tabindex="0"
      :hidden="t.id !== current"
    ><slot :name="t.id" /></div>
  </div>
</template>
