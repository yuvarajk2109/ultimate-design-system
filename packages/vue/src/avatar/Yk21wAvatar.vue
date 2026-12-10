<script setup lang="ts">
/** Profile image with an initials fallback when the image is missing or fails. Without a name, put an icon in the slot. */
import { computed, ref, watch } from 'vue';

const props = withDefaults(defineProps<{ name?: string; src?: string; size?: 'sm' | 'md' | 'lg' | 'xl'; label?: string }>(), { name: '', size: 'md' });
const failed = ref(false);
watch(
  () => props.src,
  () => (failed.value = false)
);
const initials = computed(() =>
  props.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')
);
</script>

<template>
  <span class="yk21w-avatar" :class="size !== 'md' && `yk21w-avatar-${size}`" role="img" :aria-label="label || name"
    ><img v-if="src" :src="src" alt="" :data-failed="failed ? '' : undefined" @error="failed = true" @load="failed = false" />{{ initials }}<slot
  /></span>
</template>
