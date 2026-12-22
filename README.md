# yk21-web Design System

One design system for your Angular and Vue 3 applications. Contains a comprehensive package of useful components and styles.

## Contents

- [Overview](#overview)
- [Repository Layout](#repository-layout)
- [Using the Styles](#using-the-styles)
- [Using the Components](#using-the-components)
- [Agent Instructions](#agent-instructions)
- [Publishing](#publishing)
- [Showcase](#showcase)
- [Documentation](#documentation)
- [Rules](#rules)

## Overview

All visual styling lives in a single `styles.css`, driven by colour tokens with light and dark modes. Components that need behaviour exist in Angular and Vue versions that apply the same classes. Everything else is plain CSS on native HTML. See [docs/DESIGN.md](docs/DESIGN.md).

The npm package is `yk21.web`: one install holds the styles, icons and plain JavaScript, with the components at `yk21.web/angular` and `yk21.web/vue`. Classes, custom properties, data attributes, events and icon ids start with `yk21w-`, and the plain JavaScript API lives on `window.yk21w`.

## Repository Layout

| Path | Holds |
|---|---|
| `packages/css` | Tokens, base styles, fonts and component styles grouped by family, bundled into `dist/styles.css` |
| `packages/icons` | Hand-drawn SVG icons, built into a sprite and `icons.js` |
| `packages/js` | Plain JavaScript behaviours for use without a framework, built into `yk21w.js` |
| `scripts` | The dependency-free build, `package.mjs`, which assembles the npm package, `check-tints.mjs`, which stops the build on a tint, and `agent-docs.mjs`, which generates the agent reference |
| `packages/angular` | Angular standalone components, one folder each |
| `packages/vue` | Vue 3 single-file components, one folder each |
| `apps/angular`, `apps/vue` | Live demo apps built from those components |
| `showcase` | Plain HTML site with Design, Angular and Vue modes |
| `docs` | Rule books for colour, components and design |
| `agent-instructions` | Instructions, reference and checker for coding agents, shipped in the npm package |

## Using the Styles

Run `npm run build` (Node 24, no dependencies to install). Then copy `packages/css/dist/styles.css` and its `fonts` folder into a project and load the stylesheet once. `npm run dev` rebuilds on every change. The build refuses to overwrite a file in `dist` or `showcase/lib` that was edited by hand; move the change into the source, then run `npm run build -- --force`.

## Using the Components

Each component is a self-contained folder that depends only on `styles.css` and the icons. Copy the folder into a project, or run `npm install yk21.web` and import from `yk21.web/angular` or `yk21.web/vue`. Details are in [docs/COMPONENTS.md](docs/COMPONENTS.md).

## Agent Instructions

`agent-instructions` lets any coding agent build UI with the system's components and tokens, with custom styles only for placement. It ships in the npm package; [agent-instructions/README.md](agent-instructions/README.md) shows how to connect each agent. After changing the showcase, docs or styles, run `npm run agent-docs` (after `npm run build`) to regenerate its reference.

## Publishing

The package is published to npmjs.com from your machine. Set the version in the root `package.json`, run `npm run package` to build `dist/yk21.web`, check it with `npm pack --dry-run ./dist/yk21.web`, then run `npm publish ./dist/yk21.web`. Setup, verification, future releases and warnings are in [docs/PUBLISHING.md](docs/PUBLISHING.md).

## Showcase

Run `npm run build` once, then open `showcase/index.html` in a browser, or run `npm run serve` and open http://localhost:5181. The sidebar switches between Design, Angular and Vue modes. Every colour of both themes is shown whichever theme the page uses.

The demo apps show the same pages with the real framework components. Run `npm install` once, then `npm run dev:angular` (http://localhost:5182) or `npm run dev:vue` (http://localhost:5183). `npm run build:apps` builds both.

## Documentation

| File | Covers |
|---|---|
| [docs/COLOURS.md](docs/COLOURS.md) | Colour tokens, light and dark modes, status and data colours |
| [docs/COMPONENTS.md](docs/COMPONENTS.md) | Every component, its variants and whether it is CSS or a framework component |
| [docs/DESIGN.md](docs/DESIGN.md) | Layout, spacing, typography, icons and responsiveness |
| [docs/PUBLISHING.md](docs/PUBLISHING.md) | Building, publishing, verifying and releasing the npm package |

## Rules

[RULES.md](RULES.md) holds the rules every change must follow, for people and agents alike.
