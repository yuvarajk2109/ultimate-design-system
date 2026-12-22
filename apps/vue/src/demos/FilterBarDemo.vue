<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { computed, ref } from 'vue';
import { Yk21wFilterBar, type FilterChoice } from 'yk21.web/vue';
const filters: FilterChoice[] = [
  { key: 'status', label: 'Status', options: ['Paid', 'Pending', 'Refunded'] },
  { key: 'region', label: 'Region', options: ['North', 'South'] },
];
const orders = [
  { id: '10482', customer: 'Asha Verma', status: 'Paid', region: 'North' },
  { id: '10483', customer: 'Tom Reid', status: 'Pending', region: 'South' },
  { id: '10484', customer: 'Lena Fox', status: 'Paid', region: 'South' },
  { id: '10485', customer: 'Omar Aziz', status: 'Refunded', region: 'North' },
  { id: '10486', customer: 'Mia Chen', status: 'Pending', region: 'North' },
];
const search = ref('');
const values = ref<Record<string, string>>({});
const found = computed(() => {
  const { status, region } = values.value;
  const text = search.value.trim().toLowerCase();
  return orders.filter((o) => (!status || o.status === status) && (!region || o.region === region) && Object.values(o).join(' ').toLowerCase().includes(text));
});
const count = computed(() => `${found.value.length} ${found.value.length === 1 ? 'order' : 'orders'}`);
</script>

<template>
  <DemoBlock block="default"><h2>Search, Filters and Reset</h2><div class="sc-preview sc-preview-stack">
    <Yk21wFilterBar search-label="Search orders" :filters="filters" v-model:search="search" v-model:values="values" :count="count" />
    <ul class="yk21w-grid" style="margin: 0; padding: 0; list-style: none">
      <li v-for="o in found" :key="o.id" class="yk21w-card"><div class="yk21w-card-content"><p class="yk21w-strong">{{ o.customer }}</p><p class="yk21w-muted">{{ o.id }}</p><p class="yk21w-muted">{{ o.status }}, {{ o.region }}</p></div></li>
    </ul>
  </div></DemoBlock>
</template>
