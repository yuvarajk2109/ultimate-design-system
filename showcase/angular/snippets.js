// Angular mode: usage snippets, keyed by page id then block id. Import each component from 'yk21.web/angular'.
// A string is highlighted as an Angular template; { lang, code } picks another language.
(function () {
  var ts = function (code) { return { lang: 'ts', code: code }; };

  window.Showcase.snippets.angular = {
    attachment: {
      states: `<ul class="yk21w-attachment-list">
  <li yk21wAttachment name="quarterly-report.pdf" [size]="2516582" state="done" downloadable (download)="save()" (remove)="drop()"></li>
  <li yk21wAttachment name="brand-guidelines.zip" [size]="18874368" state="uploading" [progress]="64"></li>
  <li yk21wAttachment name="holiday-video.mov" [size]="1288490188" state="failed" message="Larger than 500 MB" (retry)="retry()"></li>
</ul>`,
      image: `<ul class="yk21w-attachment-list">
  <li yk21wAttachment variant="image" name="photo-1.jpg" [size]="2202009" [src]="previewUrl" (remove)="drop()"></li>
</ul>`,
    },
    avatar: {
      sizes: `<span yk21wAvatar name="Ada Lovelace" size="sm"></span>
<span yk21wAvatar name="Ada Lovelace" size="xl"></span>
<!-- A failed image falls back to the initials -->
<span yk21wAvatar name="Grace Hopper" src="/photos/grace.jpg"></span>
<span yk21wAvatar size="lg" label="Unknown user"><svg yk21wIcon="user"></svg></span>`,
      group: `<div class="yk21w-avatar-group">
  @for (p of people; track p) {<span yk21wAvatar [name]="p"></span>}
  <span class="yk21w-tooltip"><span class="yk21w-avatar yk21w-avatar-more" role="img" aria-label="Three more people" tabindex="0">+3</span><span class="yk21w-tooltip-content" role="tooltip">Three more people</span></span>
</div>`,
    },
    calendar: {
      single: `<div yk21wCalendar bordered [(value)]="due"></div>`,
      range: `<div yk21wCalendar bordered mode="range" [min]="today" [max]="inSixtyDays" [(start)]="from" [(end)]="to" (picked)="onPick($event)"></div>`,
    },
    carousel: {
      default: `<div yk21wCarousel label="Highlights" [autoplay]="5000" loop>
  @for (s of slides; track s.title) {
    <div class="yk21w-carousel-slide">...</div>
  }
</div>`,
      multi: `<div yk21wCarousel class="yk21w-carousel-multi" label="Projects">
  <div class="yk21w-carousel-slide">...</div>
</div>`,
    },
    'code-block': {
      header: `<figure yk21wCodeBlock lang="ts" title="save-button.ts" lineNumbers [code]="source"></figure>`,
      languages: `<figure yk21wCodeBlock lang="html" [code]="markup"></figure>
<figure yk21wCodeBlock lang="css" [code]="styles"></figure>`,
      terminal: `<!-- Lines starting with "$ " are commands; only they are copied -->
<figure yk21wCodeBlock mode="terminal" title="Terminal" icon="terminal" copyLabel="Copy commands" [code]="session"></figure>`,
      diff: `<!-- Lines start with +, - or a space -->
<figure yk21wCodeBlock lang="css" mode="diff" [code]="change"></figure>`,
    },
    combobox: {
      single: `<div yk21wCombobox label="Framework" placeholder="Search frameworks" [options]="frameworks" [(value)]="framework"></div>`,
      multiple: `<div yk21wCombobox label="Tech stack" placeholder="Type and press Enter" multiple free [options]="frameworks" [(value)]="stack"></div>`,
    },
    command: {
      default: `<button class="yk21w-button yk21w-button-secondary" (click)="palette.open()"><svg yk21wIcon="search"></svg>Open the palette</button>
<!-- items: { value, label, group, icon, hint, keywords }[] -->
<dialog yk21wCommand #palette="yk21wCommand" label="Go to page" shortcut="k" [items]="pages" (command)="go($event)"></dialog>`,
    },
    'context-menu': {
      default: `<div class="yk21w-context-area" [yk21wContextMenu]="actions">Right click anywhere in this area</div>
<div yk21wMenu #actions="yk21wMenu" label="Actions">
  <button yk21wMenuItem (select)="rename()"><svg yk21wIcon="edit"></svg>Rename<span class="yk21w-menu-shortcut">F2</span></button>
  <button yk21wMenuItem disabled><svg yk21wIcon="lock"></svg>Lock</button>
  <hr class="yk21w-menu-separator" />
  <button yk21wMenuItem type="checkbox" [(checked)]="grid">Show grid</button>
  <button yk21wMenuItem tone="error"><svg yk21wIcon="trash"></svg>Delete</button>
</div>`,
    },
    'data-table': {
      default: ts(`import { Component, signal } from '@angular/core';
import { DataColumn, DataFilter, Yk21wCell, Yk21wDataTable, Yk21wIcon } from 'yk21.web/angular';

@Component({
  selector: 'app-people',
  imports: [Yk21wDataTable, Yk21wCell, Yk21wIcon],
  template: \`
    <div yk21wDataTable [columns]="columns" [rows]="people" [filters]="filters" selectable searchLabel="Search people" (selectionChange)="picked.set($event)">
      <ng-template yk21wCell="status" let-value>
        <span class="yk21w-marker-status" [class]="tone[value] ?? ''"><svg [yk21wIcon]="icon[value] ?? 'clock'"></svg>{{ value }}</span>
      </ng-template>
    </div>
  \`,
})
export class People {
  // key names a field of each row; align 'end' right-aligns figures.
  readonly columns: DataColumn[] = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'team', label: 'Team', sortable: true },
    { key: 'status', label: 'Status' },
    { key: 'commits', label: 'Commits', sortable: true, align: 'end' },
  ];
  // Each filter is a dropdown over one column's exact values.
  readonly filters: DataFilter[] = [{ key: 'team', label: 'Team', options: ['Design', 'Engineering', 'Support'] }];
  readonly people = [{ name: 'Ada Lovelace', team: 'Engineering', status: 'Active', commits: 1204 }];
  readonly tone: Record<string, string> = { Active: 'yk21w-success', Away: 'yk21w-warning' };
  readonly icon: Record<string, string> = { Active: 'success', Away: 'warning' };
  readonly picked = signal<Record<string, unknown>[]>([]);
}`),
    },
    'date-picker': {
      single: `<label class="yk21w-label" for="due">Due date</label>
<div yk21wDatePicker inputId="due" presets [(value)]="due"></div>`,
      range: `<label class="yk21w-label" for="period">Reporting period</label>
<div yk21wDatePicker inputId="period" mode="range" presets placeholder="Pick a date range" [(start)]="from" [(end)]="to"></div>`,
    },
    dialog: {
      standard: `<button class="yk21w-button" (click)="edit.show()">Edit profile</button>
<dialog yk21wDialog #edit="yk21wDialog" aria-labelledby="edit-title" (closed)="onClose($event)">
  <div class="yk21w-dialog-header"><h2 id="edit-title">Edit Profile</h2><span yk21wIconButton icon="x" label="Close" yk21wDialogClose></span></div>
  <div class="yk21w-dialog-content">...</div>
  <div class="yk21w-dialog-footer">
    <button class="yk21w-button yk21w-button-secondary" yk21wDialogClose>Cancel</button>
    <button class="yk21w-button" yk21wDialogClose="save">Save</button>
  </div>
</dialog>`,
      alert: `<!-- Closes only from its buttons. (closed) receives the pressed button's yk21wDialogClose value -->
<dialog yk21wDialog alert size="sm" tone="error" [(open)]="confirming" aria-labelledby="delete-title" aria-describedby="delete-text" (closed)="$event === 'confirm' && deleteProject()">
  <div class="yk21w-dialog-header"><svg yk21wIcon="error"></svg><h2 id="delete-title">Delete Project</h2></div>
  <div class="yk21w-dialog-content"><p id="delete-text" class="yk21w-muted">This cannot be undone.</p></div>
  <div class="yk21w-dialog-footer">
    <button class="yk21w-button yk21w-button-secondary" yk21wDialogClose="cancel">Cancel</button>
    <button class="yk21w-button yk21w-button-error" yk21wDialogClose="confirm">Delete</button>
  </div>
</dialog>`,
      sheet: `<dialog yk21wDialog placement="side" [(open)]="filtersOpen" aria-labelledby="filters-title">...</dialog>
<dialog yk21wDialog placement="bottom" [(open)]="sheetOpen" aria-labelledby="sheet-title">...</dialog>`,
    },
    'dropdown-menu': {
      default: `<div class="yk21w-popover-anchor">
  <button class="yk21w-button yk21w-button-secondary" [yk21wMenuTrigger]="options">Options<svg yk21wIcon="chevron-down"></svg></button>
  <div yk21wMenu #options="yk21wMenu" label="Options">
    <button yk21wMenuItem><svg yk21wIcon="external-link"></svg>Open in new tab</button>
    <div class="yk21w-submenu-anchor">
      <button yk21wMenuItem><svg yk21wIcon="send"></svg>Share</button>
      <div yk21wMenu label="Share"><button yk21wMenuItem>Email</button><button yk21wMenuItem>Copy link</button></div>
    </div>
    <hr class="yk21w-menu-separator" />
    <div yk21wMenuGroup label="Sort" [(value)]="sort">
      <p class="yk21w-menu-label">Sort by</p>
      <button yk21wMenuItem type="radio" value="name">Name</button>
      <button yk21wMenuItem type="radio" value="date">Date</button>
    </div>
  </div>
</div>`,
    },
    'file-upload': {
      default: `<div yk21wFileUpload #up accept="image/*,.pdf" multiple [maxSize]="5242880" hint="Images and PDFs up to 5 MB" (added)="upload(up, $event)"></div>`,
    },
    'icon-button': {
      variants: `<span yk21wIconButton icon="plus" label="Add item" variant="primary" (click)="add()"></span>
<span yk21wIconButton icon="edit" label="Edit" variant="secondary"></span>
<span yk21wIconButton icon="more-horizontal" label="More actions"></span>
<span yk21wIconButton icon="trash" label="Delete" variant="error"></span>
<!-- Without variant it is tertiary. In a form, type="submit" sends the form -->
<span yk21wIconButton icon="send" label="Send message" variant="primary" type="submit"></span>`,
      sizes: `<span yk21wIconButton icon="settings" label="Settings" variant="secondary" size="sm"></span>
<span yk21wIconButton icon="settings" label="Settings" variant="secondary" size="lg"></span>`,
    },
    'input-otp': {
      lengths: `<div yk21wInputOtp label="Four digit code" [length]="4"></div>
<div yk21wInputOtp label="Six digit code" [length]="6" [(value)]="code" (complete)="verify($event)"></div>
<div yk21wInputOtp label="Recovery code" [length]="8" type="alphanumeric"></div>`,
      events: `<div yk21wInputOtp label="Code" [length]="4" tone="error"></div>`,
    },
    'menu-bar': {
      default: `<div yk21wMenubar label="Editor">
  <div class="yk21w-menubar-anchor">
    <button [yk21wMenubarTrigger]="file">File</button>
    <div yk21wMenu #file="yk21wMenu" label="File">
      <button yk21wMenuItem>New file</button>
      <button yk21wMenuItem>Open</button>
    </div>
  </div>
</div>`,
    },
    'message-scroller': {
      default: ts(`import { Component, signal, viewChild } from '@angular/core';
import { Yk21wIconButton, Yk21wMessageScroller } from 'yk21.web/angular';

interface Turn { id: number; text: string; mine: boolean }

@Component({
  selector: 'app-chat',
  imports: [Yk21wMessageScroller, Yk21wIconButton],
  // The scroller fills its parent's height, so give it one.
  host: { style: 'display: block; block-size: 70dvh' },
  template: \`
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
  \`,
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
}`),
    },
    'number-stepper': {
      default: `<label class="yk21w-label" for="qty">Quantity</label>
<div yk21wNumberStepper label="Quantity" inputId="qty" [min]="1" [max]="10" [(value)]="quantity"></div>`,
      steps: `<div yk21wNumberStepper label="Weight" [min]="0" [stepSize]="0.5" [(value)]="weight"></div>`,
      disabled: `<div yk21wNumberStepper label="Seats" disabled [value]="4"></div>`,
    },
    'filter-bar': {
      default: {
        lang: 'ts',
        code: `filters = [
  { key: 'status', label: 'Status', options: ['Paid', 'Pending', 'Refunded'] },
  { key: 'region', label: 'Region', options: ['North', 'South'] },
];
search = signal('');
values = signal<Record<string, string>>({});

// <div yk21wFilterBar searchLabel="Search orders" [filters]="filters"
//   [(search)]="search" [(values)]="values" [count]="found().length + ' orders'"></div>`,
      },
    },
    pagination: {
      default: `<nav yk21wPagination [total]="248" [(page)]="page" [(pageSize)]="size" (changed)="load($event)"></nav>
<!-- Previous, page of total and next only -->
<nav yk21wPagination short [total]="248" [(page)]="page"></nav>`,
    },
    sidebar: {
      collapse: `<div class="yk21w-app">
  <header class="yk21w-header">
    <span yk21wIconButton class="yk21w-header-menu" icon="menu" place="bottom" [label]="side.toggleLabel()" [expanded]="side.expanded()" (click)="side.toggle()"></span>
    ...
  </header>
  <aside yk21wSidebar #side="yk21wSidebar" aria-label="Main" remember>
    <nav class="yk21w-sidebar-content">
      <div class="yk21w-sidebar-group">
        <!-- The tooltip names the item when the sidebar is a rail. RouterLinkActive sets aria-current on the current page -->
        <span class="yk21w-tooltip yk21w-tooltip-end">
          <a class="yk21w-sidebar-item" routerLink="/settings" routerLinkActive ariaCurrentWhenActive="page">
            <svg yk21wIcon="settings"></svg><span class="yk21w-sidebar-label">Settings</span>
          </a>
          <span class="yk21w-tooltip-content" role="tooltip">Settings</span>
        </span>
      </div>
    </nav>
  </aside>
  <div class="yk21w-app-backdrop"></div>
  <main class="yk21w-app-main">...</main>
</div>`,
    },
    tabs: {
      line: `<div yk21wTabs label="Project" [(selected)]="tab">
  <ng-template yk21wTab="overview" label="Overview">Project summary.</ng-template>
  <ng-template yk21wTab="files" label="Files">Every file.</ng-template>
  <ng-template yk21wTab="archive" label="Archive" disabled></ng-template>
</div>`,
      contained: `<div yk21wTabs variant="contained" label="Project">...</div>`,
    },
    toast: {
      events: ts(`private readonly toast = inject(Yk21wToastService);

save() {
  this.toast.show({ tone: 'success', title: 'Invoice sent', message: 'The client will get it in a minute.' });
}`),
      options: ts(`this.toast.show({ tone: 'warning', title: 'Maintenance tonight', duration: null });
this.toast.show({ title: 'File deleted', action: { label: 'Undo', onClick: () => this.restore() } });`),
    },
    tree: {
      files: `<!-- nodes: { id, label, icon?, expanded?, children? }[] -->
<ul yk21wTree label="Project files" [nodes]="files" [(selected)]="selected"></ul>`,
    },
  };
})();
