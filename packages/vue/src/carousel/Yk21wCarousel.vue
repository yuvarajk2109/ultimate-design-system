<script setup lang="ts">
/**
 * Horizontal slides with swipe, buttons, dots and optional autoplay. Slides are .yk21w-carousel-slide elements in the slot.
 * <Yk21wCarousel label="Highlights" :autoplay="5000" loop>...</Yk21wCarousel>
 * Needs folders: icon-button, icon, core.
 */
import { onBeforeUnmount, onMounted, ref } from 'vue';
import Yk21wIconButton from '../icon-button/Yk21wIconButton.vue';

const props = withDefaults(defineProps<{ label: string; autoplay?: number; loop?: boolean }>(), { autoplay: 0 });
const track = ref<HTMLElement>();
const count = ref(0);
const current = ref(0);
const atEnd = ref(false);
const playing = ref(true);
const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
let held = false;
let timer: ReturnType<typeof setInterval> | undefined;
let raf = 0;

const slides = () => Array.from(track.value?.querySelectorAll<HTMLElement>('.yk21w-carousel-slide') || []);

function sync() {
  const t = track.value;
  const list = slides();
  if (!t || !list.length) return;
  const base = list[0].offsetLeft;
  let best = 0;
  list.forEach((s, n) => {
    if (Math.abs(s.offsetLeft - base - t.scrollLeft) < Math.abs(list[best].offsetLeft - base - t.scrollLeft)) best = n;
  });
  current.value = best;
  atEnd.value = t.scrollLeft >= t.scrollWidth - t.clientWidth - 2 || best === list.length - 1;
}

function goTo(n: number) {
  const list = slides();
  if (!track.value || !list.length) return;
  if (n >= list.length || (n > current.value && atEnd.value)) n = props.loop ? 0 : list.length - 1;
  if (n < 0) n = props.loop ? list.length - 1 : 0;
  track.value.scrollTo({ left: list[n].offsetLeft - list[0].offsetLeft });
}

function onScroll() {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(sync);
}

function start() {
  clearInterval(timer);
  if (props.autoplay && !reduced && playing.value && !held) timer = setInterval(() => goTo(current.value + 1), props.autoplay);
}

function hold(on: boolean) {
  held = on;
  start();
}

function togglePlay() {
  playing.value = !playing.value;
  start();
}

onMounted(() => {
  const list = slides();
  list.forEach((s, n) => {
    s.setAttribute('role', 'group');
    s.setAttribute('aria-roledescription', 'slide');
    s.setAttribute('aria-label', `${n + 1} of ${list.length}`);
  });
  count.value = list.length;
  sync();
  start();
});
onBeforeUnmount(() => clearInterval(timer));
defineExpose({ goTo });
</script>

<template>
  <div class="yk21w-carousel" role="region" aria-roledescription="carousel" :aria-label="label" @mouseenter="hold(true)" @mouseleave="hold(false)" @focusin="hold(true)" @focusout="hold(false)">
    <div ref="track" class="yk21w-carousel-track" @scroll="onScroll"><slot /></div>
    <div class="yk21w-carousel-controls">
      <div class="yk21w-carousel-dots">
        <button v-for="n in count" :key="n" type="button" class="yk21w-carousel-dot" :aria-current="n - 1 === current ? 'true' : undefined" :aria-label="`Go to slide ${n}`" @click="goTo(n - 1)"></button>
      </div>
      <div class="yk21w-carousel-buttons">
        <Yk21wIconButton v-if="autoplay && !reduced" :icon="playing ? 'pause' : 'play'" :label="playing ? 'Pause slides' : 'Play slides'" variant="secondary" size="sm" @click="togglePlay" />
        <Yk21wIconButton icon="chevron-left" label="Previous slide" variant="secondary" size="sm" :disabled="!loop && current === 0" @click="goTo(current - 1)" />
        <Yk21wIconButton icon="chevron-right" label="Next slide" variant="secondary" size="sm" :disabled="!loop && atEnd" @click="goTo(current + 1)" />
      </div>
    </div>
  </div>
</template>
