# Building UI With yk21-web

This project's UI is built with the yk21-web design system (npm package `yk21.web`). Follow these instructions for every screen, component and style change.

The reference lives in the installed package at `node_modules/yk21.web/agent-instructions/`. Every path below is relative to that folder. Open only the files the task needs.

## How to Work

1. Read `reference/setup.md` once, so the styles, fonts, icons and framework package are loaded the right way.
2. For each piece of the screen, find the matching item in `reference/index.md` and open its file under `reference/components/` or `reference/layouts/`.
3. Copy the example that fits the project: the Angular snippet, the Vue snippet, or the HTML for plain pages. Keep the markup, classes, roles and ARIA attributes as they are, and change only the content, data and bindings.
4. Build the page frame from the layouts: App Shell, Header, Sidebar, Footer, Page, Stack and Grid.
5. Add custom styles only for placement and alignment, within the rules below.
6. If the screen needs something the system doesn't have, ask before building that part (see Missing Designs).
7. Before finishing, run the checker and fix everything it reports:

   ```
   node node_modules/yk21.web/agent-instructions/check.mjs src
   ```

## Custom Styles

The design system decides how things look. Custom styles only place things.

- Allowed: layout and alignment, such as `display`, `flex` and `grid` properties, `gap`, `margin`, `padding`, `width`, `max-width`, `height`, `min-height`, `block-size`, `align-*`, `justify-*`, `text-align`, `overflow` and `order`. Heights that follow the viewport or the parent, such as `70dvh` or `100%`, are fine; a scrolling area such as Message Scroller needs one. Use them in the project's own classes or style blocks, named in the project's own way, never with the `yk21w-` prefix.
- Spacing and sizes use the scale tokens (`var(--yk21w-space-4)` and the rest in `reference/tokens.md`), which are multiples of 4px.
- Colours come only from the semantic tokens in `reference/tokens.md`, such as `var(--yk21w-fg-muted)`, `var(--yk21w-surface)` or `var(--yk21w-border)`. Never hex, rgb, hsl, oklch or named colours, and never palette tokens such as `--yk21w-neutral-200`.
- Never restyle a system class: no selectors that target `yk21w-` classes, and no overriding of `--yk21w-` tokens except `--yk21w-primary-seed`, which re-themes the primary colour.
- Never add what the system rules out, even in custom styles: shadows of any kind, gradients, tints (a pale wash of a colour, a warm or cool grey, a see-through colour, partial opacity), uppercase text, or font sizes and radii off the 4px scale.
- Use the system's own helper classes before writing styles:
  - Layout: `yk21w-stack` (16px gap), `yk21w-stack-row`, `yk21w-stack-gap-1`, `-2`, `-3`, `-6`, `-8` and `-12` (4px steps), `yk21w-stack-start`, `-center`, `-end`, `-between`, `yk21w-grid` (with `yk21w-grid-sm` or `yk21w-grid-lg`), `yk21w-page` (with `yk21w-page-narrow` or `yk21w-page-wide`). See `reference/layouts/`.
  - Text: `yk21w-text-xs`, `yk21w-text-md`, `yk21w-text-lg`, `yk21w-hero`, `yk21w-display`, `yk21w-strong`, `yk21w-muted`, `yk21w-subtle`, `yk21w-visually-hidden`.
  - Tables: `yk21w-num` for figures, `yk21w-wrap` for long text.
- Every other class in `reference/classes.txt` belongs to a component: use it only the way that component's reference file does. Never invent a `yk21w-` class.

## Missing Designs

Composing existing parts is not a missing design: a dashboard from Stat Tiles and a Data Table, or a settings page from Cards, Fields and Switches, need no question. A missing design is a new visual element or variant, such as a badge, a star rating or a coloured panel.

When a request needs one, don't build a look-alike. Tell the user, in this form:

> The design system has no **[thing]**. Options:
> 1. [The closest existing component or pattern, and how it would work.]
> 2. [Another existing alternative, if there is one.]
> 3. Build a custom **[thing]** with project styles, following the design rules.
>
> Which do you want?

Wait for the answer before writing that part. Build everything else on the screen meanwhile if it doesn't depend on it.

The same applies when a request conflicts with a design rule below, such as a badge, a gradient or an uppercase label: say which rule it breaks and offer an alternative that fits.

## Design Rules

These hold for every screen, including custom parts.

Text
- Headings use title case: every word capitalised except short joining words (a, an, and, as, at, but, by, for, in, of, on, or, the, to); the first word always capitalised.
- Buttons, labels, body text and help text use sentence case. Nothing is uppercase except acronyms.
- One heading per block, with no subheading or tagline under it. A block's own message, such as an empty state's or an alert's, is content and follows the heading as usual. Headings never wrap; shorten them.
- No separator characters between pieces of text (`·`, `•`, `|`). Separate with spacing or layout.

Shape and buttons
- Buttons have fully rounded ends. Nothing else is a fully rounded capsule: no pills, tags or chips, and no badges.
- A button has exactly one style: primary, secondary, tertiary, info, success, warning or error. One primary button per area.
- An icon that sits in a shape sits in a circle: icon buttons, icon tiles and avatars.

Colour
- Each colour has one job. Solid primary: chosen, current or the main action. Light grey (`surface-hover`, `surface-disabled`): pointed at or disabled. Mid grey (`surface-active`): pressed. White (`surface`): everything else.
- Page and surfaces stay neutral. Never colour a page, card, header or footer with primary or a status colour.
- Status (info, success, warning, error) shows through icons, text and borders, never a pale background.

Icons
- Only the system's icons (`reference/icons.md`). No icon libraries, icon fonts or emoji. If none fits, ask.
- No icons in headings.
- Every icon-only button has an `aria-label` and a tooltip with the same text. The Icon Button component does both.

Accessibility
- Every input has a visible label through Field, or an `aria-label` where a label would repeat nearby text.
- Keep the roles and ARIA attributes the examples use. Never remove focus outlines.
- Errors use `role="alert"`; other live messages use `role="status"`.

Responsiveness
- Everything works from 320px wide. The system's components and layouts already adapt, so add no width media queries. Use wrapping flex, auto-fitting grids and `min()` for custom placement.
- Nothing scrolls sideways except tables, code and carousels.

## Framework Notes

- Angular: import components from `yk21.web/angular` into the standalone component's `imports`. Selectors are attributes on the real element, so write `<nav yk21wPagination>`, not a custom tag. `reference/exports.md` lists every export and selector.
- Vue: import components from `yk21.web/vue` and use them as `<Yk21wPagination>`. Use `v-model` for two-way values.
- Items marked CSS in `reference/index.md` have no framework component: write the HTML from their file in any framework.
- Plain HTML: load `yk21w.js` for the behaviours; Component items work through their `data-yk21w-*` attributes and `window.yk21w`.

## Before Finishing

- Every part of the screen comes from the reference, or the user approved a custom part.
- Custom styles only place and align, and use tokens for every colour and size.
- Headings use title case, everything else sentence case, nothing uppercase.
- Icon-only buttons have labels and tooltips; inputs have labels.
- The checker reports no errors. It reads classes written in templates; check classes set from script against `reference/classes.txt` yourself.
