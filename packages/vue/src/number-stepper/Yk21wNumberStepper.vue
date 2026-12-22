<script setup lang="ts">
/**
 * Number input between a decrease and an increase button. Buttons turn off at `min` and `max`.
 * <Yk21wNumberStepper label="Quantity" :min="1" :max="10" v-model="quantity" />
 * Needs folders: icon-button, icon, core.
 */
import { computed, ref } from 'vue';
import Yk21wIconButton from '../icon-button/Yk21wIconButton.vue';

const props = withDefaults(
  defineProps<{ label: string; min?: number; max?: number; stepSize?: number; disabled?: boolean; inputId?: string }>(),
  { stepSize: 1 }
);
const value = defineModel<number>({ default: 0 });
const field = ref<HTMLInputElement>();
const atMin = computed(() => props.disabled || value.value <= (props.min ?? -Infinity));
const atMax = computed(() => props.disabled || value.value >= (props.max ?? Infinity));

function step(direction: 1 | -1) {
  const el = field.value;
  if (!el || (direction === 1 ? atMax.value : atMin.value)) return;
  if (direction === 1) el.stepUp();
  else el.stepDown();
  const next = commit();
  // The button that reached its end is about to turn off; keep the keyboard inside the control.
  if (direction === 1 ? next >= (props.max ?? Infinity) : next <= (props.min ?? -Infinity)) el.focus();
}

// Brings a typed value back inside min and max. An emptied field returns to the last value.
function commit(): number {
  const el = field.value!;
  const typed = Number.isNaN(el.valueAsNumber) ? value.value : el.valueAsNumber;
  const next = Math.min(Math.max(typed, props.min ?? -Infinity), props.max ?? Infinity);
  el.value = String(next);
  value.value = next;
  return next;
}
</script>

<template>
  <div class="yk21w-number-stepper" role="group" :aria-label="label">
    <Yk21wIconButton icon="minus" variant="secondary" :label="`Decrease ${label.toLowerCase()}`" :disabled="atMin" @click="step(-1)" />
    <input :id="inputId" ref="field" class="yk21w-input" type="number" :aria-label="label" :min="min" :max="max" :step="stepSize" :disabled="disabled" :value="value" @change="commit" />
    <Yk21wIconButton icon="plus" variant="secondary" :label="`Increase ${label.toLowerCase()}`" :disabled="atMax" @click="step(1)" />
  </div>
</template>
