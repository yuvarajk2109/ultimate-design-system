<script setup lang="ts">
/**
 * Modal window built on <dialog>. Write the header, content and footer with the CSS classes in the slot;
 * the slot gives `close(value)` for buttons.
 * <Yk21wDialog v-model:open="editing" aria-labelledby="edit-title" v-slot="{ close }">...</Yk21wDialog>
 * A standard dialog closes on Escape and backdrop click; `alert` (role="alertdialog") closes only from its buttons.
 */
import { onMounted, ref, watch } from 'vue';
import type { Tone } from '../core/core';

const props = withDefaults(defineProps<{ size?: 'sm' | 'md' | 'lg' | 'full'; placement?: 'center' | 'side' | 'bottom'; tone?: Tone; alert?: boolean }>(), {
  size: 'md',
  placement: 'center',
});
const open = defineModel<boolean>('open', { default: false });
const emit = defineEmits<{ closed: [string] }>();
const el = ref<HTMLDialogElement>();

function sync() {
  const d = el.value;
  if (!d) return;
  if (open.value && !d.open) {
    // A dialog dismissed with Escape keeps the last return value, so clear it on each opening.
    d.returnValue = '';
    d.showModal();
  } else if (!open.value && d.open) d.close();
}
watch(open, sync);
onMounted(sync);

function show() {
  open.value = true;
}

function close(value = '') {
  if (el.value?.open) el.value.close(value);
}

function onClose() {
  open.value = false;
  emit('closed', el.value?.returnValue || '');
}

function onCancel(e: Event) {
  if (props.alert) e.preventDefault();
}

function onClick(e: MouseEvent) {
  const d = el.value;
  if (props.alert || !d || e.target !== d) return;
  const r = d.getBoundingClientRect();
  const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  if (!inside) close('');
}

defineExpose({ show, close, element: el });
</script>

<template>
  <dialog
    ref="el"
    class="yk21w-dialog"
    :class="[size !== 'md' && `yk21w-dialog-${size}`, placement !== 'center' && `yk21w-dialog-${placement}`, tone && `yk21w-dialog-${tone}`]"
    :role="alert ? 'alertdialog' : undefined"
    @close="onClose"
    @cancel="onCancel"
    @click="onClick"
  >
    <slot :close="close" />
  </dialog>
</template>
