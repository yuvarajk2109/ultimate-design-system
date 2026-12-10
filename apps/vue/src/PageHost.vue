<script setup lang="ts">
// Component pages render their Vue demo; every other page renders the shared showcase markup unchanged
// (our own markup from this repository, so v-html is safe here) and runs its mount function.
// CSS pages show that markup as HTML under each demo.
import { computed, nextTick, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { Yk21wCodeBlock } from 'yk21.web-vue';
import { Showcase, findPage } from './showcase';
import { DEMOS } from './demos/registry';

const route = useRoute();
const root = ref<HTMLElement>();
const id = computed(() => String(route.params.page || ''));
const page = computed(() => findPage(id.value));
const demo = computed(() => DEMOS[id.value] ?? null);

watch(
  id,
  async () => {
    document.title = `${page.value ? page.value.title + ' ' : ''}yk21-web Vue`;
    document.getElementById('sc-main')?.scrollTo({ top: 0 });
    await nextTick();
    if (page.value?.mount && !demo.value && root.value) page.value.mount(root.value);
  },
  { immediate: true }
);
</script>

<template>
  <div v-if="page" ref="root" class="yk21w-page yk21w-page-wide sc-page" :key="id">
    <h1>{{ page.title }}</h1>
    <component :is="demo" v-if="demo" />
    <template v-else>
      <section v-for="b in page.blocks" :key="b.id" class="sc-block" :id="`${page.id}-${b.id}`">
        <h2 v-if="b.title">{{ b.title }}</h2>
        <div class="sc-preview" :class="{ 'sc-preview-plain': b.plain, 'sc-preview-stack': b.stack, 'sc-preview-center': b.center }" v-html="b.html"></div>
        <Yk21wCodeBlock v-if="page.kind === 'CSS'" lang="html" title="HTML" icon="code" :code="Showcase.markup(b.html)" />
      </section>
    </template>
  </div>
  <div v-else class="yk21w-page sc-page"><h1>Page Not Found</h1></div>
</template>
