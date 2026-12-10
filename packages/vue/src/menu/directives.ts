// Menu wiring for Vue. Pass the menu as a getter so the template ref is read after mounting:
// v-yk21w-menu-trigger="() => options", v-yk21w-context-menu="() => actions", v-yk21w-menubar-trigger="() => file".
import { nextTick, type Directive, type InjectionKey, type Ref } from 'vue';

export const MENU_GROUP: InjectionKey<Ref<string>> = Symbol('yk21w-menu-group');

export interface MenuHandle {
  element: HTMLElement | undefined;
  setTrigger(el: HTMLElement): void;
  openAt(x: number, y: number): void;
}

type MenuSource = MenuHandle | (() => MenuHandle | null | undefined) | null | undefined;

function resolve(src: MenuSource): MenuHandle | null {
  return (typeof src === 'function' ? src() : src) || null;
}

function wire(button: HTMLButtonElement, src: MenuSource) {
  nextTick(() => {
    const menu = resolve(src);
    if (!menu?.element) return;
    button.popoverTargetElement = menu.element;
    button.setAttribute('aria-haspopup', 'menu');
    button.setAttribute('aria-expanded', 'false');
    menu.setTrigger(button);
  });
}

/** Opens a menu from a button, or from a Yk21wIconButton. */
export const vYk21wMenuTrigger: Directive<HTMLElement, MenuSource> = {
  mounted(el, binding) {
    wire((el.matches('button') ? el : el.querySelector('button')) as HTMLButtonElement, binding.value);
  },
};

/** A menu bar button. */
export const vYk21wMenubarTrigger: Directive<HTMLButtonElement, MenuSource> = {
  mounted(el, binding) {
    el.classList.add('yk21w-menubar-trigger');
    el.setAttribute('role', 'menuitem');
    el.type = 'button';
    wire(el, binding.value);
  },
};

/** Right click inside the element opens the menu at the pointer. */
export const vYk21wContextMenu: Directive<HTMLElement & { _yk21wMenu?: MenuSource }, MenuSource> = {
  mounted(el, binding) {
    el._yk21wMenu = binding.value;
    el.addEventListener('contextmenu', (e) => {
      const menu = resolve(el._yk21wMenu);
      if (!menu) return;
      e.preventDefault();
      menu.openAt(e.clientX, e.clientY);
    });
  },
  updated(el, binding) {
    el._yk21wMenu = binding.value;
  },
};
