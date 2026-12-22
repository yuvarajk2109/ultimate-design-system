# Tokens

Every colour in custom styles comes from a semantic token below. Never use hex, rgb, hsl, oklch or named colours, and never the palette tokens (`--yk21w-neutral-*`, `--yk21w-primary-600` and the like) directly. Semantic colour tokens switch between light and dark on their own.

Spacing, sizes and type in custom styles use the scale tokens, which are multiples of 4px.

## Colour

### Backgrounds

- `--yk21w-bg`
- `--yk21w-surface`
- `--yk21w-surface-raised`
- `--yk21w-surface-hover`
- `--yk21w-surface-active`
- `--yk21w-surface-disabled`
- `--yk21w-surface-placeholder`
- `--yk21w-emphasis`
- `--yk21w-on-emphasis`

### Text

- `--yk21w-fg`
- `--yk21w-fg-muted`
- `--yk21w-fg-subtle`
- `--yk21w-fg-disabled`
- `--yk21w-fg-inverse`

### Borders

- `--yk21w-border`
- `--yk21w-border-strong`
- `--yk21w-border-hover`

### Primary

- `--yk21w-primary`
- `--yk21w-primary-hover`
- `--yk21w-primary-active`
- `--yk21w-primary-fg`
- `--yk21w-on-primary`

### Focus and overlay

- `--yk21w-focus-ring`
- `--yk21w-backdrop`
- `--yk21w-scrim`

### Status: info

- `--yk21w-info`
- `--yk21w-on-info`
- `--yk21w-info-hover`
- `--yk21w-info-active`
- `--yk21w-info-fg`
- `--yk21w-info-accent`

### Status: success

- `--yk21w-success`
- `--yk21w-on-success`
- `--yk21w-success-hover`
- `--yk21w-success-active`
- `--yk21w-success-fg`
- `--yk21w-success-accent`

### Status: warning

- `--yk21w-warning`
- `--yk21w-on-warning`
- `--yk21w-warning-hover`
- `--yk21w-warning-active`
- `--yk21w-warning-fg`
- `--yk21w-warning-accent`

### Status: error

- `--yk21w-error`
- `--yk21w-on-error`
- `--yk21w-error-hover`
- `--yk21w-error-active`
- `--yk21w-error-fg`
- `--yk21w-error-accent`

### Data

- `--yk21w-data-1`
- `--yk21w-data-2`
- `--yk21w-data-3`
- `--yk21w-data-4`
- `--yk21w-data-5`
- `--yk21w-data-6`
- `--yk21w-data-7`
- `--yk21w-data-8`

### Tooltip

- `--yk21w-tooltip-bg`
- `--yk21w-tooltip-fg`

### Code highlighting

- `--yk21w-code-bg`
- `--yk21w-code-fg`
- `--yk21w-code-keyword`
- `--yk21w-code-string`
- `--yk21w-code-number`
- `--yk21w-code-comment`
- `--yk21w-code-function`
- `--yk21w-code-tag`
- `--yk21w-code-attr`

### Header and footer

- `--yk21w-header-bg`
- `--yk21w-header-fg`
- `--yk21w-header-fg-muted`
- `--yk21w-header-hover`
- `--yk21w-header-border`
- `--yk21w-footer-bg`
- `--yk21w-footer-fg`
- `--yk21w-footer-fg-muted`
- `--yk21w-footer-border`

## Scale

### Spacing (padding, margin, gap)

| Token | Value |
|---|---|
| `--yk21w-space-0` | `0` |
| `--yk21w-space-1` | `4px` |
| `--yk21w-space-2` | `8px` |
| `--yk21w-space-3` | `12px` |
| `--yk21w-space-4` | `16px` |
| `--yk21w-space-5` | `20px` |
| `--yk21w-space-6` | `24px` |
| `--yk21w-space-8` | `32px` |
| `--yk21w-space-10` | `40px` |
| `--yk21w-space-12` | `48px` |
| `--yk21w-space-16` | `64px` |
| `--yk21w-space-20` | `80px` |
| `--yk21w-space-24` | `96px` |

### Control and icon sizes

| Token | Value |
|---|---|
| `--yk21w-control-sm` | `32px` |
| `--yk21w-control-md` | `40px` |
| `--yk21w-control-lg` | `48px` |
| `--yk21w-icon-sm` | `16px` |
| `--yk21w-icon-md` | `20px` |
| `--yk21w-icon-lg` | `24px` |

### Borders and radius

| Token | Value |
|---|---|
| `--yk21w-border-width` | `1px` |
| `--yk21w-border-width-strong` | `2px` |
| `--yk21w-radius-sm` | `4px` |
| `--yk21w-radius-md` | `8px` |
| `--yk21w-radius-lg` | `12px` |
| `--yk21w-radius-full` | `9999px` |
| `--yk21w-button-radius` | `var(--yk21w-radius-full)` |

### Type

| Token | Value |
|---|---|
| `--yk21w-font-heading` | `'Crete Round', Georgia, serif` |
| `--yk21w-font-body` | `'Onest', system-ui, sans-serif` |
| `--yk21w-font-code` | `ui-monospace, 'Cascadia Code', 'SF Mono', Menlo, Consolas, monospace` |
| `--yk21w-text-xs` | `12px` |
| `--yk21w-text-md` | `16px` |
| `--yk21w-text-lg` | `20px` |
| `--yk21w-text-xl` | `24px` |
| `--yk21w-text-2xl` | `32px` |
| `--yk21w-text-3xl` | `40px` |
| `--yk21w-text-4xl` | `48px` |
| `--yk21w-leading-xs` | `16px` |
| `--yk21w-leading-md` | `24px` |
| `--yk21w-leading-lg` | `28px` |
| `--yk21w-leading-xl` | `32px` |
| `--yk21w-leading-2xl` | `40px` |
| `--yk21w-leading-3xl` | `48px` |
| `--yk21w-leading-4xl` | `56px` |
| `--yk21w-weight-regular` | `400` |
| `--yk21w-weight-medium` | `500` |
| `--yk21w-weight-semibold` | `600` |

### Motion

| Token | Value |
|---|---|
| `--yk21w-duration-fast` | `120ms` |
| `--yk21w-duration-base` | `200ms` |
| `--yk21w-duration-slow` | `320ms` |
| `--yk21w-ease` | `cubic-bezier(0.2, 0, 0, 1)` |

### Layers (z-index)

| Token | Value |
|---|---|
| `--yk21w-layer-sticky` | `100` |
| `--yk21w-layer-sidebar` | `200` |
| `--yk21w-layer-popover` | `300` |
| `--yk21w-layer-toast` | `400` |

### Page widths

| Token | Value |
|---|---|
| `--yk21w-page-narrow` | `640px` |
| `--yk21w-page-default` | `1024px` |
| `--yk21w-page-wide` | `1280px` |

## Theme

- `data-theme="light"` or `data-theme="dark"` on any element fixes the mode inside it; without it the system follows the user's preference.
- `--yk21w-primary-seed` is the only way to change the primary colour; every primary shade derives from it.
