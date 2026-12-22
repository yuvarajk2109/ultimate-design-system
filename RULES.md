# Rules

Every change to this repository follows these rules, whoever makes it. A change that breaks one is wrong, even if asked for in passing. Changing a rule means editing this file first, on the owner's explicit instruction.

## Documentation

1. Docs describe the current state only. No history, changelogs, "previously", "now" or "new" wording.
2. A change to design, tokens or components updates the matching doc in the same change: [COLOURS.md](docs/COLOURS.md), [COMPONENTS.md](docs/COMPONENTS.md), [DESIGN.md](docs/DESIGN.md).
3. The README stays brief and links to the docs for detail.

## Text

1. No uppercase styling. No `text-transform: uppercase`, no all-caps labels. Acronyms such as OTP keep their normal spelling.
2. Headings use title case: every word capitalised except short joining words (a, an, and, as, at, but, by, for, in, of, on, or, the, to). The first word is always capitalised.
3. Buttons, labels, body text and help text use sentence case.
4. No separator characters between pieces of text: no `·`, `•`, `|` or `.` used as dividers. Separate with spacing or layout.
5. One heading per block. No subheading or tagline under a heading. A block's own message, such as an empty state's or an alert's, is content, not a description.
6. A heading never wraps to a second line. Shorten it, or let it truncate with an ellipsis where the space is fixed.

## Shape

1. Buttons have fully rounded ends. No other text sits in a fully rounded capsule: no pills, tags or labels shaped that way.
2. Every icon that sits in a shape sits in a circle, never a rounded square: icon-only buttons, icon-only inputs, icon tiles and avatars. The only other circles are controls and small solid markers: radios, switch thumbs, carousel dots, stepper markers and timeline points.
3. No badges.

## Buttons

1. A button has exactly one style: primary, secondary, tertiary, info, success, warning or error. Styles never combine, so there is no secondary error or tertiary info.
2. Every style also comes as an icon-only button.

## Colour

1. Colours come only from tokens. No hex, rgb, hsl, oklch or named colours outside the token files.
2. No gradients of any kind.
3. No box shadows, text shadows or drop shadows. Raised surfaces use surface tone and borders.
4. Every token has a light and a dark value.
5. The primary colour comes from a single seed token. Nothing hard-codes a primary shade.
6. Status colours (info, success, warning, error) stay distinct from primary.
7. Page backgrounds, surfaces, header and footer are never tinted. Light mode is a white page with white surfaces, told apart by solid grey borders; dark mode is a dark grey page with lighter grey surfaces. Greys carry no hue, and neutral tokens never derive from the primary seed.
8. Header and footer are black and white and share the card background (`surface`): white with dark text in light mode, dark grey with light text in dark mode, separated from the page by a border. The one exception is the current header link, which is solid primary like every other current item.
9. No tints. A background is white, a pure grey or a solid colour: never a pale wash of a colour, never a grey with a hue, never see-through.
10. Each colour has one job, in every component:
    - Primary, solid: chosen, current, or the main action.
    - Light grey (`surface-hover`, `surface-disabled`): pointed at, or disabled.
    - Mid grey (`surface-active`): pressed.
    - Status colours: only that status, as an icon, border, text, button or progress fill.
    - White (`surface`): everything else.
11. Transparency is allowed only in the dialog and drawer cover, the full-page spinner cover, the skeleton's pulse, and motion that shows or hides something.
12. `npm run build` runs the tint check, which stops the build on a colour that breaks these rules.

## Sizing

1. Spacing, padding, margins, gaps, font sizes, line heights, radii and component sizes are multiples of 4px.
2. Borders and outlines are 1px or 2px. From 4px upwards they are multiples of 4.

## Icons

1. Icons are our own SVGs. No icon libraries, icon fonts or emojis.
2. Icons never appear in headings.
3. Every icon-only button or icon-only indicator has a tooltip and an accessible label.

## Responsiveness

1. Every component and layout works from 320px wide upwards using only its own classes. No page-level overrides should be needed.
2. Nothing scrolls horizontally except content meant to, such as tables, code and carousels.

## Code

1. Every class starts with `yk21w-` and every custom property with `--yk21w-`, so the system never collides with a host project's styles.
2. All styling lives in `packages/css`. Angular and Vue components carry no styles of their own; they apply the shared classes.
3. No runtime dependencies in the CSS, icons or plain JavaScript. Chart rendering is left to the consumer's chart library.
4. Angular and Vue code is TypeScript.
5. A component works when copied into another project with only `styles.css`, the fonts and the icons alongside it.
