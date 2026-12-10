# Colours

Every colour in the system is a token. Components, layouts and the showcase use semantic tokens only; palette tokens exist to feed them.

Every token name starts with `--yk21w-`. The tables below show the part after the prefix, so `bg` means `--yk21w-bg`.

## Contents

- [Principles](#principles)
- [Token Layers](#token-layers)
- [Primary Colour](#primary-colour)
- [Semantic Tokens](#semantic-tokens)
- [Status Colours](#status-colours)
- [Data Colours](#data-colours)
- [Header and Footer](#header-and-footer)
- [Light and Dark Modes](#light-and-dark-modes)

## Principles

- Navy leads. Primary is a deep navy blue, #2C4F89, that holds contrast in both modes.
- Flat colour only. No gradients, no shadows.
- Every semantic token has a light and a dark value.
- Primary is for accents only. Page backgrounds, surfaces, header and footer stay neutral: a warm off-white page with white cards and light grey borders in light mode, a dark grey page (#151515) with grey cards (#1F1F1F) in dark mode.
- Text meets WCAG AA on the surfaces it is meant for: 4.5:1 for body text, 3:1 for large text, icons and borders that carry meaning.

## Token Layers

| Layer | Example | Used by |
|---|---|---|
| Palette | `primary-500`, `green-600` | Semantic tokens only |
| Semantic | `surface`, `fg-muted`, `primary` | Components, layouts and showcase |

| Scale | Steps |
|---|---|
| `primary` | 50, 100 to 900 in steps of 100, 950. Derived from the seed |
| `primary-dark` | 600, 700, 800. Dark-mode fills derived from the seed, lifted to at least 55% lightness |
| `neutral` | 0, 50, 100, 150, 200, 300 to 700, 750, 800, 850, 900, 950, 1000. Independent of the seed: 0 is white, 50 and 100 are a warm off-white (hue `neutral-hue`, 91; #F8F7F4 and #F2F0ED), 150 and darker are plain grey |
| `cyan`, `green`, `amber`, `red` | 50, 100 to 900 in steps of 100, 950 |
| `data-light-1` to `data-light-8`, `data-dark-1` to `data-dark-8` | Categorical data colours for each mode |

Palette tokens are identical in both modes; semantic tokens pick different palette steps per mode.

## Primary Colour

The whole primary scale is derived from one token, `primary-seed`, using relative OKLCH colour. Changing the seed re-themes every accent; backgrounds, surfaces, header and footer stay neutral. Nothing references a primary shade by value. Steps 50 to 500, 900 and 950 have a fixed lightness; 700 and 800 sit evenly between the seed and 900, so hover and pressed fills are always darker than `primary`. Keep the seed lightness between 42% and 56%, and check that white text on `primary` reaches 4.5:1; greens and teals need the lower half of that range. The default seed is `oklch(43.2% 0.105 260)`, which is #2C4F89, with white text at 8.1:1. In dark mode the fills use `primary-dark-600` to `800`: the same hue and chroma lifted to at least 55% lightness, #4C71AF for the default seed, so they hold 3:1 against dark surfaces. White text on the default reaches 4.9:1; check 4.5:1 for any other seed too.

| Token | Role |
|---|---|
| `primary-seed` | The one value to change |
| `primary-50` to `primary-950` | Derived scale |
| `primary-dark-600` to `primary-dark-800` | Derived dark-mode fills |
| `primary` | Fills: primary buttons, selected states, active indicators. `primary-600` in light mode, `primary-dark-600` in dark mode |
| `primary-hover`, `primary-active` | Pointer states of primary fills |
| `primary-border` | Light primary borders and link underlines |
| `primary-fg` | Primary-coloured text and links on surfaces |
| `on-primary` | Text and icons placed on `primary` |

## Semantic Tokens

| Group | Tokens |
|---|---|
| Backgrounds | `bg`, `surface`, `surface-raised`, `surface-sunken`, `surface-hover`, `surface-active` |
| Text | `fg`, `fg-muted`, `fg-subtle`, `fg-disabled`, `fg-inverse` |
| Borders | `border`, `border-strong`, `border-subtle`, `border-hover` |
| Focus | `focus-ring` |
| Overlay | `backdrop`, the dimmed layer behind dialogs and sheets; `scrim`, the nearly opaque page cover behind the full-page spinner |
| Tooltip | `tooltip-bg`, `tooltip-fg` |
| Code | `code-bg`, `code-fg`, `code-keyword`, `code-string`, `code-number`, `code-comment`, `code-function`, `code-tag`, `code-attr` |

`surface-raised` is for popovers, menus and dialogs. It always carries a `border`, and in dark mode it is also lighter than `surface`. Together they replace elevation shadows.

No background is ever a pale tint of a colour. A background is a neutral surface or a solid fill:

- Hover uses `surface-hover`, including tertiary buttons and the error menu item. Selected rows, tree items, date ranges and chosen options use `surface-active`.
- Small selected controls, such as the current page, checked toggles, pressed date presets and pressed reactions, fill with `primary` and `on-primary` text, like the current sidebar item.
- Alerts and status rows sit on `surface` with the neutral `border`; the icon and text carry the status colour. Status bubbles sit on `surface` with a solid status border.
- Diff lines keep the normal code background; only the + and − marker is coloured, `success-fg` and `error-fg`.
- Selected text uses `primary` with `on-primary`.

## Status Colours

Info, success, warning and error share one set of tokens each. Info is a cyan-leaning blue kept about 40 degrees of hue from primary, so it does not read as the primary colour. Success is a leaf green.

| Token | Role |
|---|---|
| `info`, `success`, `warning`, `error` | Solid fills and icons. Info, success and error use the 600 step with white text in both modes; warning uses amber with dark text |
| `on-info`, `on-success`, `on-warning`, `on-error` | Text on the solid fill |
| `info-fg` and the matching three | Status-coloured text and icons on surfaces |
| `info-border` and the matching three | Light status borders, such as a failed attachment |

## Data Colours

`data-1` to `data-8` are categorical colours for charts and legends. They are ordered so that neighbouring series stay distinguishable, including for common colour-vision deficiencies, and each has a light and a dark value. Charts with more than eight series group the rest into one series. Chart libraries read these tokens; the system draws no charts itself.

## Header and Footer

`header-bg`, `header-fg`, `header-fg-muted`, `header-hover`, `header-border` and the matching `footer-` tokens keep the header and footer black and white. Their background is `surface`, the same as cards: white in light mode, dark grey in dark mode, with `fg` text and a `border` line against the page. They never use primary.

## Light and Dark Modes

- Every semantic token is written as `light-dark(light value, dark value)` and resolves from the element's `color-scheme`.
- Light is the default.
- The operating system's preference is followed through `color-scheme: light dark` on the root.
- `data-theme="light"` or `data-theme="dark"` on any element sets its `color-scheme`, forcing that mode for the element and everything inside it.
- The showcase shows every token in both modes side by side, whichever mode the page itself uses.
