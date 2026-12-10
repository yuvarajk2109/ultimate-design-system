import { booleanAttribute, Component, Directive, ElementRef, afterNextRender, computed, inject, input, model, output } from '@angular/core';
import { menuItems, typeAhead } from '../core/core';

const SUBMENU = '.yk21w-submenu-anchor';

function submenuOf(item: HTMLElement): HTMLElement | null {
  const anchor = item.closest<HTMLElement>(SUBMENU);
  return anchor && anchor.firstElementChild === item ? anchor.querySelector<HTMLElement>(':scope > .yk21w-menu') : null;
}

function buttonIn(host: HTMLElement): HTMLButtonElement {
  return (host.matches('button') ? host : host.querySelector('button')) as HTMLButtonElement;
}

function moveInBar(trigger: HTMLElement, dir: number): void {
  const bar = trigger.closest('.yk21w-menubar');
  if (!bar) return;
  const list = Array.from(bar.querySelectorAll<HTMLButtonElement>('.yk21w-menubar-trigger'));
  const next = list[(list.indexOf(trigger as HTMLButtonElement) + dir + list.length) % list.length];
  next.focus();
  const menu = next.popoverTargetElement as HTMLElement | null;
  if (menu && !menu.matches(':popover-open')) menu.showPopover();
}

/**
 * Menu of actions in a popover: keyboard movement, type-ahead, submenus and closing after a choice.
 * `<div yk21wMenu #m="yk21wMenu" label="Options">...items...</div>` and open it with `[yk21wMenuTrigger]="m"`.
 * A submenu is `<div class="yk21w-submenu-anchor"><button yk21wMenuItem>Share</button><div yk21wMenu label="Share">...</div></div>`.
 * Needs folders: core.
 */
@Component({
  selector: 'div[yk21wMenu]',
  exportAs: 'yk21wMenu',
  template: `<ng-content />`,
  host: {
    class: 'yk21w-menu',
    popover: 'auto',
    role: 'menu',
    '[attr.aria-label]': 'label()',
    '(toggle)': 'onToggle($event)',
    '(click)': 'onClick($event)',
    '(keydown)': 'onKey($event)',
    '(pointerover)': 'onHover($event)',
  },
})
export class Yk21wMenu {
  readonly label = input.required<string>();
  readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  /** Set by the trigger directives. */
  trigger: HTMLElement | null = null;
  private hoverTimer?: ReturnType<typeof setTimeout>;

  open(): void {
    if (!this.element.matches(':popover-open')) this.element.showPopover();
  }

  close(): void {
    if (this.element.matches(':popover-open')) this.element.hidePopover();
  }

  /** Opens at a viewport point, kept inside the window. */
  openAt(x: number, y: number): void {
    const m = this.element;
    m.setAttribute('data-at-pointer', '');
    this.close();
    m.style.left = '0px';
    m.style.top = '0px';
    m.showPopover();
    const r = m.getBoundingClientRect();
    m.style.left = `${Math.max(8, Math.min(x, window.innerWidth - r.width - 8))}px`;
    m.style.top = `${Math.max(8, Math.min(y, window.innerHeight - r.height - 8))}px`;
  }

  private own(target: EventTarget | null): HTMLElement | null {
    const item = (target as HTMLElement | null)?.closest?.<HTMLElement>('.yk21w-menu-item') ?? null;
    return item && item.closest('.yk21w-menu') === this.element ? item : null;
  }

  private closeRoot(): void {
    let root: HTMLElement = this.element;
    let up = root.parentElement?.closest<HTMLElement>('.yk21w-menu');
    while (up) {
      root = up;
      up = root.parentElement?.closest<HTMLElement>('.yk21w-menu');
    }
    if (root.matches(':popover-open')) root.hidePopover();
  }

  private openSub(item: HTMLElement, focusFirst: boolean): void {
    const sub = submenuOf(item);
    if (!sub) return;
    if (!sub.matches(':popover-open')) sub.showPopover();
    item.setAttribute('aria-expanded', 'true');
    if (focusFirst) menuItems(sub)[0]?.focus();
  }

  protected onToggle(e: Event): void {
    if (e.target !== this.element) return;
    const isOpen = (e as ToggleEvent).newState === 'open';
    this.trigger?.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
      if (!this.element.hasAttribute('data-at-pointer-hover')) menuItems(this.element)[0]?.focus({ preventScroll: true });
    } else {
      const parentItem = this.element.parentElement?.closest(SUBMENU)?.querySelector('.yk21w-menu-item');
      parentItem?.setAttribute('aria-expanded', 'false');
      if (this.element.contains(document.activeElement)) this.trigger?.focus({ preventScroll: true });
    }
  }

  protected onClick(e: MouseEvent): void {
    const item = this.own(e.target);
    if (!item || (item as HTMLButtonElement).disabled || item.getAttribute('aria-disabled') === 'true') return;
    if (submenuOf(item)) {
      this.openSub(item, false);
      return;
    }
    if (item.getAttribute('role') === 'menuitemcheckbox' || item.hasAttribute('data-keep-open')) return;
    this.closeRoot();
  }

  protected onHover(e: PointerEvent): void {
    const item = this.own(e.target);
    if (!item) return;
    clearTimeout(this.hoverTimer);
    this.hoverTimer = setTimeout(() => {
      const sub = submenuOf(item);
      this.element.querySelectorAll<HTMLElement>(`${SUBMENU} > .yk21w-menu:popover-open`).forEach((s) => {
        if (s !== sub && s.parentElement?.closest('.yk21w-menu') === this.element) s.hidePopover();
      });
      if (sub) this.openSub(item, false);
    }, 120);
  }

  protected onKey(e: KeyboardEvent): void {
    const target = e.target as HTMLElement;
    if (target.closest('.yk21w-menu') !== this.element) return;
    const list = menuItems(this.element);
    const i = list.indexOf(target);
    const key = e.key;
    if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Home' || key === 'End') {
      e.preventDefault();
      const n = key === 'Home' ? 0 : key === 'End' ? list.length - 1 : i + (key === 'ArrowDown' ? 1 : -1);
      list[(n + list.length) % list.length]?.focus();
    } else if (key === 'ArrowRight') {
      if (submenuOf(target)) {
        e.preventDefault();
        this.openSub(target, true);
      } else if (this.trigger?.classList.contains('yk21w-menubar-trigger')) {
        e.preventDefault();
        moveInBar(this.trigger, 1);
      }
    } else if (key === 'ArrowLeft') {
      const parent = this.element.parentElement?.closest(SUBMENU);
      if (parent) {
        e.preventDefault();
        this.close();
        parent.querySelector<HTMLElement>('.yk21w-menu-item')?.focus();
      } else if (this.trigger?.classList.contains('yk21w-menubar-trigger')) {
        e.preventDefault();
        moveInBar(this.trigger, -1);
      }
    } else if (key === 'Tab') {
      this.closeRoot();
    } else if (key.length === 1 && /\S/.test(key)) {
      typeAhead(list, i, key)?.focus();
    }
  }
}

/** Groups radio items: `<div yk21wMenuGroup label="Sort" [(value)]="sort">`. */
@Directive({ selector: '[yk21wMenuGroup]', host: { role: 'group', '[attr.aria-label]': 'label()' } })
export class Yk21wMenuGroup {
  readonly label = input.required<string>();
  readonly value = model<string>('');
}

/**
 * A menu item. `type` gives a checkbox or radio item; radios need a `value` inside a yk21wMenuGroup.
 * `<button yk21wMenuItem (select)="rename()">Rename</button>`
 */
@Directive({
  selector: 'button[yk21wMenuItem]',
  host: {
    class: 'yk21w-menu-item',
    type: 'button',
    '[attr.role]': 'role()',
    '[attr.aria-checked]': "type() === 'item' ? null : isChecked()",
    '[class.yk21w-menu-item-error]': "tone() === 'error'",
    '[attr.data-keep-open]': "keepOpen() ? '' : null",
    '(click)': 'activate()',
  },
})
export class Yk21wMenuItem {
  readonly type = input<'item' | 'checkbox' | 'radio'>('item');
  readonly checked = model(false);
  readonly value = input('');
  readonly tone = input<'error' | undefined>(undefined);
  readonly keepOpen = input(false, { transform: booleanAttribute });
  readonly select = output<void>();

  private readonly group = inject(Yk21wMenuGroup, { optional: true });
  private readonly el = inject<ElementRef<HTMLButtonElement>>(ElementRef).nativeElement;
  protected hasSubmenu = false;

  protected readonly role = computed(() => ({ item: 'menuitem', checkbox: 'menuitemcheckbox', radio: 'menuitemradio' })[this.type()]);
  protected readonly isChecked = computed(() => (this.type() === 'radio' && this.group ? this.group.value() === this.value() : this.checked()));

  constructor() {
    afterNextRender(() => {
      const anchor = this.el.parentElement;
      this.hasSubmenu = !!anchor?.classList.contains('yk21w-submenu-anchor') && anchor.firstElementChild === this.el;
      if (this.hasSubmenu) {
        this.el.setAttribute('aria-haspopup', 'menu');
        this.el.setAttribute('aria-expanded', 'false');
      }
    });
  }

  protected activate(): void {
    if (this.el.disabled || this.hasSubmenu) return;
    if (this.type() === 'checkbox') this.checked.set(!this.checked());
    else if (this.type() === 'radio') {
      if (this.group) this.group.value.set(this.value());
      else this.checked.set(true);
    }
    this.select.emit();
  }
}

/** Opens a menu from a button, or from an icon button wrapper: `<button [yk21wMenuTrigger]="menu">`. */
@Directive({ selector: '[yk21wMenuTrigger]' })
export class Yk21wMenuTrigger {
  readonly yk21wMenuTrigger = input.required<Yk21wMenu>();
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    afterNextRender(() => {
      const b = buttonIn(this.host);
      const menu = this.yk21wMenuTrigger();
      b.popoverTargetElement = menu.element;
      b.setAttribute('aria-haspopup', 'menu');
      b.setAttribute('aria-expanded', 'false');
      menu.trigger = b;
    });
  }
}

/** Right click inside this element opens the menu at the pointer: `<div class="yk21w-context-area" [yk21wContextMenu]="menu">`. */
@Directive({ selector: '[yk21wContextMenu]', host: { '(contextmenu)': 'open($event)' } })
export class Yk21wContextMenu {
  readonly yk21wContextMenu = input.required<Yk21wMenu>();

  protected open(e: MouseEvent): void {
    e.preventDefault();
    this.yk21wContextMenu().openAt(e.clientX, e.clientY);
  }
}

/** Persistent row of menus: `<div yk21wMenubar label="Editor">` holding `.yk21w-menubar-anchor` wrappers. */
@Directive({
  selector: 'div[yk21wMenubar]',
  host: { class: 'yk21w-menubar', role: 'menubar', '[attr.aria-label]': 'label()', '(keydown)': 'onKey($event)', '(pointerover)': 'onHover($event)' },
})
export class Yk21wMenubar {
  readonly label = input.required<string>();

  protected onKey(e: KeyboardEvent): void {
    const t = e.target as HTMLButtonElement;
    if (!t.classList.contains('yk21w-menubar-trigger')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const list = Array.from(t.closest('.yk21w-menubar')!.querySelectorAll<HTMLElement>('.yk21w-menubar-trigger'));
      list[(list.indexOf(t) + (e.key === 'ArrowRight' ? 1 : -1) + list.length) % list.length].focus();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      (t.popoverTargetElement as HTMLElement | null)?.showPopover();
    }
  }

  protected onHover(e: PointerEvent): void {
    const t = (e.target as HTMLElement).closest?.<HTMLButtonElement>('.yk21w-menubar-trigger');
    if (!t || t.getAttribute('aria-expanded') === 'true') return;
    const bar = t.closest('.yk21w-menubar');
    if (bar?.querySelector('.yk21w-menubar-trigger[aria-expanded="true"]')) (t.popoverTargetElement as HTMLElement | null)?.showPopover();
  }
}

/** A menu bar button: `<button [yk21wMenubarTrigger]="fileMenu">File</button>`. */
@Directive({ selector: 'button[yk21wMenubarTrigger]', host: { class: 'yk21w-menubar-trigger', role: 'menuitem', type: 'button' } })
export class Yk21wMenubarTrigger {
  readonly yk21wMenubarTrigger = input.required<Yk21wMenu>();
  private readonly host = inject<ElementRef<HTMLButtonElement>>(ElementRef).nativeElement;

  constructor() {
    afterNextRender(() => {
      const menu = this.yk21wMenubarTrigger();
      this.host.popoverTargetElement = menu.element;
      this.host.setAttribute('aria-haspopup', 'menu');
      this.host.setAttribute('aria-expanded', 'false');
      menu.trigger = this.host;
    });
  }
}
