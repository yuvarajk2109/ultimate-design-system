// Vue mode: usage snippets, keyed by page id then block id. Import each component from 'yk21.web/vue'.
// A string is highlighted as a Vue template; { lang, code } picks another language.
(function () {
  var ts = function (code) { return { lang: 'ts', code: code }; };

  window.Showcase.snippets.vue = {
    attachment: {
      states: `<ul class="yk21w-attachment-list">
  <Yk21wAttachment name="quarterly-report.pdf" :size="2516582" state="done" downloadable @download="save" @remove="drop" />
  <Yk21wAttachment name="brand-guidelines.zip" :size="18874368" state="uploading" :progress="64" />
  <Yk21wAttachment name="holiday-video.mov" :size="1288490188" state="failed" message="Larger than 500 MB" @retry="retry" />
</ul>`,
      image: `<ul class="yk21w-attachment-list">
  <Yk21wAttachment variant="image" name="photo-1.jpg" :size="2202009" :src="previewUrl" @remove="drop" />
</ul>`,
    },
    avatar: {
      sizes: `<Yk21wAvatar name="Ada Lovelace" size="sm" />
<Yk21wAvatar name="Ada Lovelace" size="xl" />
<!-- A failed image falls back to the initials -->
<Yk21wAvatar name="Grace Hopper" src="/photos/grace.jpg" />
<Yk21wAvatar size="lg" label="Unknown user"><Yk21wIcon name="user" /></Yk21wAvatar>`,
      group: `<div class="yk21w-avatar-group">
  <Yk21wAvatar v-for="p in people" :key="p" :name="p" />
  <span class="yk21w-tooltip"><span class="yk21w-avatar yk21w-avatar-more" role="img" aria-label="Three more people" tabindex="0">+3</span><span class="yk21w-tooltip-content" role="tooltip">Three more people</span></span>
</div>`,
    },
    calendar: {
      single: `<Yk21wCalendar bordered v-model="due" />`,
      range: `<Yk21wCalendar bordered mode="range" :min="today" :max="inSixtyDays" v-model:start="from" v-model:end="to" @picked="onPick" />`,
    },
    carousel: {
      default: `<Yk21wCarousel label="Highlights" :autoplay="5000" loop>
  <div v-for="s in slides" :key="s.title" class="yk21w-carousel-slide">...</div>
</Yk21wCarousel>`,
      multi: `<Yk21wCarousel class="yk21w-carousel-multi" label="Projects">
  <div class="yk21w-carousel-slide">...</div>
</Yk21wCarousel>`,
    },
    'code-block': {
      header: `<Yk21wCodeBlock lang="ts" title="use-save.ts" line-numbers :code="source" />`,
      languages: `<Yk21wCodeBlock lang="html" :code="markup" />
<Yk21wCodeBlock lang="css" :code="styles" />`,
      terminal: `<!-- Lines starting with "$ " are commands; only they are copied -->
<Yk21wCodeBlock mode="terminal" title="Terminal" icon="terminal" copy-label="Copy commands" :code="session" />`,
      diff: `<!-- Lines start with +, - or a space -->
<Yk21wCodeBlock lang="css" mode="diff" :code="change" />`,
    },
    combobox: {
      single: `<Yk21wCombobox label="Framework" placeholder="Search frameworks" :options="frameworks" v-model="framework" />`,
      multiple: `<Yk21wCombobox label="Tech stack" placeholder="Type and press Enter" multiple free :options="frameworks" v-model="stack" />`,
    },
    command: {
      default: `<button class="yk21w-button yk21w-button-secondary" @click="palette?.open()"><Yk21wIcon name="search" />Open the palette</button>
<!-- items: { value, label, group, icon, hint, keywords }[] -->
<Yk21wCommand ref="palette" label="Go to page" shortcut="k" :items="pages" @command="go" />`,
    },
    'context-menu': {
      default: `<div class="yk21w-context-area" v-yk21w-context-menu="() => actions">Right click anywhere in this area</div>
<Yk21wMenu ref="actions" label="Actions">
  <Yk21wMenuItem @select="rename"><Yk21wIcon name="edit" />Rename<span class="yk21w-menu-shortcut">F2</span></Yk21wMenuItem>
  <Yk21wMenuItem disabled><Yk21wIcon name="lock" />Lock</Yk21wMenuItem>
  <hr class="yk21w-menu-separator" />
  <Yk21wMenuItem type="checkbox" v-model:checked="grid">Show grid</Yk21wMenuItem>
  <Yk21wMenuItem tone="error"><Yk21wIcon name="trash" />Delete</Yk21wMenuItem>
</Yk21wMenu>`,
    },
    'data-table': {
      default: `<script setup lang="ts">
import { ref } from 'vue';
import { Yk21wDataTable, Yk21wIcon, type DataColumn, type DataFilter } from 'yk21.web/vue';

// key names a field of each row; align 'end' right-aligns figures.
const columns: DataColumn[] = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'team', label: 'Team', sortable: true },
  { key: 'status', label: 'Status' },
  { key: 'commits', label: 'Commits', sortable: true, align: 'end' },
];
// Each filter is a dropdown over one column's exact values.
const filters: DataFilter[] = [{ key: 'team', label: 'Team', options: ['Design', 'Engineering', 'Support'] }];
const people = [{ name: 'Ada Lovelace', team: 'Engineering', status: 'Active', commits: 1204 }];
const tone: Record<string, string> = { Active: 'yk21w-success', Away: 'yk21w-warning' };
const icon: Record<string, string> = { Active: 'success', Away: 'warning' };
// Slot values are unknown to TypeScript, so cells convert them before use.
const picked = ref<Record<string, unknown>[]>([]);
</script>

<template>
  <Yk21wDataTable :columns="columns" :rows="people" :filters="filters" selectable search-label="Search people" @selection-change="picked = $event">
    <template #cell-status="{ value }">
      <span class="yk21w-marker-status" :class="tone[String(value)]"><Yk21wIcon :name="icon[String(value)] ?? 'clock'" />{{ value }}</span>
    </template>
  </Yk21wDataTable>
</template>`,
    },
    'date-picker': {
      single: `<label class="yk21w-label" for="due">Due date</label>
<Yk21wDatePicker input-id="due" presets v-model="due" />`,
      range: `<label class="yk21w-label" for="period">Reporting period</label>
<Yk21wDatePicker input-id="period" mode="range" presets placeholder="Pick a date range" v-model:start="from" v-model:end="to" />`,
    },
    dialog: {
      standard: `<button class="yk21w-button" @click="editing = true">Edit profile</button>
<Yk21wDialog v-model:open="editing" aria-labelledby="edit-title" @closed="onClose" v-slot="{ close }">
  <div class="yk21w-dialog-header"><h2 id="edit-title">Edit Profile</h2><Yk21wIconButton icon="x" label="Close" @click="close()" /></div>
  <div class="yk21w-dialog-content">...</div>
  <div class="yk21w-dialog-footer">
    <button class="yk21w-button yk21w-button-secondary" @click="close()">Cancel</button>
    <button class="yk21w-button" @click="close('save')">Save</button>
  </div>
</Yk21wDialog>`,
      alert: `<!-- Closes only from its buttons. @closed receives the value passed to close() -->
<Yk21wDialog v-model:open="confirming" alert size="sm" tone="error" aria-labelledby="delete-title" aria-describedby="delete-text" @closed="(v) => v === 'confirm' && deleteProject()" v-slot="{ close }">
  <div class="yk21w-dialog-header"><Yk21wIcon name="error" /><h2 id="delete-title">Delete Project</h2></div>
  <div class="yk21w-dialog-content"><p id="delete-text" class="yk21w-muted">This cannot be undone.</p></div>
  <div class="yk21w-dialog-footer">
    <button class="yk21w-button yk21w-button-secondary" @click="close('cancel')">Cancel</button>
    <button class="yk21w-button yk21w-button-error" @click="close('confirm')">Delete</button>
  </div>
</Yk21wDialog>`,
      sheet: `<Yk21wDialog v-model:open="filtersOpen" placement="side" aria-labelledby="filters-title">...</Yk21wDialog>
<Yk21wDialog v-model:open="sheetOpen" placement="bottom" aria-labelledby="sheet-title">...</Yk21wDialog>`,
    },
    'dropdown-menu': {
      default: `<div class="yk21w-popover-anchor">
  <button class="yk21w-button yk21w-button-secondary" v-yk21w-menu-trigger="() => options">Options<Yk21wIcon name="chevron-down" /></button>
  <Yk21wMenu ref="options" label="Options">
    <Yk21wMenuItem><Yk21wIcon name="external-link" />Open in new tab</Yk21wMenuItem>
    <div class="yk21w-submenu-anchor">
      <Yk21wMenuItem><Yk21wIcon name="send" />Share</Yk21wMenuItem>
      <Yk21wMenu label="Share"><Yk21wMenuItem>Email</Yk21wMenuItem><Yk21wMenuItem>Copy link</Yk21wMenuItem></Yk21wMenu>
    </div>
    <hr class="yk21w-menu-separator" />
    <Yk21wMenuGroup label="Sort" v-model="sort">
      <p class="yk21w-menu-label">Sort by</p>
      <Yk21wMenuItem type="radio" value="name">Name</Yk21wMenuItem>
      <Yk21wMenuItem type="radio" value="date">Date</Yk21wMenuItem>
    </Yk21wMenuGroup>
  </Yk21wMenu>
</div>`,
    },
    'file-upload': {
      default: `<Yk21wFileUpload ref="up" accept="image/*,.pdf" multiple :max-size="5242880" hint="Images and PDFs up to 5 MB" @added="upload" />
<!-- Report back with up.progress(id, pct), up.done(id) and up.fail(id, message) -->`,
    },
    'icon-button': {
      variants: `<Yk21wIconButton icon="plus" label="Add item" variant="primary" @click="add" />
<Yk21wIconButton icon="edit" label="Edit" variant="secondary" />
<Yk21wIconButton icon="more-horizontal" label="More actions" />
<Yk21wIconButton icon="trash" label="Delete" variant="error" />
<!-- Without variant it is tertiary. In a form, type="submit" sends the form -->
<Yk21wIconButton icon="send" label="Send message" variant="primary" type="submit" />`,
      sizes: `<Yk21wIconButton icon="settings" label="Settings" variant="secondary" size="sm" />
<Yk21wIconButton icon="settings" label="Settings" variant="secondary" size="lg" />`,
    },
    'input-otp': {
      lengths: `<Yk21wInputOtp label="Four digit code" :length="4" />
<Yk21wInputOtp label="Six digit code" :length="6" v-model="code" @complete="verify" />
<Yk21wInputOtp label="Recovery code" :length="8" type="alphanumeric" />`,
      events: `<Yk21wInputOtp label="Code" :length="4" tone="error" />`,
    },
    'menu-bar': {
      default: `<Yk21wMenubar label="Editor">
  <div class="yk21w-menubar-anchor">
    <button v-yk21w-menubar-trigger="() => file">File</button>
    <Yk21wMenu ref="file" label="File">
      <Yk21wMenuItem>New file</Yk21wMenuItem>
      <Yk21wMenuItem>Open</Yk21wMenuItem>
    </Yk21wMenu>
  </div>
</Yk21wMenubar>`,
    },
    'message-scroller': {
      default: `<script setup lang="ts">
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
</style>`,
    },
    'number-stepper': {
      default: `<label class="yk21w-label" for="qty">Quantity</label>
<Yk21wNumberStepper label="Quantity" input-id="qty" :min="1" :max="10" v-model="quantity" />`,
      steps: `<Yk21wNumberStepper label="Weight" :min="0" :step-size="0.5" v-model="weight" />`,
      disabled: `<Yk21wNumberStepper label="Seats" disabled :model-value="4" />`,
    },
    'filter-bar': {
      default: `<Yk21wFilterBar
  search-label="Search orders"
  :filters="[
    { key: 'status', label: 'Status', options: ['Paid', 'Pending', 'Refunded'] },
    { key: 'region', label: 'Region', options: ['North', 'South'] },
  ]"
  v-model:search="search"
  v-model:values="values"
  :count="\`\${found.length} orders\`"
/>`,
    },
    pagination: {
      default: `<Yk21wPagination :total="248" v-model:page="page" v-model:page-size="size" @changed="load" />
<!-- Previous, page of total and next only -->
<Yk21wPagination short :total="248" v-model:page="page" />`,
    },
    sidebar: {
      collapse: `<div class="yk21w-app">
  <header class="yk21w-header">
    <Yk21wIconButton class="yk21w-header-menu" icon="menu" place="bottom" :label="side?.toggleLabel ?? 'Collapse sidebar'" :expanded="side?.expanded" @click="side?.toggle()" />
    ...
  </header>
  <Yk21wSidebar ref="side" aria-label="Main" remember>
    <nav class="yk21w-sidebar-content">
      <div class="yk21w-sidebar-group">
        <!-- The tooltip names the item when the sidebar is a rail. RouterLink sets aria-current="page" on the current page -->
        <span class="yk21w-tooltip yk21w-tooltip-end">
          <RouterLink class="yk21w-sidebar-item" to="/settings">
            <Yk21wIcon name="settings" /><span class="yk21w-sidebar-label">Settings</span>
          </RouterLink>
          <span class="yk21w-tooltip-content" role="tooltip">Settings</span>
        </span>
      </div>
    </nav>
  </Yk21wSidebar>
  <div class="yk21w-app-backdrop"></div>
  <main class="yk21w-app-main">...</main>
</div>`,
    },
    tabs: {
      line: `<Yk21wTabs v-model="tab" label="Project" :tabs="[
  { id: 'overview', label: 'Overview' },
  { id: 'files', label: 'Files' },
  { id: 'archive', label: 'Archive', disabled: true },
]">
  <template #overview>Project summary.</template>
  <template #files>Every file.</template>
</Yk21wTabs>`,
      contained: `<Yk21wTabs variant="contained" label="Project" :tabs="tabs">...</Yk21wTabs>`,
    },
    toast: {
      events: ts(`import { toast } from 'yk21.web/vue';

toast({ tone: 'success', title: 'Invoice sent', message: 'The client will get it in a minute.' });`),
      options: ts(`toast({ tone: 'warning', title: 'Maintenance tonight', duration: null });
toast({ title: 'File deleted', action: { label: 'Undo', onClick: restore } });`),
    },
    tree: {
      files: `<!-- nodes: { id, label, icon?, expanded?, children? }[] -->
<Yk21wTree label="Project files" :nodes="files" v-model="selected" />`,
    },
  };
})();
