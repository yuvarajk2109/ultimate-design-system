// Framework-free helpers shared by the components in this package. The Angular package keeps an identical copy.

let counter = 0;

/** A unique id for wiring labels, tabs and panels together. */
export function uid(prefix: string): string {
  counter += 1;
  return `${prefix}-${counter.toString(36)}`;
}

export type Tone = 'info' | 'success' | 'warning' | 'error';
export type Size = 'sm' | 'md' | 'lg';
export type Placement = 'top' | 'bottom' | 'start' | 'end';

// ---- Dates (Calendar, Date Picker) ----

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const pad = (n: number) => (n < 10 ? '0' : '') + n;

/** yyyy-mm-dd for a date, or an empty string. */
export function iso(d: Date | null): string {
  return d ? `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}` : '';
}

/** Parses yyyy-mm-dd into a local date, or null. */
export function parseIso(s: string | null | undefined): Date | null {
  if (!s) return null;
  const [y, m, d] = String(s).split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return isNaN(date.getTime()) ? null : date;
}

export function addDays(d: Date, n: number): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
}

export function addMonths(d: Date, n: number): Date {
  const t = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const last = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
  return new Date(t.getFullYear(), t.getMonth(), Math.min(d.getDate(), last));
}

export function today(): Date {
  const n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate());
}

/** "3 Nov 2026" */
export function formatDate(d: Date | null): string {
  return d ? `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)} ${d.getFullYear()}` : '';
}

export interface CalendarDay {
  date: Date;
  iso: string;
  label: string;
  day: number;
  outside: boolean;
  today: boolean;
  disabled: boolean;
  selected: boolean;
  rangeStart: boolean;
  rangeEnd: boolean;
  inRange: boolean;
}

export interface MonthGrid {
  title: string;
  weekdays: { abbr: string; short: string }[];
  weeks: CalendarDay[][];
}

/** Six weeks around the month of `view`, marked for selection, range, today and bounds. */
export function monthGrid(opts: {
  view: Date;
  weekStart: 0 | 1;
  range: boolean;
  start: Date | null;
  end: Date | null;
  min: Date | null;
  max: Date | null;
}): MonthGrid {
  const { view, weekStart, range, start, end, min, max } = opts;
  const first = new Date(view.getFullYear(), view.getMonth(), 1);
  const offset = (first.getDay() - weekStart + 7) % 7;
  let cursor = addDays(first, -offset);
  const now = today().getTime();
  const weeks: CalendarDay[][] = [];
  for (let r = 0; r < 6; r++) {
    const week: CalendarDay[] = [];
    for (let c = 0; c < 7; c++) {
      const d = cursor;
      const t = d.getTime();
      const isStart = !!start && t === start.getTime();
      const isEnd = !!end && t === end.getTime();
      week.push({
        date: d,
        iso: iso(d),
        label: `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`,
        day: d.getDate(),
        outside: d.getMonth() !== view.getMonth(),
        today: t === now,
        disabled: (!!min && d < min) || (!!max && d > max),
        selected: isStart || isEnd,
        rangeStart: range && isStart,
        rangeEnd: isEnd,
        inRange: range && !!start && !!end && d > start && d < end,
      });
      cursor = addDays(cursor, 1);
    }
    weeks.push(week);
  }
  const weekdays = Array.from({ length: 7 }, (_, w) => {
    const name = WEEKDAYS[(w + weekStart) % 7];
    return { abbr: name, short: name.slice(0, 2) };
  });
  return { title: `${MONTHS[view.getMonth()]} ${view.getFullYear()}`, weekdays, weeks };
}

/** Where arrow, Home, End and Page keys move the focused day. */
export function dayForKey(d: Date, key: string, shift: boolean, weekStart: 0 | 1): Date | null {
  const col = (d.getDay() - weekStart + 7) % 7;
  switch (key) {
    case 'ArrowLeft': return addDays(d, -1);
    case 'ArrowRight': return addDays(d, 1);
    case 'ArrowUp': return addDays(d, -7);
    case 'ArrowDown': return addDays(d, 7);
    case 'Home': return addDays(d, -col);
    case 'End': return addDays(d, 6 - col);
    case 'PageUp': return addMonths(d, shift ? -12 : -1);
    case 'PageDown': return addMonths(d, shift ? 12 : 1);
    default: return null;
  }
}

export interface DatePreset {
  label: string;
  start: Date;
  end?: Date;
}

export function datePresets(range: boolean): DatePreset[] {
  const t = today();
  if (range) {
    return [
      { label: 'Today', start: t, end: t },
      { label: 'Last 7 days', start: addDays(t, -6), end: t },
      { label: 'Last 30 days', start: addDays(t, -29), end: t },
      { label: 'This month', start: new Date(t.getFullYear(), t.getMonth(), 1), end: t },
      { label: 'Last month', start: new Date(t.getFullYear(), t.getMonth() - 1, 1), end: new Date(t.getFullYear(), t.getMonth(), 0) },
    ];
  }
  return [
    { label: 'Today', start: t },
    { label: 'Tomorrow', start: addDays(t, 1) },
    { label: 'In a week', start: addDays(t, 7) },
    { label: 'In a month', start: addMonths(t, 1) },
  ];
}

// ---- Pagination ----

/** Page numbers with gaps (0): first, last, and the current page with its neighbours. */
export function pageList(page: number, count: number): number[] {
  const out: number[] = [];
  for (let p = 1; p <= count; p++) {
    if (p === 1 || p === count || Math.abs(p - page) <= 1 || (page <= 3 && p <= 4) || (page >= count - 2 && p >= count - 3)) out.push(p);
    else if (out[out.length - 1] !== 0) out.push(0);
  }
  return out;
}

// ---- Files (File Upload, Attachment) ----

export function fileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1048576).toFixed(1)} MB`;
}

export function fileKind(name: string): string {
  const ext = (name.split('.').pop() || '').toUpperCase();
  return ext && ext !== name.toUpperCase() ? ext : 'File';
}

export function fileAccepted(accept: string, file: File): boolean {
  const list = accept.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  if (!list.length) return true;
  const name = file.name.toLowerCase();
  const type = (file.type || '').toLowerCase();
  return list.some((a) => {
    if (a[0] === '.') return name.endsWith(a);
    if (a.endsWith('/*')) return type.startsWith(a.slice(0, -1));
    return type === a;
  });
}

// ---- Listbox filtering (Combobox, Command) ----

export function matchesQuery(text: string, query: string): boolean {
  const hay = text.toLowerCase();
  return query.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
}

// ---- Code highlighting (Code Block) ----

const JS_KEYWORDS =
  'const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|import|export|from|default|class|new|this|true|false|null|undefined|async|await|interface|type|extends|implements|public|private|protected|readonly|of|in|typeof|instanceof|as|try|catch|finally|throw|void|enum|static|get|set';

type Rule = [string, RegExp];
const JS: Rule[] = [
  ['comment', /\/\/[^\n]*|\/\*[\s\S]*?\*\//],
  ['string', /`(?:\\[\s\S]|[^\\`])*`|"(?:\\.|[^\\"\n])*"|'(?:\\.|[^\\'\n])*'/],
  ['tag', /@[A-Za-z]\w*/],
  ['keyword', new RegExp(`\\b(?:${JS_KEYWORDS})\\b`)],
  ['number', /\b\d+(?:\.\d+)?\b/],
  ['function', /\b[A-Za-z_$][\w$]*(?=\s*\()/],
];
const CSS: Rule[] = [
  ['comment', /\/\*[\s\S]*?\*\//],
  ['string', /"(?:\\.|[^\\"\n])*"|'(?:\\.|[^\\'\n])*'/],
  ['keyword', /@[\w-]+|!important/],
  ['attr', /--?[A-Za-z][\w-]*(?=\s*:(?!:))/],
  ['function', /[A-Za-z-]+(?=\()/],
  ['number', /-?\d*\.?\d+(?:px|%|rem|em|ms|s|deg|turn|fr|vh|vw|dvh)?\b/],
  ['tag', /[.#][A-Za-z][\w-]*/],
];
const HTML: Rule[] = [
  ['comment', /<!--[\s\S]*?-->/],
  ['tag', /<\/?[A-Za-z][\w:.-]*|\/?>/],
  ['attr', /[\w:@#.[\]()*-]+(?==)/],
  ['string', /(?<==)"[^"]*"|(?<==)'[^']*'/],
  ['keyword', /\{\{|\}\}/],
];
const JSON_RULES: Rule[] = [
  ['attr', /"(?:\\.|[^\\"])*"(?=\s*:)/],
  ['string', /"(?:\\.|[^\\"])*"/],
  ['keyword', /\b(?:true|false|null)\b/],
  ['number', /-?\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b/],
];
const BASH: Rule[] = [
  ['comment', /#[^\n]*/],
  ['string', /"(?:\\.|[^\\"])*"|'[^']*'/],
  ['attr', /(?<=\s)--?[\w-]+/],
  ['function', /^[\w./-]+|(?<=[|&;]\s*)[\w./-]+/m],
];
const LANGS: Record<string, Rule[]> = {
  js: JS, ts: JS, css: CSS, html: HTML, vue: HTML, angular: HTML, xml: HTML, json: JSON_RULES, bash: BASH, shell: BASH,
};

export function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** One HTML string per line, with token spans closed at line ends. Input is escaped. */
export function highlight(code: string, lang: string): string[] {
  const rules = LANGS[lang] || [];
  const lines = [''];
  const push = (text: string, cls?: string) => {
    text.split('\n').forEach((part, n) => {
      if (n) lines.push('');
      if (part) lines[lines.length - 1] += cls ? `<span class="yk21w-tok-${cls}">${escapeHtml(part)}</span>` : escapeHtml(part);
    });
  };
  if (!rules.length) {
    push(code);
    return lines;
  }
  const re = new RegExp(rules.map((r) => `(${r[1].source})`).join('|'), 'gm');
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(code))) {
    if (!m[0]) {
      re.lastIndex++;
      continue;
    }
    push(code.slice(last, m.index));
    for (let g = 1; g < m.length; g++) {
      if (m[g] !== undefined) {
        push(m[0], rules[g - 1][0]);
        break;
      }
    }
    last = re.lastIndex;
  }
  push(code.slice(last));
  return lines;
}

export function dedent(text: string): string {
  const lines = text.replace(/^\n+|\s+$/g, '').split('\n');
  let min = Infinity;
  lines.forEach((l) => {
    if (l.trim()) min = Math.min(min, (l.match(/^\s*/) || [''])[0].length);
  });
  return lines.map((l) => l.slice(min === Infinity ? 0 : min)).join('\n');
}

export interface CodeRender {
  html: string;
  copy: string;
}

/** Highlighted lines for plain code, a diff (+, - and space marks) or a terminal ($ prompts). */
export function renderCode(source: string, lang: string, mode: 'code' | 'diff' | 'terminal'): CodeRender {
  const raw = dedent(source);
  const src = raw.split('\n');
  if (mode === 'terminal') {
    return {
      copy: src.filter((l) => l.startsWith('$ ')).map((l) => l.slice(2)).join('\n'),
      html: src
        .map((l) =>
          l.startsWith('$ ')
            ? `<span class="yk21w-code-line yk21w-code-prompt">${highlight(l.slice(2), 'bash').join('')}</span>`
            : `<span class="yk21w-code-line yk21w-code-output">${escapeHtml(l)}</span>`
        )
        .join(''),
    };
  }
  if (mode === 'diff') {
    return {
      copy: src.filter((l) => l[0] !== '-').map((l) => (/^[+ ]/.test(l) ? l.slice(1) : l)).join('\n'),
      html: src
        .map((l) => {
          const mark = l[0] === '+' || l[0] === '-' || l[0] === ' ' ? l[0] : ' ';
          const body = mark === l[0] ? l.slice(1) : l;
          const cls = mark === '+' ? ' yk21w-code-added' : mark === '-' ? ' yk21w-code-removed' : '';
          return `<span class="yk21w-code-line${cls}"><span class="yk21w-code-mark" aria-hidden="true">${mark} </span>${highlight(body, lang).join('')}</span>`;
        })
        .join(''),
    };
  }
  return { copy: raw, html: highlight(raw, lang).map((l) => `<span class="yk21w-code-line">${l}</span>`).join('') };
}

// ---- Menus ----

/** Enabled menu items that belong directly to `menu` (not to a submenu inside it). */
export function menuItems(menu: HTMLElement): HTMLElement[] {
  return Array.from(menu.querySelectorAll<HTMLElement>('.yk21w-menu-item')).filter(
    (it) => it.closest('.yk21w-menu') === menu && !(it as HTMLButtonElement).disabled && it.getAttribute('aria-disabled') !== 'true'
  );
}

/** The next item whose text starts with `key`, after `from`. */
export function typeAhead(list: HTMLElement[], from: number, key: string): HTMLElement | undefined {
  const lower = key.toLowerCase();
  for (let k = 0; k < list.length; k++) {
    const cand = list[(from + 1 + k) % list.length];
    if ((cand.textContent || '').trim().toLowerCase().startsWith(lower)) return cand;
  }
  return undefined;
}

// ---- Storage ----

export const store = {
  get(key: string): string | null {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string): void {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      /* storage unavailable */
    }
  },
};
