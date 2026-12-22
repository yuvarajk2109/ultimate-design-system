// Stops tints reaching the stylesheet. Reads packages/css/src and reports the file and line of:
// a grey with a hue, a pale wash of a colour, a see-through colour, partial opacity,
// and any colour written outside the token files. The build runs it first; `npm run check:tints` runs it alone.
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// See-through colours the design keeps on purpose: the dialog and drawer cover, and the full-page spinner cover.
const SEE_THROUGH = ['--yk21w-backdrop', '--yk21w-scrim'];
// The one animation that rests at partial opacity: the skeleton's pulse.
const PULSE = 'yk21w-pulse';
// A colour this light is a wash, not a colour.
const PALEST = 88;

const RAW = /#[0-9a-f]{3,8}\b(?![\w-])|\b(?:rgba?|hsla?|hwb|oklch|oklab|lab|lch|color|color-mix)\(/i;
const NAMED = /:[^;{}]*(?<![\w-])(?:white|black|gray|grey|red|green|blue|yellow|orange|purple|pink|brown|beige|ivory|navy|teal|cyan|magenta|silver|gold|whitesmoke|lightgr[ae]y|gainsboro)(?![\w-])/i;
const PALETTE = /var\(--yk21w-(?:neutral|primary|primary-dark|cyan|green|amber|red)-\d+\)/;

// Blanks out comments and urls but keeps every line break, so line numbers stay true.
const blank = (css) => css.replace(/\/\*[\s\S]*?\*\/|url\((?:"[^"]*"|'[^']*'|[^)]*)\)/g, (m) => m.replace(/[^\n]/g, ' '));

// Drops calc(), whose divisions would read as an alpha value.
const withoutCalc = (text) => {
  let out = text;
  while (/calc\([^()]*(?:\([^()]*\)[^()]*)*\)/.test(out)) out = out.replace(/calc\([^()]*(?:\([^()]*\)[^()]*)*\)/g, '0');
  return out;
};

/** Problems in one stylesheet's text, as { line, text, why }. */
export function checkCss(css, isToken = false) {
  const found = [];
  let keyframes = '';
  let depth = 0;
  blank(css).split('\n').forEach((text, i) => {
    const add = (why) => found.push({ line: i + 1, text: css.split('\n')[i].trim(), why });
    const at = text.match(/@keyframes\s+([\w-]+)/);
    if (at) [keyframes, depth] = [at[1], 0];

    if (isToken) {
      const name = (text.match(/^\s*(--[\w-]+)\s*:/) || [])[1] || '';
      if (/color-mix\(/i.test(text)) add('Mixed colours are tints. Write the solid colour.');
      if (/\btransparent\b/.test(text) || (/\/\s*[\d.]+%?\s*\)/.test(withoutCalc(text)) && !SEE_THROUGH.includes(name))) add('This colour is see-through. Use a solid one.');
      if (/#[0-9a-f]{8}\b|#[0-9a-f]{4}\b|\b(?:rgba|hsla)\(/i.test(text)) add('This colour is see-through. Use a solid one.');
      for (const m of text.matchAll(/oklch\((?:from\s+var\([^)]*\)\s+)?([\d.]+)%\s+(calc\([^)]*\)|[\d.]+)/g)) {
        const plain = Number(m[2]) === 0;
        if (/^--yk21w-neutral-/.test(name) && !plain) add('This grey has a hue. Neutrals have zero chroma.');
        else if (!plain && Number(m[1]) > PALEST) add(`This is a pale wash of a colour. Keep its lightness at ${PALEST}% or below.`);
      }
    } else {
      if (RAW.test(text) || NAMED.test(text)) add('Colours come only from tokens. Use a semantic one.');
      if (PALETTE.test(text)) add('Palette tokens feed the semantic tokens only. Use a semantic one.');
      const opacity = text.match(/(?<![\w-])opacity:\s*([\d.]+%?)/);
      if (opacity && !['0', '1', '0%', '100%'].includes(opacity[1]) && keyframes !== PULSE) add('Partial opacity makes a tint. Use a solid colour.');
    }

    if (keyframes) {
      depth += (text.match(/{/g) || []).length - (text.match(/}/g) || []).length;
      if (depth <= 0 && text.includes('}')) keyframes = '';
    }
  });
  return found;
}

/** Problems across packages/css/src, as printable messages. */
export function checkTints() {
  const dir = join(root, 'packages/css/src');
  return readdirSync(dir, { recursive: true })
    .filter((f) => String(f).endsWith('.css'))
    .sort()
    .flatMap((f) => {
      const file = join(dir, String(f));
      return checkCss(readFileSync(file, 'utf8'), /[\\/]tokens[\\/]/.test(file)).map(
        (p) => `${relative(root, file).replace(/\\/g, '/')} line ${p.line}\n  ${p.text}\n  ${p.why}`
      );
    });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const problems = checkTints();
  if (problems.length) {
    console.error(`${problems.length} ${problems.length === 1 ? 'tint' : 'tints'} found\n\n${problems.join('\n\n')}`);
    process.exit(1);
  }
  console.log('no tints found');
}
