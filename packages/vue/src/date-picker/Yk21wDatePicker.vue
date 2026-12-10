<script setup lang="ts">
/**
 * Read-only input that opens a popover calendar, with optional presets.
 * <Yk21wDatePicker input-id="due" v-model="due" presets />
 * Needs folders: calendar, icon-button, icon, core.
 */
import { computed, ref } from 'vue';
import Yk21wIcon from '../icon/Yk21wIcon.vue';
import Yk21wCalendar, { type CalendarPick } from '../calendar/Yk21wCalendar.vue';
import { datePresets, formatDate, iso, parseIso, uid } from '../core/core';

const props = withDefaults(
  defineProps<{ mode?: 'single' | 'range'; min?: string; max?: string; presets?: boolean; placeholder?: string; inputId?: string }>(),
  { mode: 'single', min: '', max: '', placeholder: 'Pick a date', inputId: () => uid('yk21w-date') }
);
const value = defineModel<string>({ default: '' });
const start = defineModel<string>('start', { default: '' });
const end = defineModel<string>('end', { default: '' });
const emit = defineEmits<{ picked: [CalendarPick] }>();

const input = ref<HTMLInputElement>();
const panel = ref<HTMLElement>();
const calendar = ref<InstanceType<typeof Yk21wCalendar>>();
const open = ref(false);
const activePreset = ref(-1);
const presetList = computed(() => datePresets(props.mode === 'range'));
const text = computed(() => {
  if (props.mode === 'single') return formatDate(parseIso(value.value));
  const s = formatDate(parseIso(start.value));
  return end.value ? `${s} to ${formatDate(parseIso(end.value))}` : s;
});

function toggle() {
  panel.value?.togglePopover();
}

function onToggle(e: Event) {
  open.value = (e as ToggleEvent).newState === 'open';
  if (open.value) calendar.value?.focus();
}

function onInputKey(e: KeyboardEvent) {
  if (e.key !== 'ArrowDown' && e.key !== 'Enter') return;
  e.preventDefault();
  panel.value?.showPopover();
}

function finish(pick: CalendarPick) {
  emit('picked', pick);
  if ('value' in pick || pick.end) {
    panel.value?.hidePopover();
    input.value?.focus();
  }
}

function applyPreset(n: number) {
  const p = presetList.value[n];
  activePreset.value = n;
  if (props.mode === 'range') {
    start.value = iso(p.start);
    end.value = iso(p.end || p.start);
  } else value.value = iso(p.start);
  calendar.value?.show(p.start);
  finish(props.mode === 'range' ? { start: start.value, end: end.value } : { value: value.value });
}

function onPicked(pick: CalendarPick) {
  activePreset.value = -1;
  finish(pick);
}
</script>

<template>
  <div class="yk21w-date-picker">
    <div class="yk21w-popover-anchor">
      <div class="yk21w-input-group" @click="toggle">
        <Yk21wIcon name="calendar" />
        <input ref="input" class="yk21w-input" :id="inputId" readonly :placeholder="placeholder" :value="text" aria-haspopup="dialog" :aria-expanded="open" @keydown="onInputKey" />
      </div>
      <div ref="panel" class="yk21w-popover yk21w-date-panel" popover role="dialog" :aria-label="mode === 'range' ? 'Choose dates' : 'Choose a date'" @toggle="onToggle">
        <div class="yk21w-date-panel-body">
          <div v-if="presets" class="yk21w-date-presets" role="group" aria-label="Presets">
            <button v-for="(p, n) in presetList" :key="p.label" type="button" :aria-pressed="activePreset === n" @click="applyPreset(n)">{{ p.label }}</button>
          </div>
          <Yk21wCalendar ref="calendar" :mode="mode" :min="min" :max="max" v-model="value" v-model:start="start" v-model:end="end" @picked="onPicked" />
        </div>
      </div>
    </div>
  </div>
</template>
