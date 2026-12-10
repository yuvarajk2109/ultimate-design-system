<script setup lang="ts">
/**
 * Code, terminal output or a diff, highlighted by our own highlighter, with an optional header and copy button.
 * <Yk21wCodeBlock lang="ts" title="save-button.ts" line-numbers :code="source" />
 * Needs folders: icon-button, icon, core.
 */
import { computed, ref } from 'vue';
import Yk21wIcon from '../icon/Yk21wIcon.vue';
import Yk21wIconButton from '../icon-button/Yk21wIconButton.vue';
import { renderCode } from '../core/core';

const props = withDefaults(
  defineProps<{ code: string; lang?: string; mode?: 'code' | 'diff' | 'terminal'; title?: string; icon?: string; copyLabel?: string; lineNumbers?: boolean }>(),
  { lang: '', mode: 'code', title: '', icon: 'file', copyLabel: 'Copy code' }
);
const copied = ref(false);
// renderCode escapes the source before adding its own spans, so v-html only ever sees our markup.
const rendered = computed(() => renderCode(props.code, props.mode === 'terminal' ? 'bash' : props.lang, props.mode));

async function copy() {
  try {
    await navigator.clipboard?.writeText(rendered.value.copy);
  } catch {
    /* clipboard blocked; still confirm so the reader is not left waiting */
  }
  copied.value = true;
  setTimeout(() => (copied.value = false), 1500);
}
defineExpose({ copy });
</script>

<template>
  <figure
    class="yk21w-code"
    :data-lang="lang || undefined"
    :data-line-numbers="lineNumbers ? '' : undefined"
    :data-diff="mode === 'diff' ? '' : undefined"
    :data-terminal="mode === 'terminal' ? '' : undefined"
  >
    <div v-if="title" class="yk21w-code-header">
      <Yk21wIcon :name="icon" /><span class="yk21w-code-title">{{ title }}</span>
      <Yk21wIconButton :icon="copied ? 'check' : 'copy'" :label="copied ? 'Copied' : copyLabel" size="sm" @click="copy" />
    </div>
    <pre><code v-html="rendered.html"></code></pre>
  </figure>
</template>
