<script setup lang="ts">
/**
 * Month grid for a date or a range, with full keyboard support. Dates are ISO strings (yyyy-mm-dd).
 * <Yk21wCalendar v-model="due" /> or <Yk21wCalendar mode="range" v-model:start="from" v-model:end="to" />
 * Needs folders: icon-button, icon, core.
 */
import { computed, nextTick, ref } from 'vue';
import Yk21wIconButton from '../icon-button/Yk21wIconButton.vue';
import { addMonths, dayForKey, iso, monthGrid, parseIso, today, uid } from '../core/core';

export type CalendarPick = { value: string } | { start: string; end: string };

const props = withDefaults(defineProps<{ mode?: 'single' | 'range'; min?: string; max?: string; weekStart?: 0 | 1; bordered?: boolean }>(), {
  mode: 'single',
  min: '',
  max: '',
  weekStart: 1,
});
const value = defineModel<string>({ default: '' });
const start = defineModel<string>('start', { default: '' });
const end = defineModel<string>('end', { default: '' });
const emit = defineEmits<{ picked: [CalendarPick] }>();

const base = uid('yk21w-cal');
const root = ref<HTMLElement>();
const focusDate = ref<Date | null>(null);
const range = computed(() => props.mode === 'range');
const anchor = computed(() => parseIso(range.value ? start.value : value.value));
const focused = computed(() => focusDate.value || anchor.value || today());
const focusIso = computed(() => iso(focused.value));
const grid = computed(() =>
  monthGrid({
    view: focused.value,
    weekStart: props.weekStart,
    range: range.value,
    start: anchor.value,
    end: range.value ? parseIso(end.value) : null,
    min: parseIso(props.min),
    max: parseIso(props.max),
  })
);

function show(date: string | Date) {
  focusDate.value = typeof date === 'string' ? parseIso(date) : date;
}

function focus() {
  root.value?.querySelector<HTMLElement>('.yk21w-day[tabindex="0"]')?.focus();
}

function moveMonth(n: number) {
  const f = focused.value;
  focusDate.value = addMonths(new Date(f.getFullYear(), f.getMonth(), 1), n);
}

function choose(d: Date) {
  if (range.value) {
    const s = parseIso(start.value);
    if (!s || end.value || d < s) {
      start.value = iso(d);
      end.value = '';
    } else end.value = iso(d);
    emit('picked', { start: start.value, end: end.value });
  } else {
    value.value = iso(d);
    emit('picked', { value: value.value });
  }
  focusDate.value = d;
  nextTick(focus);
}

function onKey(e: KeyboardEvent, d: Date) {
  const next = dayForKey(d, e.key, e.shiftKey, props.weekStart);
  if (!next) return;
  e.preventDefault();
  focusDate.value = next;
  nextTick(focus);
}

defineExpose({ show, focus });
</script>

<template>
  <div ref="root" class="yk21w-calendar" :class="{ 'yk21w-calendar-bordered': bordered }">
    <div class="yk21w-calendar-header">
      <Yk21wIconButton icon="chevron-left" label="Previous month" @click="moveMonth(-1)" />
      <p class="yk21w-calendar-title" :id="`${base}-title`" aria-live="polite">{{ grid.title }}</p>
      <Yk21wIconButton icon="chevron-right" label="Next month" @click="moveMonth(1)" />
    </div>
    <table class="yk21w-calendar-grid" role="grid" :aria-labelledby="`${base}-title`">
      <thead>
        <tr><th v-for="w in grid.weekdays" :key="w.abbr" scope="col" :abbr="w.abbr">{{ w.short }}</th></tr>
      </thead>
      <tbody>
        <tr v-for="(week, r) in grid.weeks" :key="r">
          <td v-for="d in week" :key="d.iso">
            <button
              type="button"
              class="yk21w-day"
              :data-date="d.iso"
              :tabindex="d.iso === focusIso ? 0 : -1"
              :aria-label="d.label"
              :aria-selected="d.selected ? 'true' : undefined"
              :data-range-start="d.rangeStart ? '' : undefined"
              :data-range-end="d.rangeEnd ? '' : undefined"
              :data-in-range="d.inRange ? '' : undefined"
              :data-today="d.today ? '' : undefined"
              :aria-current="d.today ? 'date' : undefined"
              :data-outside="d.outside ? '' : undefined"
              :disabled="d.disabled"
              @click="choose(d.date)"
              @keydown="onKey($event, d.date)"
            >{{ d.day }}</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
