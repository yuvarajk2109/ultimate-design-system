import type { ComputedRef, InjectionKey } from 'vue';

export interface TreeNode {
  id: string;
  label: string;
  /** Icon name; folders and files get one by default. */
  icon?: string;
  expanded?: boolean;
  children?: TreeNode[];
}

export interface TreeContext {
  isOpen(id: string): boolean;
  isSelected(id: string): boolean;
  focusId: ComputedRef<string | undefined>;
  activate(n: TreeNode): void;
  onKey(e: KeyboardEvent, n: TreeNode): void;
}

export const TREE: InjectionKey<TreeContext> = Symbol('yk21w-tree');
