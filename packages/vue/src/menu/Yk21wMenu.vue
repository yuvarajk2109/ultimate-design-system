<script setup lang="ts">
/**
 * Menu of actions in a popover: keyboard movement, type-ahead, submenus and closing after a choice.
 * <Yk21wMenu ref="options" label="Options">...items...</Yk21wMenu>, opened by v-yk21w-menu-trigger="() => options".
 * A submenu is <div class="yk21w-submenu-anchor"><Yk21wMenuItem>Share</Yk21wMenuItem><Yk21wMenu label="Share">...</Yk21wMenu></div>.
 * Needs folders: core.
 */
import { ref } from 'vue';
import { menuItems, typeAhead } from '../core/core';

defineProps<{ label: string }>();
const el = ref<HTMLElement>();
let trigger: HTMLElement | null = null;
let hoverTimer: ReturnType<typeof setTimeout> | undefined;
const SUBMENU = '.yk21w-submenu-anchor';

function submenuOf(item: HTMLElement): HTMLElement | null {
  const anchor = item.closest<HTMLElement>(SUBMENU);
  return anchor && anchor.firstElementChild === item ? anchor.querySelector<HTMLElement>(':scope > .yk21w-menu') : null;
}

function moveInBar(t: HTMLElement, dir: number) {
  const bar = t.closest('.yk21w-menubar');
  if (!bar) return;
  const list = Array.from(bar.querySelectorAll<HTMLButtonElement>('.yk21w-menubar-trigger'));
  const nextTrigger = list[(list.indexOf(t as HTMLButtonElement) + dir + list.length) % list.length];
  nextTrigger.focus();
  const menu = nextTrigger.popoverTargetElement as HTMLElement | null;
  if (menu && !menu.matches(':popover-open')) menu.showPopover();
}

function setTrigger(t: HTMLElement) {
  trigger = t;
}

function open() {
  if (el.value && !el.value.matches(':popover-open')) el.value.showPopover();
}

function close() {
  if (el.value?.matches(':popover-open')) el.value.hidePopover();
}

/** Opens at a viewport point, kept inside the window. */
function openAt(x: number, y: number) {
  const m = el.value;
  if (!m) return;
  m.setAttribute('data-at-pointer', '');
  close();
  m.style.left = '0px';
  m.style.top = '0px';
  m.showPopover();
  const r = m.getBoundingClientRect();
  m.style.left = `${Math.max(8, Math.min(x, window.innerWidth - r.width - 8))}px`;
  m.style.top = `${Math.max(8, Math.min(y, window.innerHeight - r.height - 8))}px`;
}

function own(target: EventTarget | null): HTMLElement | null {
  const item = (target as HTMLElement | null)?.closest?.<HTMLElement>('.yk21w-menu-item') ?? null;
  return item && item.closest('.yk21w-menu') === el.value ? item : null;
}

function closeRoot() {
  let root = el.value as HTMLElement;
  let up = root.parentElement?.closest<HTMLElement>('.yk21w-menu');
  while (up) {
    root = up;
    up = root.parentElement?.closest<HTMLElement>('.yk21w-menu');
  }
  if (root.matches(':popover-open')) root.hidePopover();
}

function openSub(item: HTMLElement, focusFirst: boolean) {
  const sub = submenuOf(item);
  if (!sub) return;
  if (!sub.matches(':popover-open')) sub.showPopover();
  item.setAttribute('aria-expanded', 'true');
  if (focusFirst) menuItems(sub)[0]?.focus();
}

function onToggle(e: Event) {
  const m = el.value!;
  if (e.target !== m) return;
  const isOpen = (e as ToggleEvent).newState === 'open';
  trigger?.setAttribute('aria-expanded', String(isOpen));
  if (isOpen) menuItems(m)[0]?.focus({ preventScroll: true });
  else {
    m.parentElement?.closest(SUBMENU)?.querySelector('.yk21w-menu-item')?.setAttribute('aria-expanded', 'false');
    if (m.contains(document.activeElement)) trigger?.focus({ preventScroll: true });
  }
}

function onClick(e: MouseEvent) {
  const item = own(e.target);
  if (!item || (item as HTMLButtonElement).disabled || item.getAttribute('aria-disabled') === 'true') return;
  if (submenuOf(item)) return openSub(item, false);
  if (item.getAttribute('role') === 'menuitemcheckbox' || item.hasAttribute('data-keep-open')) return;
  closeRoot();
}

function onHover(e: PointerEvent) {
  const item = own(e.target);
  if (!item) return;
  clearTimeout(hoverTimer);
  hoverTimer = setTimeout(() => {
    const sub = submenuOf(item);
    el.value?.querySelectorAll<HTMLElement>(`${SUBMENU} > .yk21w-menu:popover-open`).forEach((s) => {
      if (s !== sub && s.parentElement?.closest('.yk21w-menu') === el.value) s.hidePopover();
    });
    if (sub) openSub(item, false);
  }, 120);
}

function onKey(e: KeyboardEvent) {
  const m = el.value!;
  const target = e.target as HTMLElement;
  if (target.closest('.yk21w-menu') !== m) return;
  const list = menuItems(m);
  const i = list.indexOf(target);
  const key = e.key;
  if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Home' || key === 'End') {
    e.preventDefault();
    const n = key === 'Home' ? 0 : key === 'End' ? list.length - 1 : i + (key === 'ArrowDown' ? 1 : -1);
    list[(n + list.length) % list.length]?.focus();
  } else if (key === 'ArrowRight') {
    if (submenuOf(target)) {
      e.preventDefault();
      openSub(target, true);
    } else if (trigger?.classList.contains('yk21w-menubar-trigger')) {
      e.preventDefault();
      moveInBar(trigger, 1);
    }
  } else if (key === 'ArrowLeft') {
    const parent = m.parentElement?.closest(SUBMENU);
    if (parent) {
      e.preventDefault();
      close();
      parent.querySelector<HTMLElement>('.yk21w-menu-item')?.focus();
    } else if (trigger?.classList.contains('yk21w-menubar-trigger')) {
      e.preventDefault();
      moveInBar(trigger, -1);
    }
  } else if (key === 'Tab') closeRoot();
  else if (key.length === 1 && /\S/.test(key)) typeAhead(list, i, key)?.focus();
}

defineExpose({ element: el, open, close, openAt, setTrigger });
</script>

<template>
  <div ref="el" class="yk21w-menu" popover="auto" role="menu" :aria-label="label" @toggle="onToggle" @click="onClick" @keydown="onKey" @pointerover="onHover">
    <slot />
  </div>
</template>
