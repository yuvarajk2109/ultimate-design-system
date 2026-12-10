import { Component, ElementRef, computed, inject, input, output, signal, viewChild } from '@angular/core';
import { Yk21wIcon } from '../icon/icon';
import { matchesQuery, uid } from '../core/core';

export interface CommandItem {
  value: string;
  label: string;
  group?: string;
  icon?: string;
  hint?: string;
  keywords?: string;
}

/**
 * Search palette for commands and pages, in a dialog. Ctrl or Cmd with `shortcut` opens and closes it.
 * `<dialog yk21wCommand #cmd="yk21wCommand" label="Go to page" [items]="pages" shortcut="k" (command)="go($event)"></dialog>`
 * Needs folders: icon, core.
 */
@Component({
  selector: 'dialog[yk21wCommand]',
  exportAs: 'yk21wCommand',
  imports: [Yk21wIcon],
  template: `<div class="yk21w-command-search">
      <svg yk21wIcon="search"></svg>
      <input
        #input
        class="yk21w-input"
        role="combobox"
        aria-expanded="true"
        [attr.aria-controls]="id"
        aria-autocomplete="list"
        autocomplete="off"
        [attr.aria-activedescendant]="activeId()"
        [placeholder]="placeholder()"
        [attr.aria-label]="label()"
        [value]="query()"
        (input)="setQuery(input.value)"
        (keydown)="onKey($event)"
      />
    </div>
    <ul class="yk21w-listbox" [id]="id" role="listbox" [attr.aria-label]="label()">
      @for (g of groups(); track g.name) {
        @if (g.name) {<li class="yk21w-listbox-group-label" role="presentation">{{ g.name }}</li>}
        @for (it of g.items; track it.value) {
          <li class="yk21w-option" role="option" [id]="optionId(it)" [attr.data-active]="active() === it.value ? '' : null" (click)="run(it)">
            @if (it.icon) {<svg [yk21wIcon]="it.icon"></svg>}{{ it.label }}
            @if (it.hint) {<span class="yk21w-option-hint">{{ it.hint }}</span>}
          </li>
        }
      }
      @if (!visible().length) {<li class="yk21w-listbox-empty" role="presentation">{{ emptyText() }}</li>}
    </ul>
    <div class="yk21w-command-footer"><span><kbd class="yk21w-kbd">Enter</kbd>Open</span><span><kbd class="yk21w-kbd">Esc</kbd>Close</span></div>`,
  host: { class: 'yk21w-dialog yk21w-command', '[attr.aria-label]': 'label()', '(document:keydown)': 'onShortcut($event)' },
})
export class Yk21wCommand {
  readonly label = input.required<string>();
  readonly items = input.required<CommandItem[]>();
  readonly placeholder = input('Search');
  readonly emptyText = input('No results');
  /** Letter that opens the palette with Ctrl or Cmd. */
  readonly shortcut = input<string | undefined>(undefined);
  /** Fires with the chosen item's value after the palette closes. */
  readonly command = output<string>();

  protected readonly id = uid('yk21w-cmd');
  private readonly dialog = inject<ElementRef<HTMLDialogElement>>(ElementRef).nativeElement;
  private readonly inputEl = viewChild.required<ElementRef<HTMLInputElement>>('input');
  protected readonly query = signal('');
  protected readonly active = signal<string | null>(null);

  protected readonly visible = computed(() => {
    const q = this.query().trim();
    return this.items().filter((it) => !q || matchesQuery(`${it.label} ${it.keywords || ''} ${it.group || ''}`, q));
  });
  protected readonly groups = computed(() => {
    const out: { name: string; items: CommandItem[] }[] = [];
    for (const it of this.visible()) {
      const name = it.group || '';
      let g = out.find((x) => x.name === name);
      if (!g) out.push((g = { name, items: [] }));
      g.items.push(it);
    }
    return out;
  });
  private readonly ordered = computed(() => this.groups().flatMap((g) => g.items));
  protected readonly activeId = computed(() => {
    const it = this.items().find((i) => i.value === this.active());
    return it ? this.optionId(it) : null;
  });

  protected optionId(it: CommandItem): string {
    return `${this.id}-${this.items().indexOf(it)}`;
  }

  open(): void {
    if (this.dialog.open) return;
    this.setQuery('');
    this.dialog.showModal();
    this.inputEl().nativeElement.focus();
  }

  close(): void {
    if (this.dialog.open) this.dialog.close();
  }

  protected setQuery(q: string): void {
    this.query.set(q);
    this.active.set(this.ordered()[0]?.value ?? null);
  }

  protected run(it: CommandItem | undefined): void {
    if (!it) return;
    this.dialog.close(it.value);
    this.command.emit(it.value);
  }

  protected onKey(e: KeyboardEvent): void {
    const list = this.ordered();
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!list.length) return;
      const i = list.findIndex((it) => it.value === this.active());
      this.active.set(list[(i + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length].value);
      this.dialog.querySelector(`#${CSS.escape(this.activeId() || '')}`)?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      this.run(list.find((it) => it.value === this.active()));
    }
  }

  protected onShortcut(e: KeyboardEvent): void {
    const key = this.shortcut();
    if (!key || !(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== key.toLowerCase()) return;
    e.preventDefault();
    if (this.dialog.open) this.close();
    else this.open();
  }
}
