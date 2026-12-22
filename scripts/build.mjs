// Builds the stylesheet, icon sprite and plain JavaScript behaviours, then copies them into the showcase.
// No dependencies: Node built-ins only. Run with --watch to rebuild on change.
// Refuses to overwrite built files that were edited by hand; --force overwrites them anyway.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, cpSync, rmSync, watch, existsSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkTints } from './check-tints.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const p = (...parts) => join(root, ...parts);

// Icons that CSS needs as mask images (checkbox ticks, select chevrons and so on).
const CSS_ICONS = ['check', 'minus', 'chevron-down', 'chevron-right', 'x', 'search', 'calendar', 'lock'];

function readIcons() {
  const dir = p('packages/icons/svg');
  return readdirSync(dir)
    .filter((f) => f.endsWith('.svg'))
    .sort()
    .map((f) => {
      const name = f.slice(0, -4);
      const svg = readFileSync(join(dir, f), 'utf8');
      const inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').trim();
      return { name, svg: svg.trim(), inner };
    });
}

// Follows @import "file.css"; lines in order, inlining each partial once.
function bundleCss(file, seen = new Set()) {
  if (seen.has(file)) return '';
  seen.add(file);
  const src = readFileSync(file, 'utf8');
  return src.replace(/^@import\s+["']([^"']+)["'];\s*$/gm, (_, rel) => bundleCss(join(dirname(file), rel), seen));
}

function buildIcons(icons) {
  const out = p('packages/icons/dist');
  mkdirSync(out, { recursive: true });
  const symbols = icons
    .map((i) => `<symbol id="yk21w-icon-${i.name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${i.inner}</symbol>`)
    .join('');
  const sprite = `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">${symbols}</svg>`;
  writeFileSync(join(out, 'sprite.svg'), sprite);
  const js =
    '// Injects the yk21w icon sprite into the page so <use href="#yk21w-icon-name"> works, including from file://.\n' +
    '(function () {\n' +
    `  var sprite = ${JSON.stringify(sprite)};\n` +
    '  function inject() {\n' +
    "    if (document.getElementById('yk21w-icon-sprite')) return;\n" +
    "    var holder = document.createElement('div');\n" +
    "    holder.id = 'yk21w-icon-sprite';\n" +
    "    holder.setAttribute('aria-hidden', 'true');\n" +
    '    holder.innerHTML = sprite;\n' +
    '    document.body.prepend(holder);\n' +
    '  }\n' +
    "  if (document.body) inject(); else document.addEventListener('DOMContentLoaded', inject);\n" +
    `  window.yk21wIcons = ${JSON.stringify(icons.map((i) => i.name))};\n` +
    '})();\n';
  writeFileSync(join(out, 'icons.js'), js);
}

function iconMaskCss(icons) {
  const lines = icons
    .filter((i) => CSS_ICONS.includes(i.name))
    .map((i) => {
      const svg = i.svg.replace(/stroke="currentColor"/g, 'stroke="black"').replace(/\s+/g, ' ');
      return `  --yk21w-mask-${i.name}: url("data:image/svg+xml,${encodeURIComponent(svg)}");`;
    });
  // Inputs cannot hold a mask, so the lock they show is an image in a mid grey that reads in both modes.
  const lock = icons.find((i) => i.name === 'lock').svg.replace(/stroke="currentColor"/g, 'stroke="#808080"').replace(/\s+/g, ' ');
  lines.push(`  --yk21w-image-lock: url("data:image/svg+xml,${encodeURIComponent(lock)}");`);
  return `@layer yk21w.tokens {\n  :root {\n${lines.join('\n')}\n  }\n}\n`;
}

function buildCss(icons) {
  const out = p('packages/css/dist');
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  const header = '/* yk21-web design system. Built file: edit packages/css/src instead. */\n';
  const css = header + bundleCss(p('packages/css/src/index.css')) + '\n' + iconMaskCss(icons);
  writeFileSync(join(out, 'styles.css'), css);
  cpSync(p('packages/css/fonts'), join(out, 'fonts'), { recursive: true });
}

function buildJs() {
  const dir = p('packages/js/src');
  const out = p('packages/js/dist');
  mkdirSync(out, { recursive: true });
  const files = readdirSync(dir).filter((f) => f.endsWith('.js')).sort((a, b) => (a === 'core.js' ? -1 : b === 'core.js' ? 1 : a.localeCompare(b)));
  const js = files.map((f) => `// ${f}\n` + readFileSync(join(dir, f), 'utf8')).join('\n');
  writeFileSync(join(out, 'yk21w.js'), '// yk21w behaviours. Built file: edit packages/js/src instead.\n' + js);
}

function copyToShowcase() {
  const lib = p('showcase/lib');
  rmSync(lib, { recursive: true, force: true });
  mkdirSync(lib, { recursive: true });
  cpSync(p('packages/css/dist'), lib, { recursive: true });
  cpSync(p('packages/icons/dist/icons.js'), join(lib, 'icons.js'));
  cpSync(p('packages/js/dist/yk21w.js'), join(lib, 'yk21w.js'));
}

// Every build records a hash of each file it writes. A later build first checks those hashes,
// so a hand edit in an output folder is reported instead of silently lost.
const OUTPUTS = ['packages/css/dist', 'packages/icons/dist', 'packages/js/dist', 'showcase/lib'];
const MANIFEST = '.build-manifest.json';

function listFiles(dir) {
  return readdirSync(dir, { recursive: true })
    .map((f) => join(dir, f))
    .filter((f) => statSync(f).isFile() && !f.endsWith(MANIFEST));
}

const hash = (file) => createHash('sha256').update(readFileSync(file)).digest('hex');

function handEdits() {
  const found = [];
  for (const out of OUTPUTS) {
    const dir = p(out);
    const manifest = join(dir, MANIFEST);
    if (!existsSync(manifest)) continue;
    const known = JSON.parse(readFileSync(manifest, 'utf8'));
    for (const file of listFiles(dir)) {
      const rel = relative(dir, file).replaceAll('\\', '/');
      if (known[rel] !== hash(file)) found.push(`${out}/${rel}`);
    }
  }
  return found;
}

function writeManifests() {
  for (const out of OUTPUTS) {
    const dir = p(out);
    if (!existsSync(dir)) continue;
    const entries = listFiles(dir).map((f) => [relative(dir, f).replaceAll('\\', '/'), hash(f)]).sort(([a], [b]) => a.localeCompare(b));
    writeFileSync(join(dir, MANIFEST), JSON.stringify(Object.fromEntries(entries), null, 2) + '\n');
  }
}

function build() {
  const started = Date.now();
  const tints = checkTints();
  if (tints.length) throw new Error(`Build stopped: ${tints.length} ${tints.length === 1 ? 'tint' : 'tints'} found\n\n${tints.join('\n\n')}`);
  const edited = handEdits();
  if (edited.length && !process.argv.includes('--force')) {
    throw new Error(
      'Built files were added or changed by hand and would be overwritten:\n' +
        edited.map((f) => '  ' + f).join('\n') +
        '\nMove the change into the source folder, then run the build again with --force (npm run build -- --force).'
    );
  }
  const icons = readIcons();
  buildIcons(icons);
  buildCss(icons);
  buildJs();
  copyToShowcase();
  writeManifests();
  console.log(`built in ${Date.now() - started}ms`);
}

try {
  build();
} catch (e) {
  console.error(e.message);
  if (!process.argv.includes('--watch')) process.exit(1);
}

if (process.argv.includes('--watch')) {
  let timer;
  for (const dir of ['packages/css/src', 'packages/icons/svg', 'packages/js/src']) {
    if (!existsSync(p(dir))) continue;
    watch(p(dir), { recursive: true }, () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        try { build(); } catch (e) { console.error(e.message); }
      }, 80);
    });
  }
  console.log('watching for changes');
}
