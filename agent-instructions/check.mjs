#!/usr/bin/env node
// Checks a project's source against the yk21-web rules for agents (INSTRUCTIONS.md).
// Usage: node node_modules/yk21.web/agent-instructions/check.mjs [paths...]   (default: src)
// Errors break a rule and exit with code 1; warnings need a look. Node built-ins only.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const known = new Set(readFileSync(join(here, 'reference/classes.txt'), 'utf8').split('\n').filter(Boolean));
const icons = new Set([...readFileSync(join(here, 'reference/icons.md'), 'utf8').matchAll(/^- `([a-z0-9-]+)`$/gm)].map((m) => m[1]));

const STYLE_FILES = new Set(['.css', '.scss', '.sass', '.less', '.styl']);
const MARKUP_FILES = new Set(['.html', '.htm', '.vue', '.svelte', '.astro', '.jsx', '.tsx', '.ts', '.js', '.mjs']);
const SKIP_DIRS = new Set(['node_modules', 'dist', 'build', '.angular', '.vite', '.next', '.nuxt', 'coverage', '.git', 'out']);

const NAMED_COLOURS =
  'black|white|red|green|blue|yellow|orange|purple|pink|brown|gray|grey|silver|gold|navy|teal|cyan|magenta|lime|maroon|olive|aqua|fuchsia|indigo|violet|crimson|coral|salmon|tomato|beige|ivory|khaki|lavender|plum|orchid|tan|turquoise|skyblue|steelblue|slategray|slategrey|darkgray|darkgrey|lightgray|lightgrey|whitesmoke|gainsboro';
const COLOUR_PROPS = '(?:color|background(?:-color)?|border(?:-[a-z]+)*-color|border(?:-(?:top|right|bottom|left|block|inline)(?:-(?:start|end))?)?|outline(?:-color)?|fill|stroke|caret-color|accent-color|text-decoration-color|column-rule(?:-color)?)';

const STYLE_RULES = [
  { re: /#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\b(?![\w-])/gi, msg: 'raw hex colour: use a semantic --yk21w- colour token', level: 'error' },
  { re: /\b(?:rgba?|hsla?|hwb|oklch|oklab|lab|lch|color)\(/gi, msg: 'raw colour function: use a semantic --yk21w- colour token', level: 'error' },
  { re: new RegExp(`(?:^|[;{\\s"'])${COLOUR_PROPS}\\s*:\\s*[^;"'}]*\\b(?:${NAMED_COLOURS})\\b`, 'gi'), msg: 'named colour: use a semantic --yk21w- colour token', level: 'error' },
  { re: /\b(?:box-shadow|text-shadow)\s*:\s*(?!\s*none\b)[^;"'}]+/gi, msg: 'shadow: the system has no shadows; use surface tone and borders', level: 'error' },
  { re: /\bdrop-shadow\(/gi, msg: 'drop shadow: the system has no shadows', level: 'error' },
  { re: /\b(?:repeating-)?(?:linear|radial|conic)-gradient\(/gi, msg: 'gradient: the system has no gradients', level: 'error' },
  { re: /\btext-transform\s*:\s*uppercase/gi, msg: 'uppercase text: use sentence case or title case', level: 'error' },
  { re: /\bfont-variant(?:-caps)?\s*:\s*(?:all-)?(?:small|petite)-caps/gi, msg: 'small caps: no all-caps styling', level: 'error' },
  { re: /--yk21w-(?:neutral|primary|primary-dark|cyan|green|amber|red)-\d+\b|--yk21w-data-(?:light|dark)-\d/g, msg: 'palette token: use the semantic tokens in reference/tokens.md', level: 'warning' },
  { re: /--yk21w-(?!primary-seed\b)[a-z0-9-]+\s*:/g, msg: 'overrides a system token: only --yk21w-primary-seed may be set', level: 'warning' },
  { re: /\.yk21w-[a-z0-9-]+[^{};]*\{/g, msg: 'restyles a system class: put custom styles on the project\'s own classes', level: 'warning' },
];

const ICON_LIBS = /(?:from\s+|require\(|@import\s+|href=)["'][^"']*(?:lucide|@fortawesome|font-awesome|fontawesome|material-icons|material-symbols|@mui\/icons|heroicons|bootstrap-icons|ionicons|@tabler\/icons|react-icons|@iconify|phosphor|remixicon|feather-icons|boxicons|primeicons)[^"']*["']/gi;
const ICON_FONT_CLASSES = /\bclass(?:Name)?\s*=\s*["'][^"']*\b(?:fa|fas|far|fab|material-icons|material-symbols-[a-z]+|bi|icon-[a-z]+)\b(?:\s|["'])/g;
const EMOJI = /\p{Extended_Pictographic}/gu;

const findings = [];
const lineOf = (text, index) => text.slice(0, index).split('\n').length;
const report = (file, text, index, level, msg) => findings.push({ file, line: lineOf(text, index), level, msg });

// Parts of a file that hold CSS, with their offsets: whole style files, <style> blocks, style attributes and bindings,
// Angular `styles:` entries and CSS-in-JS template literals.
function styleRegions(file, text) {
  if (STYLE_FILES.has(extname(file))) return [{ start: 0, text }];
  const regions = [];
  const add = (re, group = 1) => {
    for (const m of text.matchAll(re)) regions.push({ start: m.index + m[0].indexOf(m[group]), text: m[group] });
  };
  add(/<style\b[^>]*>([\s\S]*?)<\/style>/gi);
  add(/(?:\s|^)(?:style|:style|v-bind:style|\[style\]|\[ngStyle\])\s*=\s*"([^"]*)"/g);
  add(/(?:\s|^)(?:style|:style|\[style\])\s*=\s*'([^']*)'/g);
  add(/\[style\.[a-z-]+(?:\.[a-z%]+)?\]\s*=\s*"([^"]*)"/g);
  add(/\bstyles\s*:\s*(\[[\s\S]*?\]|`[\s\S]*?`)/g);
  add(/\bcss`([\s\S]*?)`/g);
  add(/\bstyled\.[a-z]+`([\s\S]*?)`/g);
  return regions;
}

// Class lists in markup: class, className, :class, [class], [ngClass] and [class.name] bindings, classList calls.
function classTokens(text) {
  const out = [];
  const patterns = [
    /\b(?:class|className|:class|v-bind:class|\[class\]|\[ngClass\])\s*=\s*"([^"]*)"/g,
    /\b(?:class|className|:class|\[class\])\s*=\s*'([^']*)'/g,
    /\bclassName\s*=\s*\{`([^`]*)`\}/g,
    /\[class\.([a-z0-9-]+)\]/g,
    /classList\.(?:add|remove|toggle|contains)\(([^)]*)\)/g,
  ];
  for (const re of patterns) {
    for (const m of text.matchAll(re)) {
      const base = m.index + m[0].indexOf(m[1]);
      // A name ending in a dash is a prefix completed in code, such as 'yk21w-button-' + style.
      for (const t of m[1].matchAll(/(?<![\w-])yk21w-[a-z0-9-]+/g)) if (!t[0].endsWith('-')) out.push({ name: t[0], index: base + t.index });
    }
  }
  return out;
}

function checkFile(file) {
  const text = readFileSync(file, 'utf8');
  const ext = extname(file);

  for (const region of styleRegions(file, text)) {
    for (const rule of STYLE_RULES) {
      for (const m of region.text.matchAll(rule.re)) {
        // Hex-like strings that are icon ids or anchors are not colours, and the primary seed takes any colour.
        if (rule.msg.startsWith('raw hex') && /#yk21w-|href=|url\(/.test(region.text.slice(Math.max(0, m.index - 8), m.index + 1))) continue;
        if (rule.level === 'error' && /--yk21w-primary-seed\s*:[^;}]*$/.test(region.text.slice(0, m.index))) continue;
        report(file, text, region.start + m.index, rule.level, rule.msg);
      }
    }
  }

  if (!MARKUP_FILES.has(ext)) return;

  for (const t of classTokens(text)) {
    if (!known.has(t.name)) report(file, text, t.index, 'error', `unknown class ${t.name}: it is not in the design system (reference/classes.txt)`);
  }

  for (const m of text.matchAll(/#yk21w-icon-([a-z0-9-]+)|yk21wIcon="([a-z0-9-]+)"|<Yk21wIcon\b[^>]*(?<![\w:.-])name="([a-z0-9-]+)"|(?<![\w:.-])icon="([a-z0-9-]+)"/g)) {
    const name = m[1] || m[2] || m[3] || m[4];
    if (!icons.has(name)) report(file, text, m.index, 'error', `unknown icon "${name}": use a name from reference/icons.md`);
  }

  for (const m of text.matchAll(ICON_LIBS)) report(file, text, m.index, 'error', 'icon library: use the system\'s icons only (reference/icons.md)');
  for (const m of text.matchAll(ICON_FONT_CLASSES)) report(file, text, m.index, 'warning', 'looks like an icon font class: use the system\'s icons only');

  // Emoji in markup and strings; comments are skipped.
  const code = text.replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|(^|[^:])\/\/.*$/gm, (c) => c.replace(/[^\n]/g, ' '));
  for (const m of code.matchAll(EMOJI)) report(file, text, m.index, 'error', 'emoji: use the system\'s icons, or plain text');

  // Icon-only buttons need an accessible name, and plain ones a tooltip.
  for (const m of text.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)) {
    const [, attrs, inner] = m;
    const visible = inner.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/\{\{[\s\S]*?\}\}/g, 'x').trim();
    if (visible || !/<svg|yk21wIcon|Yk21wIcon/.test(inner)) continue;
    if (!/\baria-label(?:ledby)?\b|\[attr\.aria-label\]|:aria-label/.test(attrs)) {
      report(file, text, m.index, 'error', 'icon-only button without aria-label: use Icon Button, or add aria-label and a tooltip');
    } else if (!/yk21w-tooltip/.test(text.slice(Math.max(0, m.index - 200), m.index + m[0].length + 200))) {
      report(file, text, m.index, 'warning', 'icon-only button without a tooltip: wrap it in yk21w-tooltip or use Icon Button');
    }
  }

  // Text separators between pieces of text.
  for (const m of text.matchAll(/>\s*[·•|]\s*</g)) report(file, text, m.index, 'warning', 'separator character between text: separate with spacing or layout');
}

function walk(path, files) {
  if (!existsSync(path)) return;
  const st = statSync(path);
  if (st.isDirectory()) {
    for (const entry of readdirSync(path)) if (!SKIP_DIRS.has(entry)) walk(join(path, entry), files);
  } else if (STYLE_FILES.has(extname(path)) || MARKUP_FILES.has(extname(path))) {
    if (!/\.(spec|test|d)\.[a-z]+$/.test(path)) files.push(path);
  }
}

const targets = process.argv.slice(2).filter((a) => !a.startsWith('-'));
const files = [];
for (const t of targets.length ? targets : ['src']) walk(t, files);
if (!files.length) {
  console.error('No files to check. Pass the folders that hold the project\'s source, such as: node check.mjs src');
  process.exit(2);
}
files.forEach(checkFile);

findings.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);
for (const f of findings) console.log(`${relative(process.cwd(), f.file).replaceAll('\\', '/')}:${f.line}  ${f.level}  ${f.msg}`);
const errors = findings.filter((f) => f.level === 'error').length;
const warnings = findings.length - errors;
console.log(`\n${files.length} files checked: ${errors} errors, ${warnings} warnings`);
process.exit(errors ? 1 : 0);
