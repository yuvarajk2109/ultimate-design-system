<script setup lang="ts">
/** Groups radio items: <Yk21wMenuGroup label="Sort" v-model="sort">. */
import { provide } from 'vue';
import { MENU_GROUP } from './directives';

defineProps<{ label: string }>();
const value = defineModel<string>({ default: '' });
provide(MENU_GROUP, value);
</script>

<template>
  <div role="group" :aria-label="label"><slot /></div>
</template>
