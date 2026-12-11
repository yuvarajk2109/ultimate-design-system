# yk21.web

One design system for your Angular and Vue 3 applications. Contains a comprehensive package of useful components and styles.

```
npm install yk21.web
```

## Contents

| Import | Holds |
|---|---|
| `yk21.web/styles.css` | Every style, tokens and light and dark modes, with its `fonts` folder beside it |
| `yk21.web/icons.js` | Injects the icon sprite so `<use href="#yk21w-icon-name">` works |
| `yk21.web/yk21w.js` | Plain JavaScript behaviours on `window.yk21w`, for pages without a framework |
| `yk21.web/angular` | Angular 22 standalone components and directives |
| `yk21.web/vue` | Vue 3.5 single-file components |
| `yk21.web/icons/*.svg` | Each icon as its own SVG file |
| `agent-instructions/` | Instructions and reference for coding agents |

Angular and Vue are optional peer dependencies: a project only needs the framework it uses.

## Angular

Add the stylesheet and icons to `angular.json`, then import components from `yk21.web/angular`.

```json
"styles": ["node_modules/yk21.web/styles.css"],
"scripts": ["node_modules/yk21.web/icons.js"]
```

```ts
import { Yk21wPagination } from 'yk21.web/angular';
```

```html
<nav yk21wPagination [total]="248" [(page)]="page"></nav>
```

## Vue

Import the stylesheet and icons once, then import components from `yk21.web/vue`.

```ts
import 'yk21.web/styles.css';
import 'yk21.web/icons.js';
import { Yk21wPagination } from 'yk21.web/vue';
```

```html
<Yk21wPagination :total="248" v-model:page="page" />
```

## Plain HTML

Load the stylesheet, the icons and the behaviours, from `node_modules` or a CDN that serves npm packages.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/yk21.web/styles.css">
<script src="https://cdn.jsdelivr.net/npm/yk21.web/icons.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/yk21.web/yk21w.js" defer></script>
```

## Coding Agents

`node_modules/yk21.web/agent-instructions` lets Claude Code, Copilot, Cursor and other agents build UI with the system's components and tokens instead of custom CSS. Point the agent at `INSTRUCTIONS.md`; the folder's `README.md` shows how for each agent.

## Naming

Classes, custom properties, data attributes, events and icon ids start with `yk21w-`, so the system never collides with a host project's styles.

## Licence

MIT
