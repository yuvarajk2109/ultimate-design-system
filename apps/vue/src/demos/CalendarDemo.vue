<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { ref } from 'vue';
import { Yk21wCalendar, addDays, formatDate, iso, parseIso, today } from 'yk21.web-vue';
const day = ref('');
const min = iso(today());
const max = iso(addDays(today(), 60));
const rangeText = ref('Only the next 60 days can be chosen.');
const format = (v: string) => formatDate(parseIso(v));
function onRange(p: { value: string } | { start: string; end: string }) {
  if ('start' in p) rangeText.value = p.end ? `${format(p.start)} to ${format(p.end)}` : 'Now choose the end date';
}
</script>

<template>
  <DemoBlock block="single"><h2>Single Date</h2><div class="sc-preview">
    <Yk21wCalendar bordered v-model="day" />
    <p class="yk21w-muted">{{ day ? format(day) : 'No date chosen' }}</p>
  </div></DemoBlock>
  <DemoBlock block="range"><h2>Range With Limits</h2><div class="sc-preview">
    <Yk21wCalendar bordered mode="range" :min="min" :max="max" @picked="onRange" />
    <p class="yk21w-muted">{{ rangeText }}</p>
  </div></DemoBlock>
</template>
