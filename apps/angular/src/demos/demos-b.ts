import { Component, signal } from '@angular/core';
import {
  Tone,
  TreeNode,
  Yk21wCarousel,
  Yk21wContextMenu,
  Yk21wIcon,
  Yk21wInputOtp,
  Yk21wMenu,
  Yk21wMenubar,
  Yk21wMenubarTrigger,
  Yk21wMenuGroup,
  Yk21wMenuItem,
  Yk21wMenuTrigger,
  Yk21wTree,
} from 'yk21.web-angular';
import { DemoBlock } from '../demo-block';

/** The shared item set of the menu demos. */
@Component({
  selector: 'demo-menu-items',
  imports: [Yk21wMenuItem, Yk21wIcon],
  template: `<button yk21wMenuItem><svg yk21wIcon="edit"></svg>Rename<span class="yk21w-menu-shortcut">F2</span></button>
    <button yk21wMenuItem><svg yk21wIcon="copy"></svg>Duplicate<span class="yk21w-menu-shortcut">Ctrl D</span></button>
    <button yk21wMenuItem disabled><svg yk21wIcon="lock"></svg>Lock</button>
    <hr class="yk21w-menu-separator" />
    <p class="yk21w-menu-label">View</p>
    <button yk21wMenuItem type="checkbox" [(checked)]="grid">Show grid</button>
    <button yk21wMenuItem type="checkbox" [(checked)]="rulers">Show rulers</button>
    <hr class="yk21w-menu-separator" />
    <button yk21wMenuItem tone="error"><svg yk21wIcon="trash"></svg>Delete</button>`,
  styles: `:host { display: contents; }`,
})
export class MenuItems {
  protected readonly grid = signal(true);
  protected readonly rulers = signal(false);
}

@Component({
  selector: 'demo-context-menu',
  imports: [DemoBlock, Yk21wMenu, Yk21wContextMenu, MenuItems],
  template: `<section demoBlock="default"><h2>Right Click</h2><div class="sc-preview">
    <div class="yk21w-context-area sc-w-full" [yk21wContextMenu]="menu">Right click anywhere in this area</div>
    <div yk21wMenu #menu="yk21wMenu" label="Actions"><demo-menu-items /></div>
  </div></section>`,
  styles: `:host { display: contents; }`,
})
export class ContextMenuDemo {}

@Component({
  selector: 'demo-dropdown-menu',
  imports: [DemoBlock, Yk21wMenu, Yk21wMenuItem, Yk21wMenuGroup, Yk21wMenuTrigger, Yk21wIcon, MenuItems],
  template: `<section demoBlock="default"><h2>From a Button</h2><div class="sc-preview">
    <div class="yk21w-popover-anchor">
      <button class="yk21w-button yk21w-button-secondary" [yk21wMenuTrigger]="options">Options<svg yk21wIcon="chevron-down"></svg></button>
      <div yk21wMenu #options="yk21wMenu" label="Options"><demo-menu-items /></div>
    </div>
    <div class="yk21w-popover-anchor">
      <span class="yk21w-tooltip"><button class="yk21w-button yk21w-button-tertiary yk21w-button-icon" aria-label="More actions" [yk21wMenuTrigger]="more"><svg yk21wIcon="more-horizontal"></svg></button><span class="yk21w-tooltip-content" role="tooltip">More actions</span></span>
      <div yk21wMenu #more="yk21wMenu" label="More actions">
        <button yk21wMenuItem><svg yk21wIcon="external-link"></svg>Open in new tab</button>
        <div class="yk21w-submenu-anchor">
          <button yk21wMenuItem><svg yk21wIcon="send"></svg>Share</button>
          <div yk21wMenu label="Share"><button yk21wMenuItem><svg yk21wIcon="mail"></svg>Email</button><button yk21wMenuItem><svg yk21wIcon="link"></svg>Copy link</button></div>
        </div>
        <hr class="yk21w-menu-separator" />
        <div yk21wMenuGroup label="Sort" [(value)]="sort">
          <p class="yk21w-menu-label">Sort by</p>
          <button yk21wMenuItem type="radio" value="name">Name</button>
          <button yk21wMenuItem type="radio" value="date">Date</button>
        </div>
      </div>
    </div>
  </div></section>`,
  styles: `:host { display: contents; }`,
})
export class DropdownMenuDemo {
  protected readonly sort = signal('name');
}

@Component({
  selector: 'demo-menu-bar',
  imports: [DemoBlock, Yk21wMenu, Yk21wMenuItem, Yk21wMenubar, Yk21wMenubarTrigger],
  template: `<section demoBlock="default"><h2>Desktop Menus</h2><div class="sc-preview">
    <div yk21wMenubar label="Editor">
      @for (m of menus; track m.title) {
        <div class="yk21w-menubar-anchor">
          <button [yk21wMenubarTrigger]="menu">{{ m.title }}</button>
          <div yk21wMenu #menu="yk21wMenu" [label]="m.title">
            @for (it of m.items; track it) {<button yk21wMenuItem>{{ it }}</button>}
          </div>
        </div>
      }
    </div>
  </div></section>`,
  styles: `:host { display: contents; }`,
})
export class MenuBarDemo {
  protected readonly menus = [
    { title: 'File', items: ['New file', 'Open', 'Save', 'Export'] },
    { title: 'Edit', items: ['Undo', 'Redo', 'Cut', 'Copy', 'Paste'] },
    { title: 'View', items: ['Zoom in', 'Zoom out', 'Full screen'] },
  ];
}

@Component({
  selector: 'demo-carousel',
  imports: [DemoBlock, Yk21wCarousel],
  template: `<section demoBlock="default"><h2>Swipe, Buttons and Autoplay</h2><div class="sc-preview sc-preview-plain">
      <div yk21wCarousel class="sc-w-full" label="Highlights" [autoplay]="5000" loop>
        @for (s of highlights; track s.title) {<div class="yk21w-carousel-slide"><div class="demo-slide" [style.background]="'var(--yk21w-' + s.color + ')'">{{ s.title }}</div></div>}
      </div>
    </div></section>
    <section demoBlock="multi"><h2>Several per View</h2><div class="sc-preview sc-preview-plain">
      <div yk21wCarousel class="yk21w-carousel-multi sc-w-full" label="Projects">
        @for (n of projects; track n) {<div class="yk21w-carousel-slide"><div class="demo-slide" [style.background]="'var(--yk21w-data-' + n + ')'">Project {{ n }}</div></div>}
      </div>
    </div></section>`,
  styles: `:host { display: contents; }
    .demo-slide { display: grid; place-items: center; aspect-ratio: 16 / 7; min-height: 160px; color: var(--yk21w-on-primary); font-family: var(--yk21w-font-heading); font-size: var(--yk21w-text-2xl); line-height: var(--yk21w-leading-2xl); }`,
})
export class CarouselDemo {
  protected readonly highlights = [
    { color: 'data-1', title: 'Plan' },
    { color: 'data-7', title: 'Design' },
    { color: 'data-3', title: 'Build' },
    { color: 'data-2', title: 'Ship' },
  ];
  protected readonly projects = [1, 2, 3, 4, 5, 6];
}

@Component({
  selector: 'demo-input-otp',
  imports: [DemoBlock, Yk21wInputOtp],
  template: `<section demoBlock="lengths"><h2>Four, Six and Eight</h2><div class="sc-preview sc-preview-stack">
      <div yk21wInputOtp label="Four digit code" [length]="4"></div>
      <div yk21wInputOtp label="Six digit code" [length]="6" [tone]="sixTone()" (complete)="check($event)"></div>
      <div yk21wInputOtp label="Recovery code" [length]="8" type="alphanumeric"></div>
      <p class="yk21w-muted yk21w-text-xs">{{ message() }}</p>
    </div></section>
    <section demoBlock="events"><h2>Events</h2><div class="sc-preview sc-preview-stack">
      @for (t of tones; track t) {<div yk21wInputOtp [label]="t + ' code'" [length]="4" [tone]="t"></div>}
    </div></section>`,
  styles: `:host { display: contents; }`,
})
export class InputOtpDemo {
  protected readonly tones: Tone[] = ['info', 'success', 'warning', 'error'];
  protected readonly sixTone = signal<Tone | undefined>(undefined);
  protected readonly message = signal('Paste a code into any box. Try 123456 in the second row.');
  protected check(v: string): void {
    const ok = v === '123456';
    this.sixTone.set(ok ? 'success' : 'error');
    this.message.set(ok ? 'Code accepted.' : 'That code is not right. Try 123456.');
  }
}

@Component({
  selector: 'demo-tree',
  imports: [DemoBlock, Yk21wTree],
  template: `<section demoBlock="files"><h2>File Explorer</h2><div class="sc-preview">
    <ul yk21wTree class="sc-max-sm" label="Project files" [nodes]="files" [(selected)]="selected"></ul>
    <p class="yk21w-muted yk21w-text-xs">Use the arrow keys to move, open and close folders.</p>
  </div></section>`,
  styles: `:host { display: contents; }`,
})
export class TreeDemo {
  protected readonly selected = signal(['index.css']);
  protected readonly files: TreeNode[] = [
    {
      id: 'packages',
      label: 'packages',
      expanded: true,
      children: [
        {
          id: 'css',
          label: 'css',
          expanded: true,
          children: [
            { id: 'index.css', label: 'index.css' },
            { id: 'tokens', label: 'tokens', children: [{ id: 'palette.css', label: 'palette.css' }, { id: 'semantic.css', label: 'semantic.css' }] },
          ],
        },
        { id: 'icons', label: 'icons', children: [{ id: 'sprite.svg', label: 'sprite.svg' }] },
      ],
    },
    { id: 'readme', label: 'README.md' },
  ];
}
