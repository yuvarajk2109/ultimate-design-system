<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { Yk21wCodeBlock } from 'yk21.web/vue';
const ts = "import { ref } from 'vue';\n\n// A button that shows a spinner while busy\nexport function useSave() {\n  const busy = ref(false);\n  const count = 42;\n  return { busy, count };\n}";
const html = '<!-- Primary button -->\n<button class="yk21w-button" type="submit">\n  Save changes\n</button>';
const css = ':root {\n  /* Re-theme everything */\n  --yk21w-primary-seed: oklch(43.2% 0.105 260);\n}\n.card { padding: 16px; }';
const terminal = '$ npm run build\nbuilt in 42ms\n$ npm run dev --silent\nwatching for changes';
const diff = ' .yk21w-spinner {\n-  border: 2px solid var(--yk21w-border);\n+  display: inline-grid;\n+  width: var(--_size);\n }';
</script>

<template>
  <DemoBlock block="header"><h2>Header, Line Numbers and Copy</h2><div class="sc-preview sc-preview-plain"><Yk21wCodeBlock class="sc-w-full" lang="ts" title="use-save.ts" line-numbers :code="ts" /></div></DemoBlock>
  <DemoBlock block="languages"><h2>HTML and CSS</h2><div class="sc-preview sc-preview-plain"><div class="yk21w-grid yk21w-grid-lg sc-w-full"><Yk21wCodeBlock lang="html" :code="html" /><Yk21wCodeBlock lang="css" :code="css" /></div></div></DemoBlock>
  <DemoBlock block="terminal"><h2>Terminal</h2><div class="sc-preview sc-preview-plain"><Yk21wCodeBlock class="sc-w-full" mode="terminal" title="Terminal" icon="terminal" copy-label="Copy commands" :code="terminal" /></div></DemoBlock>
  <DemoBlock block="diff"><h2>Diff</h2><div class="sc-preview sc-preview-plain"><Yk21wCodeBlock class="sc-w-full" lang="css" mode="diff" :code="diff" /></div></DemoBlock>
</template>
