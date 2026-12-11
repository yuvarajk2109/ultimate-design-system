# Message Scroller

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Chat scroll container.

Variants and properties: Anchors turns; follows streamed responses; loads history without jumping; jumps to any message; opens saved transcripts.

## Usage

- The scroller fills the height of its parent and scrolls inside it, so give the parent a height, such as 70dvh or the rest of a page.
- It follows new messages while the reader is at the bottom. After the user sends a message, call toBottom() so it shows even if they had scrolled up.
- For older messages, add them inside prepend() so the reader keeps their place, and call endHistory() when there are none left.
- The composer is a form with an input and a primary Icon Button with type="submit" and the send icon, or a primary button with a label.

## Stream, History and Jump

HTML

```html
<div class="yk21w-button-group">
  <select class="yk21w-select yk21w-select-sm" id="ms-jump" aria-label="Jump to message">
    <option value>Jump to a message</option>
  </select>
  <button class="yk21w-button yk21w-button-secondary yk21w-button-sm" id="ms-load">Open saved transcript</button>
</div>
<div class="yk21w-scroller" data-yk21w-scroller data-history id="ms">
  <div class="yk21w-scroller-viewport">
    <div class="yk21w-scroller-content"></div>
  </div>
  <form class="yk21w-scroller-composer" id="ms-form">
    <input class="yk21w-input" aria-label="Message" placeholder="Ask something" value="How do I change the primary colour?">
    <button class="yk21w-button">
      <svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-send"></use></svg>
      Send
    </button>
  </form>
</div>
```

Angular (import from `yk21.web/angular`)

```ts
import { Component, signal, viewChild } from '@angular/core';
import { Yk21wIconButton, Yk21wMessageScroller } from 'yk21.web/angular';

interface Turn { id: number; text: string; mine: boolean }

@Component({
  selector: 'app-chat',
  imports: [Yk21wMessageScroller, Yk21wIconButton],
  // The scroller fills its parent's height, so give it one.
  host: { style: 'display: block; block-size: 70dvh' },
  template: `
    <div yk21wMessageScroller history (loadHistory)="loadOlder()" style="block-size: 100%">
      @for (m of messages(); track m.id) {
        <div class="yk21w-message" [class.yk21w-message-end]="m.mine">
          <div class="yk21w-message-body"><div class="yk21w-bubble" [class.yk21w-bubble-primary]="m.mine">{{ m.text }}</div></div>
        </div>
      }
      <form class="yk21w-scroller-composer" (submit)="send($event, draft.value); draft.value = ''">
        <input #draft class="yk21w-input" aria-label="Message" placeholder="Write a message" />
        <span yk21wIconButton icon="send" label="Send message" variant="primary" type="submit"></span>
      </form>
    </div>
  `,
})
export class Chat {
  private readonly scroller = viewChild.required(Yk21wMessageScroller);
  readonly messages = signal<Turn[]>([]);

  send(e: Event, text: string): void {
    e.preventDefault();
    if (!text.trim()) return;
    this.messages.update((list) => [...list, { id: Date.now(), text, mine: true }]);
    // Follows new messages only while the reader is at the bottom; after sending, always go there.
    this.scroller().toBottom();
  }

  loadOlder(): void {
    const older: Turn[] = [];
    this.scroller().prepend(() => this.messages.update((list) => [...older, ...list]));
    if (!older.length) this.scroller().endHistory();
  }
}
```

Vue (import from `yk21.web/vue`)

```vue
<script setup lang="ts">
import { ref, useTemplateRef } from 'vue';
import { Yk21wIconButton, Yk21wMessageScroller } from 'yk21.web/vue';

interface Turn { id: number; text: string; mine: boolean }
const scroller = useTemplateRef<InstanceType<typeof Yk21wMessageScroller>>('scroller');
const messages = ref<Turn[]>([]);
const draft = ref('');

function send() {
  if (!draft.value.trim()) return;
  messages.value.push({ id: Date.now(), text: draft.value, mine: true });
  draft.value = '';
  // Follows new messages only while the reader is at the bottom; after sending, always go there.
  scroller.value?.toBottom();
}

function loadOlder() {
  const older: Turn[] = [];
  scroller.value?.prepend(() => messages.value.unshift(...older));
  if (!older.length) scroller.value?.endHistory();
}
</script>

<template>
  <!-- The scroller fills its parent's height, so give it one -->
  <div class="chat">
    <Yk21wMessageScroller ref="scroller" history style="block-size: 100%" @load-history="loadOlder">
      <div v-for="m in messages" :key="m.id" class="yk21w-message" :class="{ 'yk21w-message-end': m.mine }">
        <div class="yk21w-message-body"><div class="yk21w-bubble" :class="{ 'yk21w-bubble-primary': m.mine }">{{ m.text }}</div></div>
      </div>
      <template #composer>
        <form class="yk21w-scroller-composer" @submit.prevent="send">
          <input v-model="draft" class="yk21w-input" aria-label="Message" placeholder="Write a message" />
          <Yk21wIconButton icon="send" label="Send message" variant="primary" type="submit" />
        </form>
      </template>
    </Yk21wMessageScroller>
  </div>
</template>

<style scoped>
.chat { block-size: 70dvh; }
</style>
```

## Plain JavaScript

The showcase drives this demo with the code below; plain HTML projects use the same `window.yk21w` calls and events. `root` is the page, and an element found by a `#sc-…` id is the element your own page provides. `S.icon(name)` and `i(name)` stand for `<svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-name"></use></svg>`. Angular and Vue projects use the components above instead.

```js
function mount(root) {
  var y = window.yk21w;
  var el = root.querySelector('#sc-ms');
  var count = 0;
  var history = 3;
  function msg(n) {
    count++;
    var who = n % 2 ? 'Grace' : 'You';
    return chatTurn(who, 'Message ' + n + ' about tokens, spacing and the showcase.', who === 'You').replace('class="yk21w-message', 'id="sc-ms-' + n + '" class="yk21w-message');
  }
  var start = 40;
  var html = '';
  for (var n = start; n < start + 10; n++) html += msg(n);
  y.scroller.load(el, html);
  var lowest = start;
  function fillJump() {
    var sel = root.querySelector('#sc-ms-jump');
    sel.innerHTML = '<option value="">Jump to a message</option>' + Array.prototype.map.call(el.querySelectorAll('.yk21w-message[id]'), function (m) { return '<option value="' + m.id + '">' + m.id.replace('sc-ms-', 'Message ') + '</option>'; }).join('');
  }
  fillJump();
  el.addEventListener('yk21w-load-history', function () {
    setTimeout(function () {
      if (!history--) { y.scroller.end(el); return; }
      var h = '';
      for (var k = lowest - 5; k < lowest; k++) h += msg(k);
      lowest -= 5;
      y.scroller.prepend(el, h);
      fillJump();
    }, 600);
  });
  root.querySelector('#sc-ms-jump').addEventListener('change', function (e) { if (e.target.value) y.scroller.jumpTo(el, e.target.value); });
  root.querySelector('#sc-ms-load').addEventListener('click', function () {
    var t = '<p class="yk21w-marker-note">Saved transcript from yesterday</p>';
    for (var k = 1; k <= 12; k++) t += msg(k);
    lowest = 1;
    history = 0;
    y.scroller.load(el, t);
    fillJump();
  });
  root.querySelector('#sc-ms-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var input = e.target.querySelector('input');
    var text = input.value.trim() || 'Tell me more.';
    input.value = '';
    var turn = y.scroller.append(el, chatTurn('You', S.escape(text), true));
    y.scroller.anchor(el, turn);
    var reply = y.scroller.append(el, chatTurn('Grace', '<span class="yk21w-spinner yk21w-spinner-sm" role="status" aria-label="Typing"></span>', false));
    var bubble = reply.querySelector('.yk21w-bubble');
    var words = 'Change one value, --yk21w-primary-seed, and every primary shade follows, while backgrounds, the header and the footer stay neutral. Keep its lightness between 48 and 56 percent so white text stays readable on buttons. Everything else reads from semantic tokens, so nothing needs editing by hand.'.split(' ');
    var w = 0;
    bubble.textContent = '';
    var t = setInterval(function () {
      bubble.textContent += (w ? ' ' : '') + words[w++];
      if (w >= words.length) clearInterval(t);
    }, 70);
  });
}
```
