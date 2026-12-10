<script setup lang="ts">
import DemoBlock from '../DemoBlock.vue';
import { reactive, ref } from 'vue';
import { Yk21wDialog, Yk21wIcon, Yk21wIconButton, type Tone } from 'yk21.web-vue';
const edit = ref(false);
const openAlert = reactive<Record<string, boolean>>({});
const openSheet = reactive<Record<string, boolean>>({});
const sheets = ['side', 'bottom'] as const;
const statuses = ['Open', 'In review', 'Closed'];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const alerts: { tone: Tone; title: string; text: string; action: string }[] = [
  { tone: 'info', title: 'Update Available', text: 'Version 2 is ready to install. It takes about a minute.', action: 'Install' },
  { tone: 'success', title: 'Payment Received', text: 'Your invoice has been paid in full.', action: 'Done' },
  { tone: 'warning', title: 'Unsaved Changes', text: 'Leaving now discards your edits.', action: 'Leave anyway' },
  { tone: 'error', title: 'Delete Project', text: 'This removes the project and its files for everyone. It cannot be undone.', action: 'Delete' },
];
</script>

<template>
  <DemoBlock block="standard"><h2>Standard</h2><div class="sc-preview">
    <button class="yk21w-button" @click="edit = true">Edit profile</button>
    <Yk21wDialog v-model:open="edit" aria-labelledby="demo-dlg-t" v-slot="{ close }">
      <div class="yk21w-dialog-header"><h2 id="demo-dlg-t">Edit Profile</h2><Yk21wIconButton icon="x" label="Close" @click="close()" /></div>
      <div class="yk21w-dialog-content"><form class="yk21w-form" method="dialog" id="demo-dlg-f">
        <div class="yk21w-field"><label class="yk21w-label" for="demo-d1">Name</label><input class="yk21w-input" id="demo-d1" value="Ada Lovelace" /></div>
        <div class="yk21w-field"><label class="yk21w-label" for="demo-d2">Bio</label><textarea class="yk21w-textarea" id="demo-d2"></textarea></div>
      </form></div>
      <div class="yk21w-dialog-footer"><button class="yk21w-button yk21w-button-secondary" @click="close()">Cancel</button><button class="yk21w-button" form="demo-dlg-f" value="save">Save</button></div>
    </Yk21wDialog>
  </div></DemoBlock>
  <DemoBlock block="alert"><h2>Alert Dialog</h2><div class="sc-preview">
    <template v-for="a in alerts" :key="a.tone">
      <button class="yk21w-button yk21w-button-secondary" :class="`yk21w-button-${a.tone}`" @click="openAlert[a.tone] = true">{{ cap(a.tone) }}</button>
      <Yk21wDialog v-model:open="openAlert[a.tone]" alert size="sm" :tone="a.tone" :aria-labelledby="`demo-alert-${a.tone}`" v-slot="{ close }">
        <div class="yk21w-dialog-header"><Yk21wIcon :name="a.tone" /><h2 :id="`demo-alert-${a.tone}`">{{ a.title }}</h2></div>
        <div class="yk21w-dialog-content"><p class="yk21w-muted">{{ a.text }}</p></div>
        <div class="yk21w-dialog-footer">
          <button v-if="a.tone !== 'success'" class="yk21w-button yk21w-button-secondary" @click="close('cancel')">Cancel</button>
          <button class="yk21w-button" :class="{ 'yk21w-button-error': a.tone === 'error', 'yk21w-button-warning': a.tone === 'warning' }" @click="close('confirm')">{{ a.action }}</button>
        </div>
      </Yk21wDialog>
    </template>
  </div></DemoBlock>
  <DemoBlock block="sheet"><h2>Side and Bottom Sheets</h2><div class="sc-preview">
    <template v-for="p in sheets" :key="p">
      <button class="yk21w-button yk21w-button-secondary" @click="openSheet[p] = true">Open {{ p }} sheet</button>
      <Yk21wDialog v-model:open="openSheet[p]" :placement="p" :aria-labelledby="`demo-sheet-${p}`" v-slot="{ close }">
        <div class="yk21w-dialog-header"><h2 :id="`demo-sheet-${p}`">Filters</h2><Yk21wIconButton icon="x" label="Close" @click="close()" /></div>
        <div class="yk21w-dialog-content"><div class="yk21w-choice-group">
          <label v-for="(s, n) in statuses" :key="s" class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox" :checked="n < 2" />{{ s }}</label>
        </div></div>
        <div class="yk21w-dialog-footer"><button class="yk21w-button yk21w-button-secondary" @click="close()">Reset</button><button class="yk21w-button" @click="close()">Apply</button></div>
      </Yk21wDialog>
    </template>
  </div></DemoBlock>
</template>
