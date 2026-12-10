<script setup lang="ts">
/**
 * One box per character; typing moves on, Backspace moves back, paste spreads across the boxes.
 * <Yk21wInputOtp label="Six digit code" :length="6" v-model="code" @complete="verify" />
 */
import { computed, ref } from 'vue';
import type { Tone } from '../core/core';

const props = withDefaults(defineProps<{ label: string; length?: number; type?: 'numeric' | 'alphanumeric'; name?: string; disabled?: boolean; tone?: Tone }>(), {
  length: 6,
  type: 'numeric',
  name: 'code',
});
const value = defineModel<string>({ default: '' });
const emit = defineEmits<{ complete: [string] }>();
const root = ref<HTMLElement>();
const numeric = computed(() => props.type !== 'alphanumeric');
// What each box shows; typing into a later box first must not shift characters left.
const boxes = ref<string[]>([]);
const chars = computed(() => (boxes.value.length ? boxes.value : value.value.split('')));

const inputs = () => Array.from(root.value?.querySelectorAll<HTMLInputElement>('.yk21w-otp-slot') || []);
const clean = (text: string) => (text || '').replace(numeric.value ? /\D/g : /[^A-Za-z0-9]/g, '').toUpperCase();

function commit() {
  boxes.value = inputs().map((i) => i.value);
  const v = boxes.value.join('');
  value.value = v;
  if (v.length === props.length) emit('complete', v);
}

function fill(from: number, text: string) {
  const list = inputs();
  let i = from;
  for (const ch of clean(text)) if (i < list.length) list[i++].value = ch;
  list[Math.min(i, list.length - 1)].focus();
  commit();
}

function onInput(e: Event, n: number) {
  const t = e.target as HTMLInputElement;
  const v = clean(t.value);
  if (v.length > 1) return fill(n, v);
  t.value = v;
  if (v && n < props.length - 1) inputs()[n + 1].focus();
  commit();
}

function onKey(e: KeyboardEvent, n: number) {
  const list = inputs();
  if (e.key === 'Backspace' && !list[n].value && n > 0) {
    e.preventDefault();
    list[n - 1].value = '';
    list[n - 1].focus();
    commit();
  } else if (e.key === 'ArrowLeft' && n > 0) {
    e.preventDefault();
    list[n - 1].focus();
  } else if (e.key === 'ArrowRight' && n < list.length - 1) {
    e.preventDefault();
    list[n + 1].focus();
  }
}

function onPaste(e: ClipboardEvent, n: number) {
  e.preventDefault();
  fill(n, e.clipboardData?.getData('text') || '');
}
</script>

<template>
  <div ref="root" class="yk21w-otp" :class="tone && `yk21w-${tone}`" role="group" :aria-label="label">
    <template v-for="n in length" :key="n">
      <span v-if="length >= 6 && n - 1 === length / 2" class="yk21w-otp-gap" aria-hidden="true"></span>
      <input
        class="yk21w-otp-slot"
        maxlength="1"
        :inputmode="numeric ? 'numeric' : 'text'"
        :pattern="numeric ? '[0-9]*' : undefined"
        :autocomplete="n === 1 ? 'one-time-code' : 'off'"
        :aria-label="`Character ${n} of ${length}`"
        :disabled="disabled"
        :value="chars[n - 1] || ''"
        @input="onInput($event, n - 1)"
        @keydown="onKey($event, n - 1)"
        @paste="onPaste($event, n - 1)"
        @focus="($event.target as HTMLInputElement).select()"
      />
    </template>
    <input type="hidden" :name="name" :value="value" />
  </div>
</template>
