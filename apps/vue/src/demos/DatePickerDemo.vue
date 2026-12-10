<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { ref } from 'vue';
import { Yk21wDatePicker } from 'yk21.web/vue';
const due = ref('');
const from = ref('');
const to = ref('');
</script>

<template>
  <DemoBlock block="single"><h2>Single Date</h2><div class="sc-preview">
    <div class="yk21w-field sc-max-sm"><label class="yk21w-label" for="demo-dp-1">Due date</label><Yk21wDatePicker input-id="demo-dp-1" presets v-model="due" /></div>
  </div></DemoBlock>
  <DemoBlock block="range"><h2>Range With Presets</h2><div class="sc-preview">
    <div class="yk21w-field sc-max-sm"><label class="yk21w-label" for="demo-dp-2">Reporting period</label><Yk21wDatePicker input-id="demo-dp-2" mode="range" presets placeholder="Pick a date range" v-model:start="from" v-model:end="to" /></div>
  </div></DemoBlock>
</template>
