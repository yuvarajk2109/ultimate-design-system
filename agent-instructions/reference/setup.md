# Setup

Install the package once:

```
npm install yk21.web
```

Every project loads three things: the stylesheet (with its `fonts` folder, which sits beside it in the package), the icon sprite, and either the framework components or the plain behaviours. Nothing loads from the network.

## Angular

Add the stylesheet and icons to the build options in `angular.json`:

```json
"styles": ["node_modules/yk21.web/styles.css"],
"scripts": ["node_modules/yk21.web/icons.js"]
```

Import components into each standalone component that uses them:

```ts
import { Component, signal } from '@angular/core';
import { Yk21wIconButton, Yk21wPagination } from 'yk21.web/angular';

@Component({
  selector: 'app-results',
  imports: [Yk21wPagination, Yk21wIconButton],
  template: `<nav yk21wPagination [total]="248" [(page)]="page"></nav>`,
})
export class Results {
  page = signal(1);
}
```

Toasts: call `inject(Yk21wToastService).show({...})` anywhere; the service adds its own toaster to the page.

## Vue

Import the stylesheet and icons once in `main.ts`:

```ts
import 'yk21.web/styles.css';
import 'yk21.web/icons.js';
```

Import components where they are used:

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Yk21wPagination } from 'yk21.web/vue';
const page = ref(1);
</script>

<template>
  <Yk21wPagination :total="248" v-model:page="page" />
</template>
```

Toasts: `import { toast } from 'yk21.web/vue'`, then `toast({...})`.

## Plain HTML

```html
<link rel="stylesheet" href="node_modules/yk21.web/styles.css">
<script src="node_modules/yk21.web/icons.js" defer></script>
<script src="node_modules/yk21.web/yk21w.js" defer></script>
```

`yk21w.js` starts every behaviour found through `data-yk21w-*` attributes on load. For content added later, call `window.yk21w.init(element)`. Behaviours report through bubbling `yk21w-*` events, such as `yk21w-page` or `yk21w-change`.

## Page Frame

The base styles already set the page background, body font and heading styles, so plain `<h1>` to `<h6>`, `<p>` and `<a>` look right with no classes. A typical application frame:

```html
<div class="yk21w-app">
  <header class="yk21w-header">...</header>
  <aside class="yk21w-sidebar" id="app-nav" aria-label="Main navigation">...</aside>
  <div class="yk21w-app-backdrop"></div>
  <main class="yk21w-app-main">
    <div class="yk21w-page">
      <h1>Projects</h1>
      ...
    </div>
  </main>
</div>
```

See `layouts/app-shell.md`, `layouts/header.md`, `layouts/sidebar.md` and `layouts/page.md` for the full markup.

## Theme

- Light and dark follow the user's system setting. `data-theme="light"` or `data-theme="dark"` on `<html>` (or any element) fixes the mode inside it.
- To change the primary colour, set one token in the project's global styles. Every primary shade, hover state and dark-mode fill derives from it:

  ```css
  :root { --yk21w-primary-seed: oklch(45% 0.12 150); }
  ```

- All system styles sit in the cascade layers `yk21w.tokens`, `yk21w.base`, `yk21w.components` and `yk21w.layouts`, so the project's own unlayered styles win without specificity fights, whatever order the stylesheets load in. That is also why custom styles must never target `yk21w-` classes.
