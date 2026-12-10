<script setup lang="ts">
/**
 * Circular icon-only button, always inside a tooltip that repeats its label.
 * `variant` is exactly one style: primary, secondary, tertiary (default), info, success, warning or error.
 * Class and style go on the tooltip wrapper; other attributes and listeners go on the button.
 * Needs folders: icon, core.
 */
import { computed, ref, useAttrs } from 'vue';
import Yk21wIcon from '../icon/Yk21wIcon.vue';
import type { Placement, Size, Tone } from '../core/core';

defineOptions({ inheritAttrs: false });
const props = withDefaults(
  defineProps<{
    icon: string;
    label: string;
    variant?: 'primary' | 'secondary' | 'tertiary' | Tone;
    size?: Size;
    place?: Placement;
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
    expanded?: boolean;
    pressed?: boolean;
  }>(),
  { variant: 'tertiary', size: 'md', place: 'top', type: 'button', expanded: undefined, pressed: undefined }
);

const attrs = useAttrs();
const wrapAttrs = computed(() => ({ class: attrs.class, style: attrs.style }));
const buttonAttrs = computed(() => {
  const rest: Record<string, unknown> = { ...attrs };
  delete rest.class;
  delete rest.style;
  return rest;
});
const buttonClass = computed(() => [
  props.variant !== 'primary' && `yk21w-button-${props.variant}`,
  props.size !== 'md' && `yk21w-button-${props.size}`,
]);
const button = ref<HTMLButtonElement>();
defineExpose({ button });
</script>

<template>
  <span class="yk21w-tooltip" :class="place !== 'top' && `yk21w-tooltip-${place}`" v-bind="wrapAttrs"
    ><button
      ref="button"
      v-bind="buttonAttrs"
      :type="type"
      class="yk21w-button yk21w-button-icon"
      :class="buttonClass"
      :aria-label="label"
      :aria-expanded="expanded"
      :aria-pressed="pressed"
      :disabled="disabled"
    ><Yk21wIcon :name="icon" /></button><span class="yk21w-tooltip-content" role="tooltip">{{ label }}</span></span
  >
</template>
