<script setup lang="ts">
/**
 * Page navigation: rows per page and range, go to page, and page numbers (or "page of total" when short).
 * <Yk21wPagination :total="248" v-model:page="page" v-model:page-size="size" />
 * Needs folders: icon-button, icon, core.
 */
import { computed } from 'vue';
import Yk21wIconButton from '../icon-button/Yk21wIconButton.vue';
import { pageList, uid } from '../core/core';

const props = withDefaults(defineProps<{ total: number; pageSizes?: number[]; short?: boolean; label?: string }>(), {
  pageSizes: () => [10, 20, 50],
  label: 'Pagination',
});
const page = defineModel<number>('page', { default: 1 });
const pageSize = defineModel<number>('pageSize', { default: 10 });
const emit = defineEmits<{ changed: [{ page: number; pageSize: number }] }>();

const base = uid('yk21w-pg');
const count = computed(() => Math.max(1, Math.ceil(props.total / pageSize.value)));
const current = computed(() => Math.min(Math.max(1, page.value), count.value));
const pages = computed(() => pageList(current.value, count.value));
const from = computed(() => (props.total ? (current.value - 1) * pageSize.value + 1 : 0));
const to = computed(() => Math.min(props.total, current.value * pageSize.value));

function go(p: number) {
  const next = Math.min(Math.max(1, p), count.value);
  page.value = next;
  emit('changed', { page: next, pageSize: pageSize.value });
}

function setSize(size: number) {
  const first = (current.value - 1) * pageSize.value;
  pageSize.value = size;
  go(Math.floor(first / size) + 1);
}

const target = (e: Event) => e.target as HTMLInputElement;
</script>

<template>
  <nav class="yk21w-pagination" :aria-label="label">
    <div class="yk21w-pagination-info">
      <label
        >Rows per page
        <select class="yk21w-select yk21w-select-sm" @change="setSize(+target($event).value)">
          <option v-for="s in pageSizes" :key="s" :selected="s === pageSize">{{ s }}</option>
        </select>
      </label>
      <span>{{ from }} to {{ to }} of {{ total }}</span>
    </div>
    <div class="yk21w-pagination-goto">
      <label :for="`${base}-go`"
        >Go to page
        <input class="yk21w-input yk21w-input-sm" :id="`${base}-go`" type="number" min="1" :max="count" :value="current" @change="go(+target($event).value || 1)" />
      </label>
    </div>
    <div class="yk21w-pagination-pages">
      <Yk21wIconButton icon="chevron-left" label="Previous page" :disabled="current === 1" @click="go(current - 1)" />
      <span v-if="short" class="yk21w-pagination-count" aria-live="polite">{{ current }} of {{ count }}</span>
      <template v-else v-for="(p, n) in pages" :key="n">
        <button v-if="p" type="button" class="yk21w-pagination-page" :aria-current="p === current ? 'page' : undefined" :aria-label="`Page ${p}`" @click="go(p)">{{ p }}</button>
        <span v-else class="yk21w-pagination-gap" aria-hidden="true">...</span>
      </template>
      <Yk21wIconButton icon="chevron-right" label="Next page" :disabled="current === count" @click="go(current + 1)" />
    </div>
  </nav>
</template>
