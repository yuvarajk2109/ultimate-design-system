import { booleanAttribute, Component, ElementRef, Injector, afterNextRender, computed, inject, input, model, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Yk21wIcon } from '../icon/icon';

export interface TreeNode {
  id: string;
  label: string;
  /** Icon name; folders and files get one by default. */
  icon?: string;
  expanded?: boolean;
  children?: TreeNode[];
}

/**
 * Nested, expandable list such as a file system, with full keyboard support.
 * `<ul yk21wTree label="Project files" [nodes]="files" [(selected)]="file"></ul>`
 * Needs folders: icon.
 */
@Component({
  selector: 'ul[yk21wTree]',
  imports: [NgTemplateOutlet, Yk21wIcon],
  template: `<ng-template #node let-n let-level="level">
      <li
        role="treeitem"
        [attr.data-yk21w-node]="n.id"
        [attr.aria-level]="level"
        [attr.aria-expanded]="n.children?.length ? isOpen(n.id) : null"
        [attr.aria-selected]="isSelected(n.id)"
        [tabIndex]="n.id === focusId() ? 0 : -1"
        (keydown)="onKey($event, n)"
      >
        <div class="yk21w-tree-row" [style.--_depth]="level - 1" (click)="activate(n)">
          <svg [yk21wIcon]="n.icon || (n.children?.length ? 'folder' : 'file')"></svg><span class="yk21w-tree-label">{{ n.label }}</span>
        </div>
        @if (n.children?.length) {
          <ul role="group">
            @for (c of n.children; track c.id) {<ng-container *ngTemplateOutlet="node; context: { $implicit: c, level: level + 1 }" />}
          </ul>
        }
      </li>
    </ng-template>
    @for (n of nodes(); track n.id) {<ng-container *ngTemplateOutlet="node; context: { $implicit: n, level: 1 }" />}`,
  host: { class: 'yk21w-tree', role: 'tree', '[attr.aria-label]': 'label()', '[attr.aria-multiselectable]': "multiple() ? 'true' : null" },
})
export class Yk21wTree {
  readonly label = input.required<string>();
  readonly nodes = input.required<TreeNode[]>();
  readonly multiple = input(false, { transform: booleanAttribute });
  /** Selected node ids. */
  readonly selected = model<string[]>([]);

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  private readonly toggled = signal(new Map<string, boolean>());
  private readonly focused = signal<string | null>(null);

  private readonly visible = computed(() => {
    const out: TreeNode[] = [];
    const walk = (list: TreeNode[]) =>
      list.forEach((n) => {
        out.push(n);
        if (n.children?.length && this.isOpen(n.id)) walk(n.children);
      });
    walk(this.nodes());
    return out;
  });

  protected readonly focusId = computed(() => this.focused() ?? this.selected()[0] ?? this.nodes()[0]?.id);

  isOpen(id: string): boolean {
    const t = this.toggled().get(id);
    return t ?? !!this.find(id)?.expanded;
  }

  protected isSelected(id: string): boolean {
    return this.selected().includes(id);
  }

  private find(id: string, list = this.nodes()): TreeNode | undefined {
    for (const n of list) {
      if (n.id === id) return n;
      const hit = n.children && this.find(id, n.children);
      if (hit) return hit;
    }
    return undefined;
  }

  private parentOf(id: string, list = this.nodes(), parent?: TreeNode): TreeNode | undefined {
    for (const n of list) {
      if (n.id === id) return parent;
      const hit = n.children && this.parentOf(id, n.children, n);
      if (hit) return hit;
    }
    return undefined;
  }

  private setOpen(id: string, open: boolean): void {
    this.toggled.update((m) => new Map(m).set(id, open));
  }

  private select(n: TreeNode): void {
    if (this.multiple()) this.selected.set(this.isSelected(n.id) ? this.selected().filter((s) => s !== n.id) : [...this.selected(), n.id]);
    else this.selected.set([n.id]);
  }

  private focus(id: string): void {
    this.focused.set(id);
    afterNextRender(() => this.el.querySelector<HTMLElement>(`[data-yk21w-node="${CSS.escape(id)}"]`)?.focus(), { injector: this.injector });
  }

  protected activate(n: TreeNode): void {
    if (n.children?.length) this.setOpen(n.id, !this.isOpen(n.id));
    this.select(n);
    this.focus(n.id);
  }

  protected onKey(e: KeyboardEvent, n: TreeNode): void {
    if (e.currentTarget !== (e.target as HTMLElement).closest('[role="treeitem"]')) return;
    const vis = this.visible();
    const i = vis.findIndex((v) => v.id === n.id);
    const branch = !!n.children?.length;
    switch (e.key) {
      case 'ArrowDown': if (i < vis.length - 1) this.focus(vis[i + 1].id); break;
      case 'ArrowUp': if (i > 0) this.focus(vis[i - 1].id); break;
      case 'Home': this.focus(vis[0].id); break;
      case 'End': this.focus(vis[vis.length - 1].id); break;
      case 'ArrowRight':
        if (branch && !this.isOpen(n.id)) this.setOpen(n.id, true);
        else if (branch) this.focus(n.children![0].id);
        break;
      case 'ArrowLeft': {
        if (branch && this.isOpen(n.id)) this.setOpen(n.id, false);
        else {
          const p = this.parentOf(n.id);
          if (p) this.focus(p.id);
        }
        break;
      }
      case 'Enter':
      case ' ':
        this.select(n);
        break;
      default:
        if (e.key.length === 1 && /\S/.test(e.key)) {
          const k = e.key.toLowerCase();
          for (let s = 1; s <= vis.length; s++) {
            const c = vis[(i + s) % vis.length];
            if (c.label.toLowerCase().startsWith(k)) {
              this.focus(c.id);
              break;
            }
          }
        }
        return;
    }
    e.preventDefault();
  }
}
