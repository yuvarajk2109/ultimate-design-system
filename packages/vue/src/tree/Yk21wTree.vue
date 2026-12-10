<script setup lang="ts">
/**
 * Nested, expandable list such as a file system, with full keyboard support.
 * <Yk21wTree label="Project files" :nodes="files" v-model="selected" />
 * Needs folders: icon.
 */
import { computed, nextTick, provide, ref } from 'vue';
import Yk21wTreeItems from './Yk21wTreeItems.vue';
import { TREE, type TreeNode } from './tree';

const props = defineProps<{ label: string; nodes: TreeNode[]; multiple?: boolean }>();
const selected = defineModel<string[]>({ default: () => [] });
const root = ref<HTMLElement>();
const toggled = ref(new Map<string, boolean>());
const focused = ref<string | null>(null);

function find(id: string, list = props.nodes): TreeNode | undefined {
  for (const n of list) {
    if (n.id === id) return n;
    const hit = n.children && find(id, n.children);
    if (hit) return hit;
  }
  return undefined;
}

function parentOf(id: string, list = props.nodes, parent?: TreeNode): TreeNode | undefined {
  for (const n of list) {
    if (n.id === id) return parent;
    const hit = n.children && parentOf(id, n.children, n);
    if (hit) return hit;
  }
  return undefined;
}

const isOpen = (id: string) => toggled.value.get(id) ?? !!find(id)?.expanded;
const isSelected = (id: string) => selected.value.includes(id);
const focusId = computed(() => focused.value ?? selected.value[0] ?? props.nodes[0]?.id);
const visible = computed(() => {
  const out: TreeNode[] = [];
  const walk = (list: TreeNode[]) =>
    list.forEach((n) => {
      out.push(n);
      if (n.children?.length && isOpen(n.id)) walk(n.children);
    });
  walk(props.nodes);
  return out;
});

function setOpen(id: string, open: boolean) {
  toggled.value = new Map(toggled.value).set(id, open);
}

function select(n: TreeNode) {
  if (props.multiple) selected.value = isSelected(n.id) ? selected.value.filter((s) => s !== n.id) : [...selected.value, n.id];
  else selected.value = [n.id];
}

function focus(id: string) {
  focused.value = id;
  nextTick(() => root.value?.querySelector<HTMLElement>(`[data-yk21w-node="${CSS.escape(id)}"]`)?.focus());
}

function activate(n: TreeNode) {
  if (n.children?.length) setOpen(n.id, !isOpen(n.id));
  select(n);
  focus(n.id);
}

function onKey(e: KeyboardEvent, n: TreeNode) {
  if (e.currentTarget !== (e.target as HTMLElement).closest('[role="treeitem"]')) return;
  const vis = visible.value;
  const i = vis.findIndex((v) => v.id === n.id);
  const branch = !!n.children?.length;
  switch (e.key) {
    case 'ArrowDown': if (i < vis.length - 1) focus(vis[i + 1].id); break;
    case 'ArrowUp': if (i > 0) focus(vis[i - 1].id); break;
    case 'Home': focus(vis[0].id); break;
    case 'End': focus(vis[vis.length - 1].id); break;
    case 'ArrowRight':
      if (branch && !isOpen(n.id)) setOpen(n.id, true);
      else if (branch) focus(n.children![0].id);
      break;
    case 'ArrowLeft': {
      if (branch && isOpen(n.id)) setOpen(n.id, false);
      else {
        const p = parentOf(n.id);
        if (p) focus(p.id);
      }
      break;
    }
    case 'Enter':
    case ' ':
      select(n);
      break;
    default:
      if (e.key.length === 1 && /\S/.test(e.key)) {
        const k = e.key.toLowerCase();
        for (let s = 1; s <= vis.length; s++) {
          const c = vis[(i + s) % vis.length];
          if (c.label.toLowerCase().startsWith(k)) {
            focus(c.id);
            break;
          }
        }
      }
      return;
  }
  e.preventDefault();
}

provide(TREE, { isOpen, isSelected, focusId, activate, onKey });
</script>

<template>
  <ul ref="root" class="yk21w-tree" role="tree" :aria-label="label" :aria-multiselectable="multiple ? 'true' : undefined">
    <Yk21wTreeItems :nodes="nodes" :level="1" />
  </ul>
</template>
