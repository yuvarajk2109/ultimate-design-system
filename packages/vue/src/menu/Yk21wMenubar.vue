<script setup lang="ts">
/** Persistent row of menus holding .yk21w-menubar-anchor wrappers with v-yk21w-menubar-trigger buttons. */
defineProps<{ label: string }>();

function onKey(e: KeyboardEvent) {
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

function onHover(e: PointerEvent) {
  const t = (e.target as HTMLElement).closest?.<HTMLButtonElement>('.yk21w-menubar-trigger');
  if (!t || t.getAttribute('aria-expanded') === 'true') return;
  if (t.closest('.yk21w-menubar')?.querySelector('.yk21w-menubar-trigger[aria-expanded="true"]')) (t.popoverTargetElement as HTMLElement | null)?.showPopover();
}
</script>

<template>
  <div class="yk21w-menubar" role="menubar" :aria-label="label" @keydown="onKey" @pointerover="onHover"><slot /></div>
</template>
