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

- Teal leads. Primary is a deep teal that holds contrast in both modes.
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
| `neutral` | 0, 50, 100, 150, 200, 300 to 700, 750, 800, 850, 900, 950, 1000. Independent of the seed: 0 is white, 50 and 100 are a warm off-white (hue `neutral-hue`, 91; #F8F7F4 and #F2F0ED), 150 and darker are plain grey |
| `cyan`, `green`, `amber`, `red` | 50, 100 to 900 in steps of 100, 950 |
| `data-light-1` to `data-light-8`, `data-dark-1` to `data-dark-8` | Categorical data colours for each mode |

Palette tokens are identical in both modes; semantic tokens pick different palette steps per mode.

## Primary Colour

The whole primary scale is derived from one token, `primary-seed`, using relative OKLCH colour. Changing the seed re-themes every accent; backgrounds, surfaces, header and footer stay neutral. Nothing references a primary shade by value. Keep the seed lightness between 48% and 56%, and check that white text on `primary` reaches 4.5:1; greens and teals need the low end of that range. The default seed is `oklch(48% 0.12 180)`.

| Token | Role |
|---|---|
| `primary-seed` | The one value to change |
| `primary-50` to `primary-950` | Derived scale |
| `primary` | Fills: primary buttons, selected states, active indicators |
| `primary-hover`, `primary-active` | Pointer states of primary fills |
| `primary-subtle`, `primary-subtle-hover` | Tinted backgrounds: selected rows, active toggles, tertiary button hover |
| `primary-border` | Borders of primary-tinted surfaces and link underlines |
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
| Selection | `selection-bg`, `selection-fg` |
| Tooltip | `tooltip-bg`, `tooltip-fg` |
| Code | `code-bg`, `code-fg`, `code-keyword`, `code-string`, `code-number`, `code-comment`, `code-function`, `code-tag`, `code-attr`, `code-added`, `code-removed` |

`surface-raised` is for popovers, menus and dialogs. It always carries a `border`, and in dark mode it is also lighter than `surface`. Together they replace elevation shadows.

## Status Colours

Info, success, warning and error share one set of tokens each. Info is a cyan-leaning blue and success a leaf green, each kept about 40 degrees of hue from primary so neither reads as the primary colour.

| Token | Role |
|---|---|
| `info`, `success`, `warning`, `error` | Solid fills and icons. Info, success and error use the 600 step with white text in both modes; warning uses amber with dark text |
| `on-info`, `on-success`, `on-warning`, `on-error` | Text on the solid fill |
| `info-subtle` and the matching three | Tinted backgrounds for alerts, toasts and fields |
| `info-fg` and the matching three | Text on the tinted background |
| `info-border` and the matching three | Borders of tinted surfaces |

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
