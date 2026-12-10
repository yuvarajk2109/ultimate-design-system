import { booleanAttribute, Component, Directive, ElementRef, TemplateRef, computed, contentChildren, inject, input, model } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { uid } from '../core/core';

/** One tab: `<ng-template yk21wTab="files" label="Files">panel content</ng-template>`. */
@Directive({ selector: 'ng-template[yk21wTab]' })
export class Yk21wTab {
  readonly id = input.required<string>({ alias: 'yk21wTab' });
  readonly label = input.required<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly template = inject(TemplateRef);
}

/**
 * Panels switched by a row of tabs, with arrow, Home and End keys.
 * `<div yk21wTabs label="Project" [(selected)]="tab"><ng-template yk21wTab="overview" label="Overview">...</ng-template></div>`
 * Needs folders: core.
 */
@Component({
  selector: 'div[yk21wTabs]',
  imports: [NgTemplateOutlet],
  template: `<div class="yk21w-tab-list" role="tablist" [attr.aria-label]="label()" (keydown)="onKey($event)">
      @for (t of tabs(); track t.id()) {
        <button
          type="button"
          class="yk21w-tab"
          role="tab"
          [id]="base + '-t-' + t.id()"
          [attr.aria-controls]="base + '-p-' + t.id()"
          [attr.aria-selected]="t.id() === current()"
          [tabIndex]="t.id() === current() ? 0 : -1"
          [disabled]="t.disabled()"
          (click)="select(t.id(), false)"
        >{{ t.label() }}</button>
      }
    </div>
    @for (t of tabs(); track t.id()) {
      <div class="yk21w-tab-panel" role="tabpanel" [id]="base + '-p-' + t.id()" [attr.aria-labelledby]="base + '-t-' + t.id()" tabindex="0" [hidden]="t.id() !== current()">
        <ng-container [ngTemplateOutlet]="t.template" />
      </div>
    }`,
  host: { class: 'yk21w-tabs', '[class.yk21w-tabs-contained]': "variant() === 'contained'" },
})
export class Yk21wTabs {
  readonly label = input.required<string>();
  readonly variant = input<'line' | 'contained'>('line');
  /** Id of the selected tab. The first enabled tab when unset. */
  readonly selected = model<string | undefined>(undefined);

  protected readonly tabs = contentChildren(Yk21wTab);
  protected readonly base = uid('yk21w-tabs');
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected readonly current = computed(() => {
    const list = this.tabs();
    const id = this.selected();
    if (id && list.some((t) => t.id() === id)) return id;
    return list.find((t) => !t.disabled())?.id();
  });

  select(id: string, focus: boolean): void {
    this.selected.set(id);
    const button = this.el.querySelector<HTMLElement>(`#${CSS.escape(this.base + '-t-' + id)}`);
    if (focus) button?.focus();
    button?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  protected onKey(e: KeyboardEvent): void {
    const list = this.tabs().filter((t) => !t.disabled());
    const i = list.findIndex((t) => t.id() === this.current());
    const next = ({ ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: list.length - 1 } as Record<string, number>)[e.key];
    if (next === undefined || !list.length) return;
    e.preventDefault();
    this.select(list[(next + list.length) % list.length].id(), true);
  }
}
