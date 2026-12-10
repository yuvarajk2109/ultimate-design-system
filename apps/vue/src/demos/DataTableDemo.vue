<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { Yk21wDataTable, Yk21wIcon, type DataColumn } from 'yk21.web/vue';
const teams = ['Design', 'Engineering', 'Research', 'Support'];
const statuses = ['Active', 'Away', 'Offline'];
const filters = [
  { key: 'team', label: 'Team', options: teams },
  { key: 'status', label: 'Status', options: statuses },
];
const columns: DataColumn[] = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'team', label: 'Team', sortable: true },
  { key: 'status', label: 'Status' },
  { key: 'commits', label: 'Commits', sortable: true, align: 'end' },
  { key: 'joined', label: 'Joined', sortable: true, align: 'end' },
];
const first = ['Ada', 'Grace', 'Katherine', 'Margaret', 'Alan', 'Hedy', 'Radia', 'Barbara', 'Frances', 'Dorothy', 'Edsger', 'Donald'];
const last = ['Lovelace', 'Hopper', 'Johnson', 'Hamilton', 'Turing', 'Lamarr', 'Perlman', 'Liskov', 'Allen', 'Vaughan', 'Dijkstra', 'Knuth'];
const rows = Array.from({ length: 57 }, (_, n) => ({
  name: `${first[n % 12]} ${last[(n * 5) % 12]}`,
  team: teams[n % 4],
  status: statuses[(n * 7) % 3],
  commits: ((n * 137) % 2400) + 12,
  joined: 2018 + (n % 8),
}));
const tone = (v: unknown) => (v === 'Active' ? 'success' : v === 'Away' ? 'warning' : '');
</script>

<template>
  <DemoBlock block="default"><h2>Search, Filters, Sorting and Pages</h2><div class="sc-preview sc-preview-plain">
    <Yk21wDataTable class="sc-w-full" :columns="columns" :rows="rows" :filters="filters" selectable search-label="Search people">
      <template #cell-status="{ value }">
        <span class="yk21w-marker-status" :class="tone(value) && `yk21w-${tone(value)}`"><Yk21wIcon :name="tone(value) || 'clock'" />{{ value }}</span>
      </template>
    </Yk21wDataTable>
  </div></DemoBlock>
</template>
