<script setup lang="ts">
/**
 * Chat scroll container. Follows new content while the reader is at the bottom, offers a jump button when not,
 * anchors a new turn to the top, keeps its place when history is prepended and jumps to any message.
 * Messages go in the default slot; the composer form goes in the #composer slot.
 * Needs folders: icon.
 */
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import Yk21wIcon from '../icon/Yk21wIcon.vue';

defineProps<{ history?: boolean }>();
const emit = defineEmits<{ loadHistory: [] }>();
const NEAR = 32;
const viewport = ref<HTMLElement>();
const content = ref<HTMLElement>();
const top = ref<HTMLElement>();
const spacer = ref<HTMLElement>();
const away = ref(false);
const done = ref(false);
const anchored = ref(false);
let anchorEl: HTMLElement | null = null;
let follow = true;
let loading = false;
let frame = 0;
let ro: ResizeObserver | undefined;
let io: IntersectionObserver | undefined;

const vp = () => viewport.value!;

function toBottom(smooth = true) {
  vp().scrollTo({ top: vp().scrollHeight, behavior: smooth ? 'smooth' : 'instant' });
  follow = true;
}

function sizeSpacer() {
  const turn = anchorEl;
  const s = spacer.value;
  if (!turn || !turn.isConnected || !s || !content.value) return;
  const style = getComputedStyle(content.value);
  const gap = parseFloat(style.rowGap) || 0;
  const padTop = parseFloat(style.paddingTop) || 0;
  const below = s.offsetTop - turn.offsetTop - gap;
  s.style.height = `${Math.max(0, vp().clientHeight - below - padTop * 2 - gap)}px`;
}

/** Scrolls a new turn to the top and keeps it there while the reply streams in below. */
async function anchor(turn: HTMLElement) {
  anchorEl = turn;
  follow = false;
  anchored.value = true;
  await nextTick();
  sizeSpacer();
  const pad = parseFloat(getComputedStyle(content.value!).paddingTop) || 0;
  vp().scrollTo({ top: turn.offsetTop - content.value!.offsetTop - pad, behavior: 'smooth' });
}

/** Run your update that adds older messages; the view keeps its place. */
async function prepend(update: () => void) {
  const before = vp().scrollHeight;
  update();
  await nextTick();
  vp().scrollTop += vp().scrollHeight - before;
  loading = false;
}

/** Marks the start of the conversation as reached. */
function endHistory() {
  done.value = true;
  loading = false;
}

/** Starts over, for example after opening a saved transcript. */
async function reset() {
  anchorEl = null;
  anchored.value = false;
  done.value = false;
  await nextTick();
  toBottom(false);
}

function jumpTo(target: HTMLElement) {
  target.scrollIntoView({ block: 'center', behavior: 'smooth' });
  target.removeAttribute('data-highlight');
  void target.offsetWidth;
  target.setAttribute('data-highlight', '');
  setTimeout(() => target.removeAttribute('data-highlight'), 1700);
}

function latest() {
  anchorEl = null;
  anchored.value = false;
  toBottom(true);
}

function onScroll() {
  const v = viewport.value;
  if (!v) return;
  const near = v.scrollHeight - v.scrollTop - v.clientHeight < NEAR;
  follow = near && !anchorEl;
  away.value = !near;
}

onMounted(() => {
  ro = new ResizeObserver(() => {
    // Defer so resizing the spacer never loops inside the observer.
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      if (!viewport.value) return;
      sizeSpacer();
      if (follow) viewport.value.scrollTop = viewport.value.scrollHeight;
    });
  });
  ro.observe(content.value!);
  if (top.value) {
    io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading && !done.value) {
          loading = true;
          emit('loadHistory');
        }
      },
      { root: vp() }
    );
    io.observe(top.value);
  }
  toBottom(false);
});
onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  ro?.disconnect();
  io?.disconnect();
});

defineExpose({ toBottom, anchor, prepend, endHistory, reset, jumpTo });
</script>

<template>
  <div class="yk21w-scroller" :data-away="away ? '' : undefined">
    <div ref="viewport" class="yk21w-scroller-viewport" @scroll="onScroll">
      <div ref="content" class="yk21w-scroller-content">
        <div v-if="history" ref="top" class="yk21w-scroller-history">
          <template v-if="done">Start of the conversation</template>
          <span v-else class="yk21w-spinner yk21w-spinner-sm" role="status" aria-label="Loading earlier messages"></span>
        </div>
        <slot />
        <div v-if="anchored" ref="spacer" class="yk21w-scroller-spacer" aria-hidden="true"></div>
      </div>
    </div>
    <button type="button" class="yk21w-button yk21w-button-secondary yk21w-button-sm yk21w-scroller-jump" @click="latest"><Yk21wIcon name="arrow-down" />Latest</button>
    <slot name="composer" />
  </div>
</template>
