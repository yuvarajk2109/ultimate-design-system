<script setup lang="ts">
/**
 * Search palette for commands and pages, in a dialog. Ctrl or Cmd with `shortcut` opens and closes it.
 * <Yk21wCommand ref="palette" label="Go to page" :items="pages" shortcut="k" @command="go" />, then palette.open().
 * Needs folders: icon, core.
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import Yk21wIcon from '../icon/Yk21wIcon.vue';
import { matchesQuery, uid } from '../core/core';

export interface CommandItem {
  value: string;
  label: string;
  group?: string;
  icon?: string;
  hint?: string;
  keywords?: string;
}

const props = withDefaults(defineProps<{ label: string; items: CommandItem[]; placeholder?: string; emptyText?: string; shortcut?: string }>(), {
  placeholder: 'Search',
  emptyText: 'No results',
});
const emit = defineEmits<{ command: [string] }>();
const id = uid('yk21w-cmd');
const dialog = ref<HTMLDialogElement>();
const inputEl = ref<HTMLInputElement>();
const query = ref('');
const active = ref<string | null>(null);

const visible = computed(() => {
  const q = query.value.trim();
  return props.items.filter((it) => !q || matchesQuery(`${it.label} ${it.keywords || ''} ${it.group || ''}`, q));
});
const groups = computed(() => {
  const out: { name: string; items: CommandItem[] }[] = [];
  for (const it of visible.value) {
    const name = it.group || '';
    let g = out.find((x) => x.name === name);
    if (!g) out.push((g = { name, items: [] }));
    g.items.push(it);
  }
  return out;
});
const ordered = computed(() => groups.value.flatMap((g) => g.items));
const optionId = (it: CommandItem) => `${id}-${props.items.indexOf(it)}`;
const activeId = computed(() => {
  const it = props.items.find((i) => i.value === active.value);
  return it ? optionId(it) : undefined;
});

function setQuery(q: string) {
  query.value = q;
  active.value = ordered.value[0]?.value ?? null;
}

function open() {
  if (!dialog.value || dialog.value.open) return;
  setQuery('');
  dialog.value.showModal();
  inputEl.value?.focus();
}

function close() {
  if (dialog.value?.open) dialog.value.close();
}

function run(it: CommandItem | undefined) {
  if (!it) return;
  dialog.value?.close(it.value);
  emit('command', it.value);
}

function onKey(e: KeyboardEvent) {
  const list = ordered.value;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (!list.length) return;
    const i = list.findIndex((it) => it.value === active.value);
    active.value = list[(i + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length].value;
    if (activeId.value) dialog.value?.querySelector(`#${CSS.escape(activeId.value)}`)?.scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter') {
    e.preventDefault();
    run(list.find((it) => it.value === active.value));
  }
}

function onShortcut(e: KeyboardEvent) {
  if (!props.shortcut || !(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== props.shortcut.toLowerCase()) return;
  e.preventDefault();
  if (dialog.value?.open) close();
  else open();
}
onMounted(() => document.addEventListener('keydown', onShortcut));
onBeforeUnmount(() => document.removeEventListener('keydown', onShortcut));
defineExpose({ open, close });
</script>

<template>
  <dialog ref="dialog" class="yk21w-dialog yk21w-command" :aria-label="label">
    <div class="yk21w-command-search">
      <Yk21wIcon name="search" />
      <input
        ref="inputEl"
        class="yk21w-input"
        role="combobox"
        aria-expanded="true"
        :aria-controls="id"
        aria-autocomplete="list"
        autocomplete="off"
        :aria-activedescendant="activeId"
        :placeholder="placeholder"
        :aria-label="label"
        :value="query"
        @input="setQuery(($event.target as HTMLInputElement).value)"
        @keydown="onKey"
      />
    </div>
    <ul class="yk21w-listbox" :id="id" role="listbox" :aria-label="label">
      <template v-for="g in groups" :key="g.name">
        <li v-if="g.name" class="yk21w-listbox-group-label" role="presentation">{{ g.name }}</li>
        <li v-for="it in g.items" :key="it.value" class="yk21w-option" role="option" :id="optionId(it)" :data-active="active === it.value ? '' : undefined" @click="run(it)">
          <Yk21wIcon v-if="it.icon" :name="it.icon" />{{ it.label }}<span v-if="it.hint" class="yk21w-option-hint">{{ it.hint }}</span>
        </li>
      </template>
      <li v-if="!visible.length" class="yk21w-listbox-empty" role="presentation">{{ emptyText }}</li>
    </ul>
    <div class="yk21w-command-footer"><span><kbd class="yk21w-kbd">Enter</kbd>Open</span><span><kbd class="yk21w-kbd">Esc</kbd>Close</span></div>
  </dialog>
</template>
