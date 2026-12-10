<script setup lang="ts">
/**
 * A menu item. `type` gives a checkbox or radio item; radios need a `value` inside a Yk21wMenuGroup.
 * <Yk21wMenuItem @select="rename">Rename</Yk21wMenuItem>
 */
import { computed, inject, onMounted, ref } from 'vue';
import { MENU_GROUP } from './directives';

const props = withDefaults(defineProps<{ type?: 'item' | 'checkbox' | 'radio'; value?: string; tone?: 'error'; keepOpen?: boolean; disabled?: boolean }>(), {
  type: 'item',
  value: '',
});
const checked = defineModel<boolean>('checked', { default: false });
const emit = defineEmits<{ select: [] }>();
const group = inject(MENU_GROUP, null);
const el = ref<HTMLButtonElement>();
const hasSubmenu = ref(false);

const role = computed(() => ({ item: 'menuitem', checkbox: 'menuitemcheckbox', radio: 'menuitemradio' })[props.type]);
const isChecked = computed(() => (props.type === 'radio' && group ? group.value === props.value : checked.value));

onMounted(() => {
  const anchor = el.value?.parentElement;
  hasSubmenu.value = !!anchor?.classList.contains('yk21w-submenu-anchor') && anchor.firstElementChild === el.value;
  if (hasSubmenu.value) {
    el.value!.setAttribute('aria-haspopup', 'menu');
    el.value!.setAttribute('aria-expanded', 'false');
  }
});

function activate() {
  if (props.disabled || hasSubmenu.value) return;
  if (props.type === 'checkbox') checked.value = !checked.value;
  else if (props.type === 'radio') {
    if (group) group.value = props.value;
    else checked.value = true;
  }
  emit('select');
}
</script>

<template>
  <button
    ref="el"
    type="button"
    class="yk21w-menu-item"
    :class="{ 'yk21w-menu-item-error': tone === 'error' }"
    :role="role"
    :aria-checked="type === 'item' ? undefined : isChecked"
    :data-keep-open="keepOpen ? '' : undefined"
    :disabled="disabled"
    @click="activate"
  ><slot /></button>
</template>
