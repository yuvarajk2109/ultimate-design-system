<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { nextTick, ref } from 'vue';
import { Yk21wAvatar, Yk21wIcon, Yk21wMessageScroller } from 'yk21.web-vue';

interface Msg {
  id: string;
  who: string;
  text: string;
  mine: boolean;
  typing?: boolean;
}

const scroller = ref<InstanceType<typeof Yk21wMessageScroller>>();
const composer = ref('How do I change the primary colour?');
const note = ref('');
const msg = (n: number): Msg => ({ id: `m${n}`, who: n % 2 === 0 ? 'You' : 'Grace', text: `Message ${n} about tokens, spacing and the showcase.`, mine: n % 2 === 0 });
const range = (from: number, to: number) => Array.from({ length: to - from }, (_, k) => msg(from + k));
const messages = ref<Msg[]>(range(40, 50));
let lowest = 40;
let historyLeft = 3;
let next = 1000;

function more() {
  setTimeout(() => {
    if (!historyLeft--) return scroller.value?.endHistory();
    const older = range(lowest - 5, lowest);
    lowest -= 5;
    scroller.value?.prepend(() => (messages.value = [...older, ...messages.value]));
  }, 600);
}

function jump(e: Event) {
  const id = (e.target as HTMLSelectElement).value;
  const el = id && document.getElementById(`demo-ms-${id}`);
  if (el) scroller.value?.jumpTo(el);
}

function transcript() {
  note.value = 'Saved transcript from yesterday';
  messages.value = range(1, 13);
  lowest = 1;
  historyLeft = 0;
  scroller.value?.reset();
}

async function send() {
  const text = composer.value.trim() || 'Tell me more.';
  composer.value = '';
  const mineId = `m${next++}`;
  const replyId = `m${next++}`;
  messages.value = [...messages.value, { id: mineId, who: 'You', text, mine: true }, { id: replyId, who: 'Grace', text: '', mine: false, typing: true }];
  await nextTick();
  const turn = document.getElementById(`demo-ms-${mineId}`);
  if (turn) scroller.value?.anchor(turn);
  const words = 'Change one value, --yk21w-primary-seed, and every primary shade, the neutral tint, the header and the footer follow. Keep its lightness between 48 and 56 percent so white text stays readable on buttons. Everything else reads from semantic tokens, so nothing needs editing by hand.'.split(' ');
  let w = 0;
  const t = setInterval(() => {
    w++;
    messages.value = messages.value.map((m) => (m.id === replyId ? { ...m, typing: false, text: words.slice(0, w).join(' ') } : m));
    if (w >= words.length) clearInterval(t);
  }, 70);
}
</script>

<template>
  <DemoBlock block="default"><h2>Stream, History and Jump</h2><div class="sc-preview sc-preview-plain sc-preview-stack">
    <div class="yk21w-button-group">
      <select class="yk21w-select yk21w-select-sm" aria-label="Jump to message" style="width: auto" @change="jump">
        <option value="">Jump to a message</option>
        <option v-for="m in messages" :key="m.id" :value="m.id">Message {{ m.id.replace('m', '') }}</option>
      </select>
      <button class="yk21w-button yk21w-button-secondary yk21w-button-sm" @click="transcript">Open saved transcript</button>
    </div>
    <Yk21wMessageScroller ref="scroller" class="sc-w-full" style="height: 420px" history @load-history="more">
      <p v-if="note" class="yk21w-marker-note">{{ note }}</p>
      <div v-for="m in messages" :key="m.id" class="yk21w-message" :class="{ 'yk21w-message-end': m.mine }" :id="`demo-ms-${m.id}`">
        <Yk21wAvatar v-if="!m.mine" size="sm" :name="m.who" />
        <div class="yk21w-message-body">
          <div class="yk21w-message-header"><span class="yk21w-message-author">{{ m.who }}</span></div>
          <div class="yk21w-bubble" :class="{ 'yk21w-bubble-primary': m.mine }">
            <span v-if="m.typing" class="yk21w-spinner yk21w-spinner-sm" role="status" aria-label="Typing"></span><template v-else>{{ m.text }}</template>
          </div>
        </div>
      </div>
      <template #composer>
        <form class="yk21w-scroller-composer" @submit.prevent="send">
          <input v-model="composer" class="yk21w-input" aria-label="Message" placeholder="Ask something" />
          <button class="yk21w-button"><Yk21wIcon name="send" />Send</button>
        </form>
      </template>
    </Yk21wMessageScroller>
  </div></DemoBlock>
</template>
