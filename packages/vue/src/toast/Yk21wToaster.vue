<script setup lang="ts">
/** The stack of toasts. toast() mounts it on first use; you do not place it yourself. */
import { onMounted, ref, watch } from 'vue';
import Yk21wIcon from '../icon/Yk21wIcon.vue';
import Yk21wIconButton from '../icon-button/Yk21wIconButton.vue';
import { toastState, type ToastItem } from './toast';

const ICONS: Record<string, string> = { info: 'info', success: 'success', warning: 'warning', error: 'error' };
const el = ref<HTMLElement>();
const timers = new Map<number, ReturnType<typeof setTimeout>>();

function pause(id: number) {
  clearTimeout(timers.get(id));
  timers.delete(id);
}

function arm(t: ToastItem) {
  if (t.duration) timers.set(t.id, setTimeout(() => close(t.id), t.duration));
}

function close(id: number) {
  pause(id);
  const item = toastState.list.find((t) => t.id === id);
  if (!item || item.leaving) return;
  item.leaving = true;
  setTimeout(() => {
    toastState.list = toastState.list.filter((t) => t.id !== id);
    if (!toastState.list.length && el.value?.matches(':popover-open')) el.value.hidePopover();
  }, 200);
}

function act(t: ToastItem) {
  t.action?.onClick?.();
  close(t.id);
}

function reveal() {
  // Re-show so the stack sits above anything opened since, such as a dialog.
  const s = el.value;
  if (!s) return;
  if (s.matches(':popover-open')) s.hidePopover();
  s.showPopover();
}

toastState.close = close;
watch(
  () => toastState.added,
  () => {
    reveal();
    const last = toastState.list.at(-1);
    if (last) arm(last);
  }
);
onMounted(() => {
  reveal();
  toastState.list.forEach(arm);
});
</script>

<template>
  <section ref="el" class="yk21w-toaster" popover="manual" aria-label="Notifications">
    <div
      v-for="t in toastState.list"
      :key="t.id"
      class="yk21w-alert yk21w-toast"
      :class="t.tone && `yk21w-alert-${t.tone}`"
      :role="t.tone === 'error' ? 'alert' : 'status'"
      :data-leaving="t.leaving ? '' : undefined"
      @mouseenter="pause(t.id)"
      @mouseleave="arm(t)"
    >
      <Yk21wIcon :name="ICONS[t.tone || ''] || 'bell'" />
      <div class="yk21w-alert-body">
        <p v-if="t.title" class="yk21w-alert-title">{{ t.title }}</p>
        <p v-if="t.message" class="yk21w-toast-message">{{ t.message }}</p>
        <div v-if="t.action" class="yk21w-toast-action">
          <button type="button" class="yk21w-button yk21w-button-secondary yk21w-button-sm" @click="act(t)">{{ t.action.label }}</button>
        </div>
      </div>
      <Yk21wIconButton icon="x" label="Dismiss" size="sm" @click="close(t.id)" />
    </div>
  </section>
</template>
