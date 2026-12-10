import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import {
  CommandItem,
  ComboboxOption,
  DataColumn,
  UploadItem,
  Yk21wAttachment,
  Yk21wAvatar,
  Yk21wCell,
  Yk21wCodeBlock,
  Yk21wCombobox,
  Yk21wCommand,
  Yk21wDataTable,
  Yk21wFileUpload,
  Yk21wIcon,
  Yk21wIconButton,
  Yk21wMessageScroller,
  Yk21wSidebar,
} from 'yk21.web/angular';
import { DemoBlock } from '../demo-block';
import { Showcase, sectionPages } from '../showcase';

const frameworks: ComboboxOption[] = ['Angular', 'Astro', 'Ember', 'Next', 'Nuxt', 'Preact', 'Qwik', 'React', 'Remix', 'Solid', 'Svelte', 'Vue'].map((f) => ({ value: f.toLowerCase(), label: f }));

@Component({
  selector: 'demo-combobox',
  imports: [DemoBlock, Yk21wCombobox],
  template: `<section demoBlock="single"><h2>Single</h2><div class="sc-preview"><div yk21wCombobox label="Framework" placeholder="Search frameworks" [options]="frameworks" [(value)]="one"></div></div></section>
    <section demoBlock="multiple"><h2>Multiple With Free Text</h2><div class="sc-preview"><div yk21wCombobox label="Tech stack" placeholder="Type and press Enter" multiple free [options]="frameworks" [(value)]="many"></div></div></section>`,
  styles: `:host { display: contents; }`,
})
export class ComboboxDemo {
  protected readonly frameworks = frameworks;
  protected readonly one = signal<string | string[]>('');
  protected readonly many = signal<string | string[]>([]);
}

@Component({
  selector: 'demo-command',
  imports: [DemoBlock, Yk21wCommand, Yk21wIcon],
  template: `<section demoBlock="default"><h2>Palette</h2><div class="sc-preview">
    <button class="yk21w-button yk21w-button-secondary" (click)="cmd.open()"><svg yk21wIcon="search"></svg>Open the showcase palette</button>
    <span class="yk21w-kbd-combo"><kbd class="yk21w-kbd">Ctrl</kbd><kbd class="yk21w-kbd">K</kbd></span>
    <dialog yk21wCommand #cmd="yk21wCommand" label="Go to page" placeholder="Go to a token, component or layout" shortcut="k" [items]="items" (command)="go($event)"></dialog>
  </div></section>`,
  styles: `:host { display: contents; }`,
})
export class CommandDemo {
  private readonly router = inject(Router);
  protected readonly items: CommandItem[] = Showcase.sections.flatMap((s) =>
    sectionPages(s.id).map((p) => ({ value: p.id, label: p.title, group: s.title, icon: p.icon || 'layout', hint: p.kind, keywords: p.keywords }))
  );
  protected go(id: string): void {
    this.router.navigate(['/', id]);
  }
}

@Component({
  selector: 'demo-code-block',
  imports: [DemoBlock, Yk21wCodeBlock],
  template: `<section demoBlock="header"><h2>Header, Line Numbers and Copy</h2><div class="sc-preview sc-preview-plain"><figure yk21wCodeBlock class="sc-w-full" lang="ts" title="save-button.ts" lineNumbers [code]="ts"></figure></div></section>
    <section demoBlock="languages"><h2>HTML and CSS</h2><div class="sc-preview sc-preview-plain"><div class="yk21w-grid yk21w-grid-lg sc-w-full"><figure yk21wCodeBlock lang="html" [code]="html"></figure><figure yk21wCodeBlock lang="css" [code]="css"></figure></div></div></section>
    <section demoBlock="terminal"><h2>Terminal</h2><div class="sc-preview sc-preview-plain"><figure yk21wCodeBlock class="sc-w-full" mode="terminal" title="Terminal" icon="terminal" copyLabel="Copy commands" [code]="terminal"></figure></div></section>
    <section demoBlock="diff"><h2>Diff</h2><div class="sc-preview sc-preview-plain"><figure yk21wCodeBlock class="sc-w-full" lang="css" mode="diff" [code]="diff"></figure></div></section>`,
  styles: `:host { display: contents; }`,
})
export class CodeBlockDemo {
  protected readonly ts = "import { Component, input } from '@angular/core';\n\n// A button that shows a spinner while busy\n@Component({ selector: 'yk21w-save', template: '<button class=\"yk21w-button\">Save</button>' })\nexport class SaveButton {\n  busy = input(false);\n  count = 42;\n}";
  protected readonly html = '<!-- Primary button -->\n<button class="yk21w-button" type="submit">\n  Save changes\n</button>';
  protected readonly css = ':root {\n  /* Re-theme everything */\n  --yk21w-primary-seed: oklch(43.2% 0.105 260);\n}\n.card { padding: 16px; }';
  protected readonly terminal = '$ npm run build\nbuilt in 42ms\n$ npm run dev --silent\nwatching for changes';
  protected readonly diff = ' .yk21w-spinner {\n-  border: 2px solid var(--yk21w-border);\n+  display: inline-grid;\n+  width: var(--_size);\n }';
}

@Component({
  selector: 'demo-attachment',
  imports: [DemoBlock, Yk21wAttachment],
  template: `<section demoBlock="states"><h2>Upload States</h2><div class="sc-preview sc-preview-plain"><ul class="yk21w-attachment-list sc-w-full">
      <li yk21wAttachment name="quarterly-report.pdf" [size]="2516582" state="done" downloadable></li>
      <li yk21wAttachment name="brand-guidelines.zip" [size]="18874368" state="uploading" [progress]="64"></li>
      <li yk21wAttachment name="holiday-video.mov" [size]="1288490188" state="failed" message="Larger than 500 MB"></li>
    </ul></div></section>
    <section demoBlock="image"><h2>Image</h2><div class="sc-preview sc-preview-plain"><ul class="yk21w-attachment-list sc-w-full">
      @for (c of images; track c; let n = $index) {<li yk21wAttachment variant="image" [name]="'photo-' + (n + 1) + '.jpg'" [size]="(n + 2.1) * 1048576" [style.--demo-fill]="'var(--yk21w-' + c + ')'"></li>}
    </ul></div></section>`,
  styles: `:host { display: contents; } [style*='--demo-fill'] .yk21w-attachment-media { background: var(--demo-fill); color: var(--yk21w-on-primary); }`,
})
export class AttachmentDemo {
  protected readonly images = ['data-1', 'data-3', 'data-7'];
}

@Component({
  selector: 'demo-file-upload',
  imports: [DemoBlock, Yk21wFileUpload],
  template: `<section demoBlock="default"><h2>Drop Zone</h2><div class="sc-preview sc-preview-stack">
    <div yk21wFileUpload #up class="sc-max-md" accept="image/*,.pdf" multiple [maxSize]="5242880" hint="Images and PDFs up to 5 MB" (added)="simulate(up, $event)"></div>
  </div></section>`,
  styles: `:host { display: contents; }`,
})
export class FileUploadDemo {
  /** Pretends to upload; files with "fail" in the name fail halfway. */
  protected simulate(up: Yk21wFileUpload, items: UploadItem[]): void {
    items.forEach((it, n) => {
      let pct = 0;
      const fails = it.file.name.toLowerCase().includes('fail');
      const t = setInterval(() => {
        pct += 12 + n * 4;
        if (fails && pct > 50) {
          clearInterval(t);
          up.fail(it.id, 'Connection lost');
        } else if (pct >= 100) {
          clearInterval(t);
          up.done(it.id);
        } else up.progress(it.id, pct);
      }, 240);
    });
  }
}

@Component({
  selector: 'demo-data-table',
  imports: [DemoBlock, Yk21wDataTable, Yk21wCell, Yk21wIcon],
  template: `<section demoBlock="default"><h2>Search, Filters, Sorting and Pages</h2><div class="sc-preview sc-preview-plain">
    <div yk21wDataTable class="sc-w-full" [columns]="columns" [rows]="rows" [filters]="filters" selectable searchLabel="Search people">
      <ng-template yk21wCell="status" let-value>
        <span class="yk21w-marker-status" [class.yk21w-success]="value === 'Active'" [class.yk21w-warning]="value === 'Away'"><svg [yk21wIcon]="value === 'Active' ? 'success' : value === 'Away' ? 'warning' : 'clock'"></svg>{{ value }}</span>
      </ng-template>
    </div>
  </div></section>`,
  styles: `:host { display: contents; }`,
})
export class DataTableDemo {
  private readonly teams = ['Design', 'Engineering', 'Research', 'Support'];
  private readonly statuses = ['Active', 'Away', 'Offline'];
  protected readonly filters = [
    { key: 'team', label: 'Team', options: this.teams },
    { key: 'status', label: 'Status', options: this.statuses },
  ];
  protected readonly columns: DataColumn[] = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'team', label: 'Team', sortable: true },
    { key: 'status', label: 'Status' },
    { key: 'commits', label: 'Commits', sortable: true, align: 'end' },
    { key: 'joined', label: 'Joined', sortable: true, align: 'end' },
  ];
  protected readonly rows = Array.from({ length: 57 }, (_, n) => {
    const first = ['Ada', 'Grace', 'Katherine', 'Margaret', 'Alan', 'Hedy', 'Radia', 'Barbara', 'Frances', 'Dorothy', 'Edsger', 'Donald'];
    const last = ['Lovelace', 'Hopper', 'Johnson', 'Hamilton', 'Turing', 'Lamarr', 'Perlman', 'Liskov', 'Allen', 'Vaughan', 'Dijkstra', 'Knuth'];
    return { name: `${first[n % 12]} ${last[(n * 5) % 12]}`, team: this.teams[n % 4], status: this.statuses[(n * 7) % 3], commits: ((n * 137) % 2400) + 12, joined: 2018 + (n % 8) };
  });
}

interface Msg {
  id: string;
  who: string;
  text: string;
  mine: boolean;
  typing?: boolean;
}

@Component({
  selector: 'demo-message-scroller',
  imports: [DemoBlock, Yk21wMessageScroller, Yk21wAvatar, Yk21wIcon],
  template: `<section demoBlock="default"><h2>Stream, History and Jump</h2><div class="sc-preview sc-preview-plain sc-preview-stack">
    <div class="yk21w-button-group">
      <select #jumpTo class="yk21w-select yk21w-select-sm" aria-label="Jump to message" style="width: auto" (change)="jump(jumpTo)">
        <option value="">Jump to a message</option>
        @for (m of messages(); track m.id) {<option [value]="m.id">Message {{ m.id.replace('m', '') }}</option>}
      </select>
      <button class="yk21w-button yk21w-button-secondary yk21w-button-sm" (click)="transcript()">Open saved transcript</button>
    </div>
    <div yk21wMessageScroller #scroller="yk21wMessageScroller" class="sc-w-full" style="height: 420px" history (loadHistory)="more()">
      @if (note()) {<p class="yk21w-marker-note">{{ note() }}</p>}
      @for (m of messages(); track m.id) {
        <div class="yk21w-message" [class.yk21w-message-end]="m.mine" [id]="'demo-ms-' + m.id">
          @if (!m.mine) {<span yk21wAvatar size="sm" [name]="m.who"></span>}
          <div class="yk21w-message-body">
            <div class="yk21w-message-header"><span class="yk21w-message-author">{{ m.who }}</span></div>
            <div class="yk21w-bubble" [class.yk21w-bubble-primary]="m.mine">@if (m.typing) {<span class="yk21w-spinner yk21w-spinner-sm" role="status" aria-label="Typing"></span>} @else {{{ m.text }}}</div>
          </div>
        </div>
      }
      <form class="yk21w-scroller-composer" (submit)="send($event)">
        <input #composer class="yk21w-input" aria-label="Message" placeholder="Ask something" value="How do I change the primary colour?" />
        <button class="yk21w-button"><svg yk21wIcon="send"></svg>Send</button>
      </form>
    </div>
  </div></section>`,
  styles: `:host { display: contents; }`,
})
export class MessageScrollerDemo {
  private readonly scroller = viewChild.required<Yk21wMessageScroller>('scroller');
  private readonly composer = viewChild.required<ElementRef<HTMLInputElement>>('composer');
  protected readonly note = signal('');
  protected readonly messages = signal<Msg[]>(this.range(40, 50));
  private lowest = 40;
  private historyLeft = 3;
  private next = 1000;

  private msg(n: number): Msg {
    const mine = n % 2 === 0;
    return { id: `m${n}`, who: mine ? 'You' : 'Grace', text: `Message ${n} about tokens, spacing and the showcase.`, mine };
  }

  private range(from: number, to: number): Msg[] {
    return Array.from({ length: to - from }, (_, k) => this.msg(from + k));
  }

  protected more(): void {
    setTimeout(() => {
      if (!this.historyLeft--) {
        this.scroller().endHistory();
        return;
      }
      const older = this.range(this.lowest - 5, this.lowest);
      this.lowest -= 5;
      this.scroller().prepend(() => this.messages.update((list) => [...older, ...list]));
    }, 600);
  }

  protected jump(sel: HTMLSelectElement): void {
    const el = sel.value && document.getElementById(`demo-ms-${sel.value}`);
    if (el) this.scroller().jumpTo(el);
  }

  protected transcript(): void {
    this.note.set('Saved transcript from yesterday');
    this.messages.set(this.range(1, 13));
    this.lowest = 1;
    this.historyLeft = 0;
    this.scroller().reset();
  }

  protected send(e: Event): void {
    e.preventDefault();
    const input = this.composer().nativeElement;
    const text = input.value.trim() || 'Tell me more.';
    input.value = '';
    const mineId = `m${this.next++}`;
    const replyId = `m${this.next++}`;
    this.messages.update((list) => [...list, { id: mineId, who: 'You', text, mine: true }, { id: replyId, who: 'Grace', text: '', mine: false, typing: true }]);
    setTimeout(() => {
      const turn = document.getElementById(`demo-ms-${mineId}`);
      if (turn) this.scroller().anchor(turn);
    });
    const words = 'Change one value, --yk21w-primary-seed, and every primary shade, the neutral tint, the header and the footer follow. Keep its lightness between 48 and 56 percent so white text stays readable on buttons. Everything else reads from semantic tokens, so nothing needs editing by hand.'.split(' ');
    let w = 0;
    const t = setInterval(() => {
      w++;
      this.messages.update((list) => list.map((m) => (m.id === replyId ? { ...m, typing: false, text: words.slice(0, w).join(' ') } : m)));
      if (w >= words.length) clearInterval(t);
    }, 70);
  }
}

@Component({
  selector: 'demo-sidebar',
  imports: [DemoBlock, Yk21wSidebar, Yk21wIconButton, Yk21wIcon],
  template: `<section demoBlock="collapse"><h2>Collapse and Off Canvas</h2><div class="sc-preview sc-preview-plain sc-preview-stack">
    <p class="yk21w-muted yk21w-text-xs">The menu button in the header collapses the sidebar into a rail. Drag the frame below 768px and the same button opens it as a panel.</p>
    <div class="sc-frame"><div class="yk21w-app">
      <header class="yk21w-header">
        <span yk21wIconButton class="yk21w-header-menu" icon="menu" place="bottom" [label]="side.toggleLabel()" [expanded]="side.expanded()" (click)="side.toggle()"></span>
        <a class="yk21w-header-brand" href="#">Acme</a>
        <nav class="yk21w-header-nav"><a class="yk21w-header-link" href="#" aria-current="page">Overview</a><a class="yk21w-header-link" href="#">Reports</a><a class="yk21w-header-link" href="#">Billing</a></nav>
        <div class="yk21w-header-actions"><span yk21wIconButton icon="bell" label="Notifications" place="bottom"></span></div>
      </header>
      <aside yk21wSidebar #side="yk21wSidebar" aria-label="Demo navigation"><nav class="yk21w-sidebar-content"><div class="yk21w-sidebar-group">
        @for (n of items; track n.label; let k = $index) {
          <span class="yk21w-tooltip yk21w-tooltip-end"><a class="yk21w-sidebar-item" href="#" (click)="$event.preventDefault()" [attr.aria-current]="k === 0 ? 'page' : null"><svg [yk21wIcon]="n.icon"></svg><span class="yk21w-sidebar-label">{{ n.label }}</span></a><span class="yk21w-tooltip-content" role="tooltip">{{ n.label }}</span></span>
        }
      </div></nav></aside>
      <div class="yk21w-app-backdrop"></div>
      <main class="yk21w-app-main"><div class="yk21w-page"><div class="yk21w-grid"><div class="sc-box">Content</div><div class="sc-box">Content</div><div class="sc-box">Content</div></div></div></main>
    </div></div>
  </div></section>`,
  styles: `:host { display: contents; }`,
})
export class SidebarDemo {
  protected readonly items = [
    { icon: 'home', label: 'Dashboard' },
    { icon: 'folder', label: 'Projects' },
    { icon: 'user', label: 'Team' },
    { icon: 'settings', label: 'Settings' },
  ];
}
