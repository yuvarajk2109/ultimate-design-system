<script setup lang="ts" generic="Row extends Record<string, unknown>">
/**
 * Table with search, filters, reset, sorting, row selection and pagination over an array of rows.
 * <Yk21wDataTable :columns="cols" :rows="people" :filters="filters" selectable @selection-change="pick">
 *   <template #cell-status="{ value, row }">...</template>
 * </Yk21wDataTable>
 * Needs folders: pagination, icon-button, icon, core.
 */
import { computed, ref, shallowRef } from 'vue';
import Yk21wIcon from '../icon/Yk21wIcon.vue';
import Yk21wPagination from '../pagination/Yk21wPagination.vue';
import type { DataColumn, DataFilter } from './data-table';

const props = withDefaults(
  defineProps<{ columns: DataColumn[]; rows: Row[]; filters?: DataFilter[]; selectable?: boolean; searchLabel?: string; emptyText?: string; pageSizes?: number[] }>(),
  { filters: () => [], searchLabel: 'Search', emptyText: 'No rows match your search or filters.', pageSizes: () => [10, 20, 50] }
);
const emit = defineEmits<{ selectionChange: [Row[]] }>();

const search = ref<HTMLInputElement>();
const query = ref('');
const active = ref<Record<string, string>>({});
const sort = ref<{ key: string; dir: 1 | -1 } | null>(null);
const page = ref(1);
const pageSize = ref(10);
const selected = shallowRef(new Set<Row>());

const filtering = computed(() => !!query.value || Object.values(active.value).some(Boolean));
const filtered = computed(() => {
  const q = query.value.toLowerCase();
  const f = active.value;
  let rows = props.rows.filter((r) => {
    for (const k in f) if (f[k] && String(r[k]) !== f[k]) return false;
    return !q || props.columns.some((c) => String(r[c.key]).toLowerCase().includes(q));
  });
  const s = sort.value;
  if (s) {
    rows = [...rows].sort((a, b) => {
      const x = a[s.key];
      const y = b[s.key];
      return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y))) * s.dir;
    });
  }
  return rows;
});
const pageRows = computed(() => {
  const count = Math.max(1, Math.ceil(filtered.value.length / pageSize.value));
  const p = Math.min(page.value, count);
  return filtered.value.slice((p - 1) * pageSize.value, p * pageSize.value);
});
const allOn = computed(() => pageRows.value.length > 0 && pageRows.value.every((r) => selected.value.has(r)));
const someOn = computed(() => pageRows.value.some((r) => selected.value.has(r)));
const countText = computed(() => {
  const n = filtered.value.length;
  const sel = selected.value.size;
  return `${sel ? `${sel} selected of ` : ''}${n} ${n === 1 ? 'row' : 'rows'}`;
});

const sortOf = (key: string) => (sort.value?.key === key ? (sort.value.dir === 1 ? 'ascending' : 'descending') : 'none');

function sortBy(key: string) {
  const s = sort.value;
  sort.value = s?.key === key ? (s.dir === 1 ? { key, dir: -1 } : null) : { key, dir: 1 };
}

function setFilter(key: string, value: string) {
  active.value = { ...active.value, [key]: value };
  page.value = 1;
}

function setQuery(v: string) {
  query.value = v.trim();
  page.value = 1;
}

function reset() {
  query.value = '';
  active.value = {};
  page.value = 1;
  search.value?.focus();
}

function changeSelection(update: (s: Set<Row>) => void) {
  const next = new Set(selected.value);
  update(next);
  selected.value = next;
  emit(
    'selectionChange',
    props.rows.filter((r) => next.has(r))
  );
}

const toggleRow = (r: Row, on: boolean) => changeSelection((s) => (on ? s.add(r) : s.delete(r)));
const selectPage = (on: boolean) => changeSelection((s) => pageRows.value.forEach((r) => (on ? s.add(r) : s.delete(r))));
const val = (e: Event) => (e.target as HTMLInputElement).value;
const checked = (e: Event) => (e.target as HTMLInputElement).checked;
defineExpose({ reset, filtered });
</script>

<template>
  <div class="yk21w-data-table">
    <div class="yk21w-data-table-toolbar">
      <div class="yk21w-input-group">
        <Yk21wIcon name="search" /><input ref="search" class="yk21w-input" type="search" :placeholder="searchLabel" :aria-label="searchLabel" :value="query" @input="setQuery(val($event))" />
      </div>
      <select v-for="f in filters" :key="f.key" class="yk21w-select" :aria-label="f.label" @change="setFilter(f.key, val($event))">
        <option value="" :selected="!active[f.key]">{{ f.label }}: all</option>
        <option v-for="o in f.options" :key="o" :selected="active[f.key] === o">{{ o }}</option>
      </select>
      <span class="yk21w-data-table-count" aria-live="polite">{{ countText }}</span>
      <span class="yk21w-tooltip yk21w-tooltip-start"
        ><button type="button" class="yk21w-button yk21w-button-secondary yk21w-button-icon" aria-label="Reset search and filters" :disabled="!filtering" @click="reset"><Yk21wIcon name="refresh" /></button
        ><span class="yk21w-tooltip-content" role="tooltip">Reset search and filters</span></span
      >
    </div>
    <div class="yk21w-table-wrap">
      <table class="yk21w-table">
        <thead>
          <tr>
            <th v-if="selectable" scope="col">
              <input type="checkbox" class="yk21w-checkbox" aria-label="Select all rows on this page" :checked="allOn" :indeterminate="!allOn && someOn" @change="selectPage(checked($event))" />
            </th>
            <th v-for="c in columns" :key="c.key" scope="col" :class="{ 'yk21w-num': c.align === 'end' }" :aria-sort="c.sortable ? sortOf(c.key) : undefined">
              <button v-if="c.sortable" type="button" @click="sortBy(c.key)">{{ c.label }}</button><template v-else>{{ c.label }}</template>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(r, n) in pageRows" :key="n" :aria-selected="selected.has(r) ? 'true' : undefined">
            <td v-if="selectable"><input type="checkbox" class="yk21w-checkbox" aria-label="Select row" :checked="selected.has(r)" @change="toggleRow(r, checked($event))" /></td>
            <td v-for="c in columns" :key="c.key" :class="{ 'yk21w-num': c.align === 'end' }">
              <slot :name="`cell-${c.key}`" :value="r[c.key]" :row="r">{{ r[c.key] }}</slot>
            </td>
          </tr>
          <tr v-if="!pageRows.length">
            <td :colspan="columns.length + (selectable ? 1 : 0)">
              <div class="yk21w-empty"><div class="yk21w-empty-icon"><Yk21wIcon name="search" /></div><p>{{ emptyText }}</p></div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <Yk21wPagination label="Table pages" :total="filtered.length" v-model:page="page" v-model:page-size="pageSize" :page-sizes="pageSizes" />
  </div>
</template>
