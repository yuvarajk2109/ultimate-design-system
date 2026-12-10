<script setup lang="ts">
// One demo block on a Component page: the live demo, then its Vue usage snippet from
// showcase/vue/snippets.js, keyed by page id and block id.
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { Yk21wCodeBlock } from 'yk21.web/vue';
import { Showcase } from './showcase';

const props = defineProps<{ block: string }>();
const route = useRoute();
const page = computed(() => String(route.params.page || ''));
const snippet = computed(() => {
  const s = Showcase.snippets.vue[page.value]?.[props.block];
  if (!s) return null;
  return typeof s === 'string' ? { lang: 'vue', code: s } : s;
});
</script>

<template>
  <section class="sc-block" :id="`${page}-${block}`">
    <slot />
    <Yk21wCodeBlock v-if="snippet" title="Vue" icon="code" :lang="snippet.lang" :code="snippet.code" />
  </section>
</template>
