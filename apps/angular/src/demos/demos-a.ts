import { Component, inject, signal } from '@angular/core';
import {
  CalendarPick,
  PageChange,
  Tone,
  Yk21wAvatar,
  Yk21wCalendar,
  Yk21wDatePicker,
  Yk21wDialog,
  Yk21wDialogClose,
  Yk21wIcon,
  Yk21wIconButton,
  Yk21wPagination,
  Yk21wTab,
  Yk21wTabs,
  Yk21wToastService,
  formatDate,
  iso,
  parseIso,
  today,
  addDays,
} from 'yk21.web-angular';
import { DemoBlock } from '../demo-block';

const tones: Tone[] = ['info', 'success', 'warning', 'error'];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

@Component({
  selector: 'demo-avatar',
  imports: [DemoBlock, Yk21wAvatar, Yk21wIcon],
  template: `<section demoBlock="sizes"><h2>Sizes and Fallback</h2><div class="sc-preview">
      <span yk21wAvatar name="Ada Lovelace" size="sm"></span>
      <span yk21wAvatar name="Ada Lovelace"></span>
      <span yk21wAvatar name="Ada Lovelace" size="lg"></span>
      <span yk21wAvatar name="Ada Lovelace" size="xl"></span>
      <span yk21wAvatar name="Grace Hopper" src="missing-photo.jpg" label="Broken image falls back to initials"></span>
      <span yk21wAvatar size="lg" label="Unknown user"><svg yk21wIcon="user"></svg></span>
    </div></section>
    <section demoBlock="group"><h2>Group</h2><div class="sc-preview">
      <div class="yk21w-avatar-group">
        @for (n of people; track n) {<span yk21wAvatar [name]="n"></span>}
        <span class="yk21w-tooltip"><span class="yk21w-avatar yk21w-avatar-more" role="img" aria-label="Three more people" tabindex="0">+3</span><span class="yk21w-tooltip-content" role="tooltip">Three more people</span></span>
      </div>
    </div></section>`,
  styles: `:host { display: contents; }`,
})
export class AvatarDemo {
  protected readonly people = ['Ada Lovelace', 'Grace Hopper', 'Katherine Johnson', 'Margaret Hamilton'];
}

@Component({
  selector: 'demo-icon-button',
  imports: [DemoBlock, Yk21wIconButton],
  template: `<section demoBlock="variants"><h2>Variants</h2><div class="sc-preview">
      <span yk21wIconButton icon="plus" label="Add item" variant="primary"></span>
      <span yk21wIconButton icon="edit" label="Edit" variant="secondary"></span>
      <span yk21wIconButton icon="more-horizontal" label="More actions"></span>
      <span yk21wIconButton icon="trash" label="Delete" variant="primary" tone="error"></span>
      <span yk21wIconButton icon="trash" label="Delete" variant="secondary" tone="error"></span>
      <span yk21wIconButton icon="success" label="Approve" tone="success"></span>
    </div></section>
    <section demoBlock="sizes"><h2>Sizes</h2><div class="sc-preview">
      <span yk21wIconButton icon="settings" label="Settings" variant="secondary" size="sm"></span>
      <span yk21wIconButton icon="settings" label="Settings" variant="secondary"></span>
      <span yk21wIconButton icon="settings" label="Settings" variant="secondary" size="lg"></span>
    </div></section>`,
  styles: `:host { display: contents; }`,
})
export class IconButtonDemo {}

@Component({
  selector: 'demo-tabs',
  imports: [DemoBlock, Yk21wTabs, Yk21wTab],
  template: `@for (v of variants; track v.id) {
    <section [demoBlock]="v.id"><h2>{{ v.title }}</h2><div class="sc-preview">
      <div yk21wTabs class="sc-w-full" label="Project" [variant]="v.id">
        <ng-template yk21wTab="overview" label="Overview"><p>Project summary, owners and recent activity.</p></ng-template>
        <ng-template yk21wTab="files" label="Files"><p>Every file in the project.</p></ng-template>
        <ng-template yk21wTab="settings" label="Settings"><p>Permissions and integrations.</p></ng-template>
        <ng-template yk21wTab="archive" label="Archive" [disabled]="true"><p></p></ng-template>
      </div>
    </div></section>
  }`,
  styles: `:host { display: contents; }`,
})
export class TabsDemo {
  protected readonly variants = [
    { id: 'line' as const, title: 'Line' },
    { id: 'contained' as const, title: 'Contained' },
  ];
}

@Component({
  selector: 'demo-pagination',
  imports: [DemoBlock, Yk21wPagination],
  template: `<section demoBlock="default"><h2>Pages, Size and Go To</h2><div class="sc-preview sc-preview-stack">
    <fieldset class="yk21w-toggle-group" aria-label="Page buttons">
      <label class="yk21w-toggle"><input type="radio" name="demo-pg-style" [checked]="!short()" (change)="short.set(false)" />Full</label>
      <label class="yk21w-toggle"><input type="radio" name="demo-pg-style" [checked]="short()" (change)="short.set(true)" />Short</label>
    </fieldset>
    <nav yk21wPagination class="sc-w-full" [total]="248" [(page)]="page" [(pageSize)]="size" [short]="short()" (changed)="out.set($event)"></nav>
    <p class="yk21w-muted yk21w-text-xs">Page {{ out().page }}, {{ out().pageSize }} per page</p>
  </div></section>`,
  styles: `:host { display: contents; }`,
})
export class PaginationDemo {
  protected readonly page = signal(6);
  protected readonly size = signal(10);
  protected readonly short = signal(false);
  protected readonly out = signal<PageChange>({ page: 6, pageSize: 10 });
}

@Component({
  selector: 'demo-calendar',
  imports: [DemoBlock, Yk21wCalendar],
  template: `<section demoBlock="single"><h2>Single Date</h2><div class="sc-preview">
      <div yk21wCalendar bordered [(value)]="day"></div>
      <p class="yk21w-muted">{{ day() ? format(day()) : 'No date chosen' }}</p>
    </div></section>
    <section demoBlock="range"><h2>Range With Limits</h2><div class="sc-preview">
      <div yk21wCalendar bordered mode="range" [min]="min" [max]="max" (picked)="onRange($event)"></div>
      <p class="yk21w-muted">{{ rangeText() }}</p>
    </div></section>`,
  styles: `:host { display: contents; }`,
})
export class CalendarDemo {
  protected readonly day = signal('');
  protected readonly min = iso(today());
  protected readonly max = iso(addDays(today(), 60));
  protected readonly rangeText = signal('Only the next 60 days can be chosen.');
  protected format(v: string): string {
    return formatDate(parseIso(v));
  }
  protected onRange(p: CalendarPick): void {
    if ('start' in p) this.rangeText.set(p.end ? `${this.format(p.start)} to ${this.format(p.end)}` : 'Now choose the end date');
  }
}

@Component({
  selector: 'demo-date-picker',
  imports: [DemoBlock, Yk21wDatePicker],
  template: `<section demoBlock="single"><h2>Single Date</h2><div class="sc-preview">
      <div class="yk21w-field sc-max-sm"><label class="yk21w-label" for="demo-dp-1">Due date</label><div yk21wDatePicker inputId="demo-dp-1" presets [(value)]="due"></div></div>
    </div></section>
    <section demoBlock="range"><h2>Range With Presets</h2><div class="sc-preview">
      <div class="yk21w-field sc-max-sm"><label class="yk21w-label" for="demo-dp-2">Reporting period</label><div yk21wDatePicker inputId="demo-dp-2" mode="range" presets placeholder="Pick a date range" [(start)]="from" [(end)]="to"></div></div>
    </div></section>`,
  styles: `:host { display: contents; }`,
})
export class DatePickerDemo {
  protected readonly due = signal('');
  protected readonly from = signal('');
  protected readonly to = signal('');
}

@Component({
  selector: 'demo-dialog',
  imports: [DemoBlock, Yk21wDialog, Yk21wDialogClose, Yk21wIcon, Yk21wIconButton],
  template: `<section demoBlock="standard"><h2>Standard</h2><div class="sc-preview">
      <button class="yk21w-button" (click)="edit.show()">Edit profile</button>
      <dialog yk21wDialog #edit="yk21wDialog" aria-labelledby="demo-dlg-t">
        <div class="yk21w-dialog-header"><h2 id="demo-dlg-t">Edit Profile</h2><span yk21wIconButton icon="x" label="Close" yk21wDialogClose></span></div>
        <div class="yk21w-dialog-content"><form class="yk21w-form" method="dialog" id="demo-dlg-f">
          <div class="yk21w-field"><label class="yk21w-label" for="demo-d1">Name</label><input class="yk21w-input" id="demo-d1" value="Ada Lovelace" /></div>
          <div class="yk21w-field"><label class="yk21w-label" for="demo-d2">Bio</label><textarea class="yk21w-textarea" id="demo-d2"></textarea></div>
        </form></div>
        <div class="yk21w-dialog-footer"><button class="yk21w-button yk21w-button-secondary" yk21wDialogClose>Cancel</button><button class="yk21w-button" form="demo-dlg-f" value="save">Save</button></div>
      </dialog>
    </div></section>
    <section demoBlock="alert"><h2>Alert Dialog</h2><div class="sc-preview">
      @for (a of alerts; track a.tone) {
        <button class="yk21w-button yk21w-button-secondary" [class]="'yk21w-button-' + a.tone" (click)="dlg.show()">{{ cap(a.tone) }}</button>
        <dialog yk21wDialog #dlg="yk21wDialog" alert size="sm" [tone]="a.tone" [attr.aria-labelledby]="'demo-alert-' + a.tone">
          <div class="yk21w-dialog-header"><svg [yk21wIcon]="a.tone"></svg><h2 [id]="'demo-alert-' + a.tone">{{ a.title }}</h2></div>
          <div class="yk21w-dialog-content"><p class="yk21w-muted">{{ a.text }}</p></div>
          <div class="yk21w-dialog-footer">
            @if (a.tone !== 'success') {<button class="yk21w-button yk21w-button-secondary" yk21wDialogClose="cancel">Cancel</button>}
            <button class="yk21w-button" [class.yk21w-button-error]="a.tone === 'error'" [class.yk21w-button-warning]="a.tone === 'warning'" yk21wDialogClose="confirm">{{ a.action }}</button>
          </div>
        </dialog>
      }
    </div></section>
    <section demoBlock="sheet"><h2>Side and Bottom Sheets</h2><div class="sc-preview">
      @for (p of sheets; track p) {
        <button class="yk21w-button yk21w-button-secondary" (click)="sheet.show()">Open {{ p }} sheet</button>
        <dialog yk21wDialog #sheet="yk21wDialog" [placement]="p" [attr.aria-labelledby]="'demo-sheet-' + p">
          <div class="yk21w-dialog-header"><h2 [id]="'demo-sheet-' + p">Filters</h2><span yk21wIconButton icon="x" label="Close" yk21wDialogClose></span></div>
          <div class="yk21w-dialog-content"><div class="yk21w-choice-group">
            @for (s of statuses; track s; let n = $index) {<label class="yk21w-choice"><input type="checkbox" class="yk21w-checkbox" [checked]="n < 2" />{{ s }}</label>}
          </div></div>
          <div class="yk21w-dialog-footer"><button class="yk21w-button yk21w-button-secondary" yk21wDialogClose>Reset</button><button class="yk21w-button" yk21wDialogClose>Apply</button></div>
        </dialog>
      }
    </div></section>`,
  styles: `:host { display: contents; }`,
})
export class DialogDemo {
  protected readonly cap = cap;
  protected readonly sheets = ['side', 'bottom'] as const;
  protected readonly statuses = ['Open', 'In review', 'Closed'];
  protected readonly alerts: { tone: Tone; title: string; text: string; action: string }[] = [
    { tone: 'info', title: 'Update Available', text: 'Version 2 is ready to install. It takes about a minute.', action: 'Install' },
    { tone: 'success', title: 'Payment Received', text: 'Your invoice has been paid in full.', action: 'Done' },
    { tone: 'warning', title: 'Unsaved Changes', text: 'Leaving now discards your edits.', action: 'Leave anyway' },
    { tone: 'error', title: 'Delete Project', text: 'This removes the project and its files for everyone. It cannot be undone.', action: 'Delete' },
  ];
}

@Component({
  selector: 'demo-toast',
  imports: [DemoBlock],
  template: `<section demoBlock="events"><h2>Events</h2><div class="sc-preview">
      <button class="yk21w-button yk21w-button-secondary" (click)="show('')">Neutral</button>
      @for (t of tones; track t) {<button class="yk21w-button yk21w-button-secondary" [class]="'yk21w-button-' + t" (click)="show(t)">{{ cap(t) }}</button>}
    </div></section>
    <section demoBlock="options"><h2>Persistent and With Action</h2><div class="sc-preview">
      <button class="yk21w-button yk21w-button-secondary" (click)="sticky()">Stays until dismissed</button>
      <button class="yk21w-button yk21w-button-secondary" (click)="undo()">With undo</button>
    </div></section>`,
  styles: `:host { display: contents; }`,
})
export class ToastDemo {
  private readonly toast = inject(Yk21wToastService);
  protected readonly tones = tones;
  protected readonly cap = cap;
  private readonly copy: Record<string, [string, string]> = {
    '': ['Draft saved', 'Your changes are stored on this device.'],
    info: ['New version', 'Reload to get the latest features.'],
    success: ['Invoice sent', 'The client will get it in a minute.'],
    warning: ['Storage almost full', 'You have used 90% of your space.'],
    error: ['Upload failed', 'Check your connection and try again.'],
  };
  protected show(t: Tone | ''): void {
    this.toast.show({ tone: t || undefined, title: this.copy[t][0], message: this.copy[t][1] });
  }
  protected sticky(): void {
    this.toast.show({ tone: 'warning', title: 'Maintenance tonight', message: 'The service pauses from 2 to 4 in the morning.', duration: null });
  }
  protected undo(): void {
    this.toast.show({ title: 'File deleted', message: 'report.pdf moved to the bin.', action: { label: 'Undo', onClick: () => this.toast.show({ tone: 'success', title: 'File restored' }) } });
  }
}
