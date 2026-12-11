// Writes the generated half of agent-instructions/reference from the showcase, the docs and the built CSS:
// index.md, tokens.md, icons.md, exports.md, classes.txt and one Markdown file per component and layout.
// Run `npm run build` first. Refuses to overwrite generated files that were edited by hand; --force overwrites them.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const p = (...parts) => join(root, ...parts);
const out = p('agent-instructions/reference');
const read = (file) => readFileSync(p(file), 'utf8');

// ---- Hand-edit guard: generated files are recorded with their hashes, as in scripts/build.mjs ----
const MANIFEST = join(out, '.generated.json');
const hash = (file) => createHash('sha256').update(readFileSync(file)).digest('hex');

function handEdits() {
  if (!existsSync(MANIFEST)) return [];
  const known = JSON.parse(readFileSync(MANIFEST, 'utf8'));
  return Object.entries(known)
    .filter(([rel, h]) => !existsSync(join(out, rel)) || hash(join(out, rel)) !== h)
    .map(([rel]) => rel);
}

// ---- Load the showcase registry, pages, notes and snippets in a DOM ----
function loadShowcase() {
  const dom = new JSDOM('<!doctype html><body></body>', { runScripts: 'outside-only' });
  const scripts = [
    'showcase/core/registry.js',
    'showcase/core/pages/tokens.js',
    'showcase/core/pages/components.js',
    'showcase/core/pages/components-2.js',
    'showcase/core/pages/components-3.js',
    'showcase/core/pages/layouts.js',
    'showcase/design/notes.js',
    'showcase/angular/snippets.js',
    'showcase/vue/snippets.js',
  ];
  for (const file of scripts) dom.window.eval(read(file));
  return dom.window.Showcase;
}

// ---- docs/COMPONENTS.md rows, keyed by name ----
function componentRows() {
  const rows = {};
  for (const line of read('docs/COMPONENTS.md').split('\n')) {
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length === 4 && /^(CSS|Component)$/.test(cells[1])) rows[cells[0]] = { kind: cells[1], what: cells[2], variants: cells[3] };
  }
  return rows;
}

// ---- Markdown helpers ----
const fence = (lang, code) => {
  const ticks = code.includes('```') ? '````' : '```';
  return `${ticks}${lang}\n${code.trim()}\n${ticks}`;
};
const snippet = (value, lang) => (typeof value === 'object' ? { lang: value.lang, code: value.code } : { lang, code: value });

// A mount function drives a demo with the plain JavaScript API. Its source is the plain usage, re-indented from column 0.
function mountSource(fn) {
  const lines = fn.toString().split('\n');
  const cut = lines[lines.length - 1].match(/^ */)[0].length;
  const head = lines[0].replace(/^function\s*\(/, 'function mount(');
  return [head, ...lines.slice(1).map((l) => l.slice(Math.min(cut, l.match(/^ */)[0].length)))].join('\n');
}

function pageDoc(S, page, row) {
  const md = [`# ${page.title}`, ''];
  const kind = page.kind === 'Component' ? 'Component: Angular and Vue components, plus plain HTML driven by `yk21w.js`' : 'CSS: classes on native HTML, no framework component';
  md.push(`Kind: ${kind}.`, '');
  if (row) md.push(`${row.what}.`, '', `Variants and properties: ${row.variants}.`, '');
  const notes = S.notes[page.id];
  if (notes && notes.length) md.push('## Usage', '', ...notes.map((n) => `- ${n}`), '');

  for (const block of page.blocks || []) {
    md.push(`## ${block.title || 'Example'}`, '');
    // Showcase-only hooks (data-sc-* attributes) only drive the demo.
    const html = S.markup(block.html).replace(/ data-sc-[a-z-]+(="[^"]*")?/g, '');
    if (html.trim()) md.push('HTML', '', fence('html', html), '');
    const angular = (S.snippets.angular[page.id] || {})[block.id];
    const vue = (S.snippets.vue[page.id] || {})[block.id];
    if (angular) {
      const s = snippet(angular, 'html');
      md.push(`Angular (import from \`yk21.web/angular\`)`, '', fence(s.lang, s.code), '');
    }
    if (vue) {
      const s = snippet(vue, 'vue');
      md.push(`Vue (import from \`yk21.web/vue\`)`, '', fence(s.lang, s.code), '');
    }
  }

  if (page.mount) {
    md.push(
      '## Plain JavaScript',
      '',
      'The showcase drives this demo with the code below; plain HTML projects use the same `window.yk21w` calls and events. `root` is the page, and an element found by a `#sc-…` id is the element your own page provides. `S.icon(name)` and `i(name)` stand for `<svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-name"></use></svg>`. Angular and Vue projects use the components above instead.',
      '',
      fence('js', mountSource(page.mount)),
      ''
    );
  }
  return md.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

// ---- Tokens: custom properties from the token sources, grouped by their comment headings ----
function tokenGroups(file) {
  const groups = [];
  let current = null;
  for (const line of read(file).split('\n')) {
    // Preference overrides, such as reduced motion, are not separate tokens.
    if (/^\s*@media/.test(line)) break;
    const comment = line.match(/^\s*\/\*\s*(.*?)\s*(\*\/\s*)?$/);
    let title = comment ? comment[1] : '';
    if (title.length > 30) title = title.split(/[:.]/)[0];
    const heading = comment ? [null, title] : null;
    const prop = line.match(/^\s*(--yk21w-[a-z0-9-]+):\s*(.+);\s*$/);
    if (heading && !/^Scale tokens|^Semantic tokens|^Palette/i.test(heading[1])) {
      current = { title: heading[1].trim(), tokens: [] };
      groups.push(current);
    } else if (prop && !prop[1].startsWith('--yk21w-mask')) {
      if (!current) groups.push((current = { title: 'Tokens', tokens: [] }));
      current.tokens.push({ name: prop[1], value: prop[2] });
    }
  }
  return groups.filter((g) => g.tokens.length);
}

function scaleGroups() {
  const tokens = tokenGroups('packages/css/src/tokens/scale.css').flatMap((g) => g.tokens);
  const by = (title, re) => ({ title, tokens: tokens.filter((t) => re.test(t.name)) });
  return [
    by('Spacing (padding, margin, gap)', /-space-/),
    by('Control and icon sizes', /-(control|icon)-/),
    by('Borders and radius', /-(border-width|radius|button-radius)/),
    by('Type', /-(font|text|leading|weight)-/),
    by('Motion', /-(duration|ease)/),
    by('Layers (z-index)', /-layer-/),
    by('Page widths', /-page-/),
  ].filter((g) => g.tokens.length);
}

function tokensDoc() {
  const md = [
    '# Tokens',
    '',
    'Every colour in custom styles comes from a semantic token below. Never use hex, rgb, hsl, oklch or named colours, and never the palette tokens (`--yk21w-neutral-*`, `--yk21w-primary-600` and the like) directly. Semantic colour tokens switch between light and dark on their own.',
    '',
    'Spacing, sizes and type in custom styles use the scale tokens, which are multiples of 4px.',
    '',
    '## Colour',
    '',
  ];
  for (const g of tokenGroups('packages/css/src/tokens/semantic.css')) {
    md.push(`### ${g.title}`, '', g.tokens.map((t) => `- \`${t.name}\``).join('\n'), '');
  }
  md.push('## Scale', '');
  for (const g of scaleGroups()) {
    md.push(`### ${g.title}`, '', '| Token | Value |', '|---|---|', ...g.tokens.map((t) => `| \`${t.name}\` | \`${t.value}\` |`), '');
  }
  md.push(
    '## Theme',
    '',
    '- `data-theme="light"` or `data-theme="dark"` on any element fixes the mode inside it; without it the system follows the user\'s preference.',
    '- `--yk21w-primary-seed` is the only way to change the primary colour; every primary shade derives from it.',
    ''
  );
  return md.join('\n');
}

function iconsDoc() {
  const names = readdirSync(p('packages/icons/svg')).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4)).sort();
  return [
    '# Icons',
    '',
    `The system's own ${names.length} icons. Use only these; no icon libraries, icon fonts or emoji. If none fits, say so and ask.`,
    '',
    '| Plain HTML | Angular | Vue |',
    '|---|---|---|',
    '| `<svg class="yk21w-icon" aria-hidden="true"><use href="#yk21w-icon-search"></use></svg>` | `<svg yk21wIcon="search"></svg>` | `<Yk21wIcon name="search" />` |',
    '',
    'An icon-only button always has an `aria-label` and a tooltip with the same text (see components/icon-button.md). Icons never go in headings.',
    '',
    '## Names',
    '',
    names.map((n) => `- \`${n}\``).join('\n'),
    '',
  ].join('\n');
}

// Every class the system defines or emits: selectors in the built CSS, plus the hook classes that the plain behaviours,
// the Angular and Vue components and the showcase markup put in class lists without styling them.
const CLASS_LISTS = [
  /\b(?:class|className|:class|\[class\]|\[ngClass\])\s*=\s*"([^"]*)"/g,
  /\b(?:class|className)\s*=\s*'([^']*)'/g,
  /\[class\.([a-z0-9-]+)\]/g,
  /classList\.(?:add|remove|toggle)\(([^)]*)\)/g,
];

function sourceFiles(dir) {
  return readdirSync(p(dir), { recursive: true })
    .map((f) => join(p(dir), f))
    .filter((f) => /\.(js|ts|vue)$/.test(f) && !/\.spec\.ts$/.test(f) && statSync(f).isFile());
}

function classList(markup) {
  const css = readFileSync(p('packages/css/dist/styles.css'), 'utf8').replace(/url\([^)]*\)/g, '');
  const names = new Set(css.match(/\.yk21w-[a-z0-9-]+/g).map((c) => c.slice(1)));
  const texts = [markup, ...['packages/js/src', 'packages/angular/src/lib', 'packages/vue/src'].flatMap(sourceFiles).map((f) => readFileSync(f, 'utf8'))];
  for (const text of texts) {
    for (const re of CLASS_LISTS) {
      for (const m of text.matchAll(re)) for (const t of m[1].matchAll(/(?<![\w-])yk21w-[a-z0-9-]*[a-z0-9]\b(?!-)/g)) names.add(t[0]);
    }
  }
  return [...names].sort().join('\n') + '\n';
}

// ---- Framework exports: Angular classes with their selectors, Vue exports from index.ts ----
function exportsDoc() {
  const angular = [];
  const libDir = p('packages/angular/src/lib');
  for (const dir of readdirSync(libDir).filter((d) => d !== 'core').sort()) {
    for (const file of readdirSync(join(libDir, dir)).filter((f) => f.endsWith('.ts') && !f.endsWith('.spec.ts'))) {
      const src = readFileSync(join(libDir, dir, file), 'utf8');
      const re = /(?:selector:\s*'([^']+)'[\s\S]*?\}\)\s*|@Service\([^)]*\)\s*)export class (\w+)/g;
      for (const m of src.matchAll(re)) angular.push({ name: m[2], selector: m[1] || 'injectable service' });
    }
  }
  const vue = [...read('packages/vue/src/index.ts').matchAll(/export \{ ([^}]+) \}/g)]
    .flatMap((m) => m[1].split(',').map((s) => s.trim()))
    .filter((s) => !s.startsWith('type '))
    .map((s) => s.replace(/^default as /, ''));
  return [
    '# Framework Exports',
    '',
    'Import Angular items from `yk21.web/angular` and add them to the standalone component\'s `imports`. Import Vue items from `yk21.web/vue`. Angular selectors are attributes on the real outer element, so the element in the selector is the one to write.',
    '',
    '## Angular',
    '',
    '| Export | Selector |',
    '|---|---|',
    ...angular.map((a) => `| \`${a.name}\` | \`${a.selector}\` |`),
    '',
    '## Vue',
    '',
    vue.map((v) => `- \`${v}\``).join('\n'),
    '',
  ].join('\n');
}

function indexDoc(S, rows) {
  const md = [
    '# Catalogue',
    '',
    'Find what the screen needs here, then open its file. CSS items are classes on native HTML; Component items also exist as Angular and Vue components.',
    '',
  ];
  for (const section of ['components', 'layouts']) {
    md.push(`## ${section === 'components' ? 'Components' : 'Layouts'}`, '', '| Name | Kind | What it is | File |', '|---|---|---|---|');
    const pages = S.pages.filter((pg) => pg.section === section).sort((a, b) => a.title.localeCompare(b.title));
    for (const pg of pages) {
      const what = rows[pg.title] ? rows[pg.title].what : pg.keywords;
      md.push(`| ${pg.title} | ${pg.kind} | ${what} | [${section}/${pg.id}.md](${section}/${pg.id}.md) |`);
    }
    md.push('');
  }
  md.push('## Other References', '', '- [setup.md](setup.md): installing and loading the system', '- [tokens.md](tokens.md): colour and scale tokens for custom styles', '- [icons.md](icons.md): icon names', '- [exports.md](exports.md): Angular and Vue export names and selectors', '- [classes.txt](classes.txt): every class the system defines', '');
  return md.join('\n');
}

// ---- Write ----
function generate() {
  if (!existsSync(p('packages/css/dist/styles.css'))) throw new Error('packages/css/dist/styles.css is missing: run npm run build first.');
  const edited = handEdits();
  if (edited.length && !process.argv.includes('--force')) {
    throw new Error(
      'Generated files in agent-instructions/reference were changed by hand and would be overwritten:\n' +
        edited.map((f) => '  ' + f).join('\n') +
        '\nMove the change into the showcase, the docs or scripts/agent-docs.mjs, then run again with --force (npm run agent-docs -- --force).'
    );
  }

  const S = loadShowcase();
  const rows = componentRows();
  const files = {
    'index.md': indexDoc(S, rows),
    'tokens.md': tokensDoc(),
    'icons.md': iconsDoc(),
    'exports.md': exportsDoc(),
  };
  for (const page of S.pages) {
    if (page.section === 'tokens') continue;
    files[`${page.section}/${page.id}.md`] = pageDoc(S, page, rows[page.title]);
  }
  files['classes.txt'] = classList(Object.values(files).join('\n'));

  for (const dir of ['components', 'layouts']) rmSync(join(out, dir), { recursive: true, force: true });
  for (const [rel, text] of Object.entries(files)) {
    mkdirSync(dirname(join(out, rel)), { recursive: true });
    writeFileSync(join(out, rel), text);
  }
  const manifest = Object.fromEntries(Object.keys(files).sort().map((rel) => [rel, hash(join(out, rel))]));
  writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
  console.log(`agent-instructions/reference: ${Object.keys(files).length} files`);
}

try {
  generate();
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
