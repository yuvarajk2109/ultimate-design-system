<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { ref } from 'vue';
import { Yk21wInputOtp, type Tone } from 'yk21.web/vue';
const tones: Tone[] = ['info', 'success', 'warning', 'error'];
const sixTone = ref<Tone>();
const message = ref('Paste a code into any box. Try 123456 in the second row.');
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
function check(v: string) {
  const ok = v === '123456';
  sixTone.value = ok ? 'success' : 'error';
  message.value = ok ? 'Code accepted.' : 'That code is not right. Try 123456.';
}
</script>

<template>
  <DemoBlock block="lengths"><h2>Four, Six and Eight</h2><div class="sc-preview sc-preview-stack">
    <Yk21wInputOtp label="Four digit code" :length="4" />
    <Yk21wInputOtp label="Six digit code" :length="6" :tone="sixTone" @complete="check" />
    <Yk21wInputOtp label="Recovery code" :length="8" type="alphanumeric" />
    <p class="yk21w-muted yk21w-text-xs">{{ message }}</p>
  </div></DemoBlock>
  <DemoBlock block="events"><h2>Events</h2><div class="sc-preview sc-preview-stack">
    <Yk21wInputOtp v-for="t in tones" :key="t" :label="`${cap(t)} code`" :length="4" :tone="t" />
  </div></DemoBlock>
</template>
