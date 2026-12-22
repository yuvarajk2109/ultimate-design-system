# Design

The decisions every style and component is built on. Colour has its own rule book in [COLOURS.md](COLOURS.md); the hard rules are in [RULES.md](../RULES.md).

## Contents

- [Principles](#principles)
- [Responsiveness](#responsiveness)
- [Spacing and Sizing](#spacing-and-sizing)
- [Borders and Radius](#borders-and-radius)
- [Typography](#typography)
- [Icons](#icons)
- [Focus and States](#focus-and-states)
- [Motion](#motion)
- [Layers](#layers)
- [Browser Support](#browser-support)
- [Showcase](#showcase)

## Principles

- Flat surfaces. Depth comes from surface tone and borders, never shadows.
- No tints. A background is white, a pure grey or a solid colour, and each colour has one job; see [COLOURS.md](COLOURS.md#what-each-colour-means).
- Native HTML first. A component exists only where native elements cannot provide the behaviour.
- A class is enough. Adding a component's classes gives a finished, responsive result with no extra CSS.
- Calm text. No uppercase styling, no separator characters, one heading per block, headings on one line.
- Easy to override. All styles sit in the cascade layers `yk21w.tokens`, `yk21w.base`, `yk21w.components` and `yk21w.layouts`, so any unlayered project CSS wins without specificity fights.

## Responsiveness

Layout adapts to the space it has, not to named screen sizes. In order of preference:

1. Intrinsic layout: `flex-wrap`, grid `repeat(auto-fit, minmax(min(100%, <size>), 1fr))`, `min()`, `max()` and `clamp()` for widths and gaps. Most components need nothing more.
2. Container queries, when a component must change its structure, such as a footer collapsing its columns. Each component queries its own container, so it adapts wherever it is placed.
3. Media queries only for user and device preferences: colour scheme, reduced motion, pointer type and hover support. Never for widths.

- Font sizes stay fixed on the 4px scale; they do not scale with the viewport.
- Everything works from 320px wide.
- Content-sized components keep their size inside a stretching column: buttons, icon buttons and their tooltip wrappers, toggles, Toggle Group, contained tab lists, checkboxes, radios and switches, links, Kbd, Avatar Group, popover anchors, Number Stepper, Calendar, Input OTP and Bubble use `width: fit-content` with `max-width: 100%`. Fields, alerts, cards, tables and groups fill their container.
- Touch targets are at least 40px in each direction on touch devices.

## Spacing and Sizing

All spacing is a multiple of 4px. Tokens are named by their multiple of 4, so `space-4` is 16px.

| Token | Value |
|---|---|
| `space-1` | 4px |
| `space-2` | 8px |
| `space-3` | 12px |
| `space-4` | 16px |
| `space-5` | 20px |
| `space-6` | 24px |
| `space-8` | 32px |
| `space-10` | 40px |
| `space-12` | 48px |
| `space-16` | 64px |
| `space-20` | 80px |
| `space-24` | 96px |

Controls share three heights:

| Size | Height |
|---|---|
| Small | 32px |
| Default | 40px |
| Large | 48px |

## Borders and Radius

- Borders and outlines are 1px or 2px. Any thickness of 4px or more is a multiple of 4.
- Default borders are 1px. Selected and focused states use 2px.

| Token | Value | Used for |
|---|---|---|
| `radius-sm` | 4px | Checkboxes, small controls, kbd |
| `radius-md` | 8px | Inputs, cards, menus, popovers |
| `radius-lg` | 12px | Dialogs, sheets, large containers |
| `radius-full` | 9999px | Buttons, icon-only buttons, icon-only inputs, icon tiles and avatars |

`button-radius` sets the corners of every button. It is `radius-full`, giving buttons fully rounded ends, and it is the one place to change button shape.

Apart from buttons, text never sits in a fully rounded capsule. Every icon that sits in a shape sits in a circle, never a rounded square: icon-only buttons and toggles, the File Upload, attachment and empty-state icon tiles, and avatars.

## Typography

| Role | Font | Fallback |
|---|---|---|
| Headings | Crete Round, 400 | Georgia, serif |
| Body and interface | Onest, variable 400 to 700 | system-ui, sans-serif |
| Code | The platform monospace stack | ui-monospace, monospace |

Both fonts ship as woff2 files in the `fonts` folder beside `styles.css`. Nothing loads from the network.

| Token | Size | Line height | Typical use |
|---|---|---|---|
| `text-xs` | 12px | 16px | Captions, help text, table meta |
| `text-md` | 16px | 24px | Body text and controls |
| `text-lg` | 20px | 28px | Lead text, small headings |
| `text-xl` | 24px | 32px | Section headings |
| `text-2xl` | 32px | 40px | Page headings |
| `text-3xl` | 40px | 48px | Hero headings |
| `text-4xl` | 48px | 56px | Display |

- Body text is 16px with a 24px line height.
- Headings use title case. Buttons, labels and body text use sentence case.
- Headings that may not fit their space truncate with an ellipsis instead of wrapping.
- Body weights: 400 for text, 500 for labels and buttons, 600 for emphasis.

## Icons

- Hand-drawn SVG on a 24px grid with a 1.75px stroke, rounded caps and joins, no fills except small dots.
- Shapes sit inside the 3 to 21 live area; circles use a 9px radius, boxes a 2.5px corner radius.
- Shown at 16px, 20px or 24px and coloured by `currentColor`, so they follow the text colour token.
- Delivered as one SVG sprite that `icons.js` places in the page, used as `<svg class="yk21w-icon"><use href="#yk21w-icon-name"></use></svg>`. Angular and Vue use it through a small icon component.
- Icons that CSS draws itself, such as the checkbox tick and the select chevron, come from `--yk21w-mask-*` tokens and take their colour from `background-color`.
- Icons never appear in headings. Icon-only buttons and indicators always carry a tooltip and an accessible label.

## Focus and States

- Keyboard focus shows a 2px `focus-ring` outline, drawn with `outline`, never a shadow. A visible focus indicator is an accessibility requirement and is never removed.
- Filled controls, such as primary buttons, keep the ring 2px apart from the fill so it stays visible against it.
- Outlined and plain controls, such as secondary and tertiary buttons, toggles and inputs, draw the ring over their own border, so focus replaces the border instead of adding a second one.
- Hover, active, selected and disabled states change surface or border tokens only.
- Disabled controls use `surface-disabled` with `fg-subtle` text and keep their height. Buttons and inputs add a lock, so the state never relies on colour. Text-only disabled items use `fg-disabled`.
- Read-only inputs stay white with a dashed border.

## Motion

| Token | Value | Used for |
|---|---|---|
| `duration-fast` | 120ms | Hover and press feedback |
| `duration-base` | 200ms | Opening menus, popovers, accordions |
| `duration-slow` | 320ms | Dialogs, sheets, carousels |

With `prefers-reduced-motion: reduce`, movement is removed and only opacity changes remain.

## Layers

| Token | Used for |
|---|---|
| `layer-sticky` | Sticky headers and table headers |
| `layer-sidebar` | Off-canvas sidebar |
| `layer-popover` | Popovers, menus, tooltips not in the top layer |
| `layer-toast` | Toast stack |

Dialogs, popovers and menus use the browser top layer where available, so they stack without z-index.

## Browser Support

Latest versions of Chrome, Edge, Safari and Firefox. Newer features improve the result where supported and fall back to a working, styled version elsewhere:

| Feature | Fallback |
|---|---|
| CSS anchor positioning with `anchor-scope` | Tooltips sit above their trigger without flipping; popovers, menus, the combobox list and navigation panels open just below their trigger, start-aligned, without flipping |
| `position-try-fallbacks` | Tooltips inside dialogs and popovers never flip, in every browser, because WebKit freezes when a top-layer element holding a flipping tooltip closes |
| `::details-content` and `interpolate-size` | Accordions and collapsibles open without animation |
| `field-sizing: content` | Textareas keep their minimum height and scroll, resizable by hand |
| `appearance: base-select` | Styled closed select with the platform options list |

## Showcase

The showcase is plain HTML, CSS and JavaScript that opens by double-click after `npm run build` has copied the built files into `showcase/lib`. The top of the sidebar switches between three modes:

| Mode | Folder | Adds |
|---|---|---|
| Design | `showcase/design` | Design and token notes |
| Angular | `showcase/angular` | Angular usage snippets for every Component example |
| Vue | `showcase/vue` | Vue usage snippets for every Component example |

In Angular and Vue modes, examples on CSS pages show their HTML instead: the demo markup with showcase-only wrappers, `sc-*` classes, `sc-hint` explanations, inline handlers and layout-only inline styles removed. Paragraphs that only explain a demo take the `sc-hint` class.

`showcase/core` holds the shell, sidebar, search, mode switch and live demos shared by all three.

Links inside demos use `href="#"`. Clicking one stays on the page and shows a toast naming the link, in the showcase and both demo apps.

`npm run agent-docs` turns the same pages, snippets and notes into `agent-instructions/reference`: one Markdown file per component and layout with its HTML, Angular and Vue examples, cleaned the same way as the HTML panels. A demo driven by a `mount` function also gets that function's source as its plain JavaScript usage.

The demo apps in `apps/angular` and `apps/vue` load the same page definitions from `showcase/core/pages`. Component pages are rebuilt with the framework components; every other page renders the shared demo markup unchanged, with the same HTML panel under each CSS example. Component demos sit in a `DemoBlock` wrapper that adds the matching Angular or Vue snippet from the showcase snippet files, so each app shows its own framework's code. The apps never load `yk21w.js`, whose document-wide listeners would act on the framework components, so demos on CSS pages that rely on it, such as the navigation menu's side sheet, stay still there. The sidebar has three sections in this order: Design Tokens, Components, Layouts, each sorted alphabetically.
