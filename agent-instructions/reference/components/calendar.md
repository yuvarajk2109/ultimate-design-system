# Calendar

Kind: Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`.

Month grid for picking a date or a range.

Variants and properties: Single date; range; min and max; disabled dates; week start.

## Single Date

HTML

```html
<div class="yk21w-calendar yk21w-calendar-bordered" data-yk21w-calendar data-mode="single" id="cal-1"></div>
<p class="yk21w-muted" id="cal-1-out">No date chosen</p>
```

Angular (import from `yk21.web/angular`)

```html
<div yk21wCalendar bordered [(value)]="due"></div>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wCalendar bordered v-model="due" />
```

## Range With Limits

HTML

```html
<div class="yk21w-calendar yk21w-calendar-bordered" data-yk21w-calendar data-mode="range" id="cal-2"></div>
<p class="yk21w-muted" id="cal-2-out">Only the next 60 days can be chosen.</p>
```

Angular (import from `yk21.web/angular`)

```html
<div yk21wCalendar bordered mode="range" [min]="today" [max]="inSixtyDays" [(start)]="from" [(end)]="to" (picked)="onPick($event)"></div>
```

Vue (import from `yk21.web/vue`)

```vue
<Yk21wCalendar bordered mode="range" :min="today" :max="inSixtyDays" v-model:start="from" v-model:end="to" @picked="onPick" />
```

## Plain JavaScript

The showcase drives this demo with the code below; plain HTML projects use the same `window.yk21w` calls and events. `root` is the page, and an element found by a `#sc-…` id is the element your own page provides. `S.icon(name)` and `i(name)` stand for `<svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-name"></use></svg>`. Angular and Vue projects use the components above instead.

```js
function mount(root) {
  var c = window.yk21w.calendar;
  var t = new Date();
  var cal2 = root.querySelector('#sc-cal-2');
  cal2.setAttribute('data-min', c.iso(t));
  cal2.setAttribute('data-max', c.iso(new Date(t.getFullYear(), t.getMonth(), t.getDate() + 60)));
  c.render(cal2, false);
  root.addEventListener('yk21w-date', function (e) {
    if (e.target.id === 'sc-cal-1') root.querySelector('#sc-cal-1-out').textContent = c.format(c.parse(e.detail.value));
    if (e.target.id === 'sc-cal-2') root.querySelector('#sc-cal-2-out').textContent = e.detail.end ? c.format(c.parse(e.detail.start)) + ' to ' + c.format(c.parse(e.detail.end)) : 'Now choose the end date';
  });
}
```
