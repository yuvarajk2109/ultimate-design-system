<script setup lang="ts">
/** One level of Yk21wTree; renders itself for children. Used only by Yk21wTree. */
import { inject } from 'vue';
import Yk21wIcon from '../icon/Yk21wIcon.vue';
import { TREE, type TreeNode } from './tree';

defineProps<{ nodes: TreeNode[]; level: number }>();
const tree = inject(TREE)!;
</script>

<template>
  <li
    v-for="n in nodes"
    :key="n.id"
    role="treeitem"
    :data-yk21w-node="n.id"
    :aria-level="level"
    :aria-expanded="n.children?.length ? tree.isOpen(n.id) : undefined"
    :aria-selected="tree.isSelected(n.id)"
    :tabindex="n.id === tree.focusId.value ? 0 : -1"
    @keydown="tree.onKey($event, n)"
  >
    <div class="yk21w-tree-row" :style="{ '--_depth': level - 1 }" @click="tree.activate(n)">
      <Yk21wIcon :name="n.icon || (n.children?.length ? 'folder' : 'file')" /><span class="yk21w-tree-label">{{ n.label }}</span>
    </div>
    <ul v-if="n.children?.length" role="group">
      <Yk21wTreeItems :nodes="n.children" :level="level + 1" />
    </ul>
  </li>
</template>
