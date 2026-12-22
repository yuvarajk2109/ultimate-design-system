<script setup lang="ts">
/**
 * Search, one dropdown per filter and an icon-only reset button that is on only while something is filtered.
 * It reports what was chosen; the list it belongs to does the filtering.
 * <Yk21wFilterBar :filters="filters" v-model:search="search" v-model:values="values" :count="`${rows.length} orders`" />
 * Needs folders: icon.
 */
import { computed, ref } from 'vue';
import Yk21wIcon from '../icon/Yk21wIcon.vue';
import type { FilterChange, FilterChoice } from './filter-bar';

withDefaults(defineProps<{ filters?: FilterChoice[]; searchLabel?: string; count?: string }>(), {
  filters: () => [],
  searchLabel: 'Search',
  count: '',
});
const search = defineModel<string>('search', { default: '' });
const values = defineModel<Record<string, string>>('values', { default: () => ({}) });
const emit = defineEmits<{ changed: [FilterChange] }>();
const field = ref<HTMLInputElement>();
const filtering = computed(() => !!search.value.trim() || Object.keys(values.value).length > 0);
const val = (e: Event) => (e.target as HTMLInputElement | HTMLSelectElement).value;

function update(nextSearch: string, nextValues: Record<string, string>) {
  search.value = nextSearch;
  values.value = nextValues;
  emit('changed', { search: nextSearch.trim(), values: nextValues });
}

function setValue(key: string, value: string) {
  const next = { ...values.value };
  if (value) next[key] = value;
  else delete next[key];
  update(search.value, next);
}

function reset() {
  update('', {});
  field.value?.focus();
}
defineExpose({ reset });
</script>

<template>
  <div class="yk21w-filter-bar">
    <div class="yk21w-input-group">
      <Yk21wIcon name="search" /><input ref="field" class="yk21w-input" type="search" :placeholder="searchLabel" :aria-label="searchLabel" :value="search" @input="update(val($event), values)" />
    </div>
    <select v-for="f in filters" :key="f.key" class="yk21w-select" :aria-label="f.label" @change="setValue(f.key, val($event))">
      <option value="" :selected="!values[f.key]">{{ f.label }}: all</option>
      <option v-for="o in f.options" :key="o" :selected="values[f.key] === o">{{ o }}</option>
    </select>
    <span class="yk21w-filter-bar-count" aria-live="polite">{{ count }}</span>
    <span class="yk21w-tooltip yk21w-tooltip-start"
      ><button type="button" class="yk21w-button yk21w-button-secondary yk21w-button-icon" aria-label="Reset filters" :disabled="!filtering" @click="reset"><Yk21wIcon name="refresh" /></button
      ><span class="yk21w-tooltip-content" role="tooltip">Reset filters</span></span
    >
  </div>
</template>
