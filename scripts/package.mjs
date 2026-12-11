// Builds the publishable yk21.web package into dist/yk21.web: styles, fonts, icons, plain JavaScript,
// Angular components (ng-packagr), Vue components (Vite library build) and the agent instructions, under one package.json.
// Run with --pack to also write the .tgz that `npm publish` would upload, into dist.
import { execSync } from 'node:child_process';
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const p = (...parts) => join(root, ...parts);
const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));
const run = (cmd, cwd = root) => execSync(cmd, { cwd, stdio: 'inherit' });

const out = p('dist/yk21.web');

function buildAll() {
  run('node scripts/build.mjs');
  run('node scripts/agent-docs.mjs');
  run('npx ng-packagr -p ng-package.json -c tsconfig.lib.json', p('packages/angular'));
  run('npx vite build', p('packages/vue'));
  run('npx vue-tsc -p tsconfig.lib.json', p('packages/vue'));
}

function copyFiles() {
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  cpSync(p('packages/css/dist/styles.css'), join(out, 'styles.css'));
  cpSync(p('packages/css/dist/fonts'), join(out, 'fonts'), { recursive: true });
  cpSync(p('packages/icons/dist/icons.js'), join(out, 'icons.js'));
  cpSync(p('packages/icons/dist/sprite.svg'), join(out, 'sprite.svg'));
  cpSync(p('packages/icons/svg'), join(out, 'icons'), { recursive: true });
  cpSync(p('packages/js/dist/yk21w.js'), join(out, 'yk21w.js'));
  cpSync(p('packages/angular/dist/fesm2022'), join(out, 'angular/fesm2022'), { recursive: true });
  cpSync(p('packages/angular/dist/types'), join(out, 'angular/types'), { recursive: true });
  // ng-packagr's bundled types refer to their own package by its workspace name; point them at the published subpath.
  for (const file of readdirSync(join(out, 'angular/types'))) {
    const path = join(out, 'angular/types', file);
    writeFileSync(path, readFileSync(path, 'utf8').replaceAll('"yk21.web-angular"', '"yk21.web/angular"'));
  }
  cpSync(p('packages/vue/dist'), join(out, 'vue'), { recursive: true });
  // The generator's hash manifest stays in the repository.
  cpSync(p('agent-instructions'), join(out, 'agent-instructions'), { recursive: true, filter: (src) => !src.endsWith('.generated.json') });
  cpSync(p('packages/README.md'), join(out, 'README.md'));
  cpSync(p('LICENSE'), join(out, 'LICENSE'));
}

function writeManifest() {
  const base = readJson(p('package.json'));
  const angular = readJson(p('packages/angular/dist/package.json'));
  const vue = readJson(p('packages/vue/package.json'));
  const peers = { ...angular.peerDependencies, ...vue.peerDependencies };
  const manifest = {
    name: base.name,
    version: base.version,
    description: base.description,
    license: base.license,
    repository: base.repository,
    keywords: base.keywords,
    type: 'module',
    style: './styles.css',
    sideEffects: ['*.css', './icons.js', './yk21w.js'],
    exports: {
      './package.json': './package.json',
      './styles.css': './styles.css',
      './fonts/*': './fonts/*',
      './icons.js': './icons.js',
      './sprite.svg': './sprite.svg',
      './icons/*': './icons/*',
      './yk21w.js': './yk21w.js',
      './angular': {
        types: './angular/' + angular.exports['.'].types.replace('./', ''),
        default: './angular/' + angular.exports['.'].default.replace('./', ''),
      },
      './vue': { types: './vue/types/index.d.ts', import: './vue/index.js' },
      './agent-instructions/*': './agent-instructions/*',
    },
    peerDependencies: peers,
    peerDependenciesMeta: Object.fromEntries(Object.keys(peers).map((name) => [name, { optional: true }])),
  };
  writeFileSync(join(out, 'package.json'), JSON.stringify(manifest, null, 2) + '\n');
}

buildAll();
copyFiles();
writeManifest();
if (process.argv.includes('--pack')) run('npm pack --pack-destination ..', out);
console.log(`yk21.web ready in ${out}`);
