<script setup lang="ts">
/**
 * Text input that filters a list of options; single, or multiple with tags and free text.
 * <Yk21wCombobox label="Framework" :options="frameworks" v-model="framework" />
 * The model is a string, or an array of strings when `multiple`. Needs folders: icon, core.
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import Yk21wIcon from '../icon/Yk21wIcon.vue';
import { matchesQuery, uid } from '../core/core';

export interface ComboboxOption {
  value: string;
  label: string;
  keywords?: string;
  disabled?: boolean;
}

const props = withDefaults(defineProps<{ label: string; options: ComboboxOption[]; placeholder?: string; multiple?: boolean; free?: boolean; emptyText?: string }>(), {
  placeholder: '',
  emptyText: 'No results',
});
const value = defineModel<string | string[]>({ default: '' });

const id = uid('yk21w-combo');
const root = ref<HTMLElement>();
const inputEl = ref<HTMLInputElement>();
const listEl = ref<HTMLElement>();
const added = ref<ComboboxOption[]>([]);
const query = ref('');
const open = ref(false);
const active = ref<string | null>(null);

const all = computed(() => [...props.options, ...added.value]);
const values = computed(() => (Array.isArray(value.value) ? value.value : value.value ? [value.value] : []));
const chosen = computed(() => all.value.filter((o) => values.value.includes(o.value)));
const shown = (o: ComboboxOption) => !query.value.trim() || matchesQuery(`${o.label} ${o.keywords || ''}`, query.value.trim());
const visible = computed(() => all.value.filter((o) => shown(o) && !o.disabled));
const activeId = computed(() => {
  const i = all.value.findIndex((o) => o.value === active.value);
  return i < 0 ? undefined : `${id}-o-${i}`;
});

function show() {
  if (listEl.value && !listEl.value.matches(':popover-open')) listEl.value.showPopover();
  open.value = true;
  active.value = visible.value[0]?.value ?? null;
}

function hide() {
  if (listEl.value?.matches(':popover-open')) listEl.value.hidePopover();
  open.value = false;
  active.value = null;
}

function toggle(o: ComboboxOption) {
  value.value = values.value.includes(o.value) ? values.value.filter((x) => x !== o.value) : [...values.value, o.value];
}

function pick(o: ComboboxOption) {
  if (o.disabled) return;
  if (props.multiple) {
    toggle(o);
    query.value = '';
    active.value = visible.value[0]?.value ?? null;
  } else {
    value.value = o.value;
    query.value = o.label;
    hide();
  }
  inputEl.value?.focus();
}

function onInput(e: Event) {
  query.value = (e.target as HTMLInputElement).value;
  show();
}

function move(dir: number) {
  const vis = visible.value;
  if (!vis.length) return;
  const i = vis.findIndex((o) => o.value === active.value);
  active.value = vis[(i + dir + vis.length) % vis.length].value;
  if (activeId.value) root.value?.querySelector(`#${CSS.escape(activeId.value)}`)?.scrollIntoView({ block: 'nearest' });
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (!open.value) show();
    else move(e.key === 'ArrowDown' ? 1 : -1);
  } else if (e.key === 'Enter') {
    e.preventDefault();
    const hit = visible.value.find((o) => o.value === active.value);
    if (hit) pick(hit);
    else if (props.free && query.value.trim()) {
      const text = query.value.trim();
      const opt = { value: text, label: text };
      added.value = [...added.value, opt];
      pick(opt);
    }
  } else if (e.key === 'Escape' && open.value) {
    e.preventDefault();
    hide();
  } else if (e.key === 'Backspace' && props.multiple && !query.value) {
    const last = chosen.value.at(-1);
    if (last) toggle(last);
  } else if (e.key === 'Tab') hide();
}

function outside(e: PointerEvent) {
  if (open.value && !root.value?.contains(e.target as Node)) hide();
}
onMounted(() => document.addEventListener('pointerdown', outside));
onBeforeUnmount(() => document.removeEventListener('pointerdown', outside));
</script>

<template>
  <div ref="root" class="yk21w-combobox">
    <label class="yk21w-label" :for="id">{{ label }}</label>
    <div class="yk21w-input-group">
      <Yk21wIcon name="search" />
      <template v-if="multiple">
        <span v-for="o in chosen" :key="o.value" class="yk21w-tag"
          ><span>{{ o.label }}</span
          ><button type="button" :aria-label="`Remove ${o.label}`" tabindex="-1" @click="toggle(o); inputEl?.focus()"><Yk21wIcon name="x" /></button
        ></span>
      </template>
      <input
        ref="inputEl"
        class="yk21w-input"
        :id="id"
        role="combobox"
        :aria-controls="`${id}-list`"
        aria-autocomplete="list"
        autocomplete="off"
        :aria-expanded="open"
        :aria-activedescendant="activeId"
        :placeholder="placeholder"
        :value="query"
        @input="onInput"
        @focus="show"
        @keydown="onKey"
      />
    </div>
    <ul ref="listEl" class="yk21w-listbox yk21w-combobox-panel" :id="`${id}-list`" role="listbox" popover="manual" :aria-label="label">
      <li
        v-for="(o, n) in all"
        :key="o.value"
        class="yk21w-option"
        role="option"
        :id="`${id}-o-${n}`"
        :aria-selected="values.includes(o.value)"
        :aria-disabled="o.disabled ? 'true' : undefined"
        :data-active="active === o.value ? '' : undefined"
        :hidden="!shown(o)"
        @pointerdown.prevent
        @click="pick(o)"
      >{{ o.label }}</li>
      <li v-if="!visible.length" class="yk21w-listbox-empty" role="presentation">{{ emptyText }}</li>
    </ul>
  </div>
</template>
