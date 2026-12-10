<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { ref } from 'vue';
import { Yk21wCombobox } from 'yk21.web/vue';
const frameworks = ['Angular', 'Astro', 'Ember', 'Next', 'Nuxt', 'Preact', 'Qwik', 'React', 'Remix', 'Solid', 'Svelte', 'Vue'].map((f) => ({ value: f.toLowerCase(), label: f }));
const one = ref<string | string[]>('');
const many = ref<string | string[]>([]);
</script>

<template>
  <DemoBlock block="single"><h2>Single</h2><div class="sc-preview"><Yk21wCombobox label="Framework" placeholder="Search frameworks" :options="frameworks" v-model="one" /></div></DemoBlock>
  <DemoBlock block="multiple"><h2>Multiple With Free Text</h2><div class="sc-preview"><Yk21wCombobox label="Tech stack" placeholder="Type and press Enter" multiple free :options="frameworks" v-model="many" /></div></DemoBlock>
</template>
