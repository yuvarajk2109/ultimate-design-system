<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { toast, type Tone } from 'yk21.web-vue';
const tones: Tone[] = ['info', 'success', 'warning', 'error'];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const copy: Record<string, [string, string]> = {
  '': ['Draft saved', 'Your changes are stored on this device.'],
  info: ['New version', 'Reload to get the latest features.'],
  success: ['Invoice sent', 'The client will get it in a minute.'],
  warning: ['Storage almost full', 'You have used 90% of your space.'],
  error: ['Upload failed', 'Check your connection and try again.'],
};
const show = (t: Tone | '') => toast({ tone: t || undefined, title: copy[t][0], message: copy[t][1] });
const sticky = () => toast({ tone: 'warning', title: 'Maintenance tonight', message: 'The service pauses from 2 to 4 in the morning.', duration: null });
const undo = () => toast({ title: 'File deleted', message: 'report.pdf moved to the bin.', action: { label: 'Undo', onClick: () => toast({ tone: 'success', title: 'File restored' }) } });
</script>

<template>
  <DemoBlock block="events"><h2>Events</h2><div class="sc-preview">
    <button class="yk21w-button yk21w-button-secondary" @click="show('')">Neutral</button>
    <button v-for="t in tones" :key="t" class="yk21w-button yk21w-button-secondary" :class="`yk21w-button-${t}`" @click="show(t)">{{ cap(t) }}</button>
  </div></DemoBlock>
  <DemoBlock block="options"><h2>Persistent and With Action</h2><div class="sc-preview">
    <button class="yk21w-button yk21w-button-secondary" @click="sticky">Stays until dismissed</button>
    <button class="yk21w-button yk21w-button-secondary" @click="undo">With undo</button>
  </div></DemoBlock>
</template>
