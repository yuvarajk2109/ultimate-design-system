<script setup lang="ts">
/** An icon from the yk21-web sprite. Needs: the icon sprite (icons.js) on the page. */
defineProps<{ name: string; size?: 'sm' | 'md' | 'lg' }>();
</script>

<template>
  <svg class="yk21w-icon" :class="size && `yk21w-icon-${size}`" aria-hidden="true"><use :href="`#yk21w-icon-${name}`" /></svg>
</template>
