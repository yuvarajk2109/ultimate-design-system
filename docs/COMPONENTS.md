# Components

Every component and layout in the system, in alphabetical order within each section.

## Contents

- [Terms](#terms)
- [Components](#components-1)
- [Layouts](#layouts)
- [Copying a Component](#copying-a-component)

## Terms

| Term | Meaning |
|---|---|
| CSS | Classes on native HTML. Native elements provide the behaviour, so there is no Angular or Vue component; projects use the classes directly. |
| Component | Needs state or behaviour. Exists as an Angular component, a Vue component and a plain JavaScript behaviour, all applying the same classes. |
| Events | Comes in info, success, warning and error. On buttons these are styles of their own and never combine with primary, secondary or tertiary. |
| Sizes | Small, default and large. |

## Components

| Name | Kind | What it is | Variants and properties |
|---|---|---|---|
| Accordion | CSS | Vertically stacked headings that each reveal a section, built on `<details>` | One open at a time by default, first item open; multiple; disabled item; border on the accordion, on items, or both |
| Alert | CSS | Inline message inside page content | Events, neutral; optional title, icon and dismiss button |
| Attachment | Component | A file or image with media, metadata, upload state and actions | File or image; uploading, done, failed; remove, retry and open actions |
| Avatar | Component | Profile image with initials fallback when the image fails | Sizes; circle; group with overflow count |
| Breadcrumb | CSS | Trail of links to the current page | Collapses middle items on narrow screens |
| Bubble | CSS | Conversational content in a message bubble | Neutral, primary, outline primary, the four events and ghost; start or end alignment; grouping; reactions; collapsible content |
| Button | CSS | Native button or link styled as a button | One style per button: primary, secondary, tertiary, info, success, warning or error; sizes; disabled; loading; fully rounded ends from `--yk21w-button-radius` |
| Button Group | CSS | Buttons on one line, placed at the start, centre, end or spread | Attached or spaced; wraps on narrow screens |
| Calendar | Component | Month grid for picking a date or a range | Single date; range; min and max; disabled dates; week start |
| Card | CSS | Container with optional header and footer around required content | Bordered; interactive |
| Carousel | Component | Horizontal slides with swipe and motion | Prev and next buttons; indicators; autoplay; loop |
| Chart | CSS | Container for a chart from any chart library | Title, legend and empty state; uses the data colour tokens |
| Checkbox | CSS | Toggles between checked and not checked | Checked, unchecked, indeterminate; disabled; events for validation |
| Code Block | Component | Code, terminal output and diffs with our own highlighter | Optional header, line numbers and copy button; diff lines; terminal style |
| Collapsible | CSS | One panel that expands and collapses, built on `<details>` | Open by default; disabled |
| Combobox | Component | Text input that filters a list of options | Single or multiple selection; free text; empty state |
| Command | Component | Search palette for commands and pages, in a dialog | Grouped results; keyword matching; Ctrl or Cmd with a letter opens it |
| Context Menu | Component | Menu of actions opened by right click, replacing the browser menu | Items, groups, separators, checkable items, submenus, shortcuts |
| Data Table | Component | Table with toolbar and pagination | Search and filters in the top toolbar, with row count and an icon-only reset button at its end, disabled until a search or filter is active; sorting; row selection; pagination, page size and go to page in the bottom toolbar |
| Date Picker | Component | Input with a popover calendar | Single date; range; presets |
| Description List | CSS | Label and value pairs for one record, built on `<dl>` | A long value moves under its label |
| Dialog | Component | Window over the page or another dialog, making everything beneath inert, built on `<dialog>` | Standard dialog with any content; alert dialog with events, required header and content, no dismissal without a button response; centre, side or bottom placement; sizes |
| Dropdown | CSS | Native `<select>` with styled control and options panel | Sizes; disabled; events for validation |
| Dropdown Menu | Component | Menu of actions opened from a button | Same items as Context Menu |
| Empty | CSS | Empty state with message and optional action | With icon; with action |
| Field | CSS | Label, control, help text and error text composed accessibly | Vertical or horizontal; required; optional; grouped fieldset |
| File Upload | Component | Drop zone and picker that produce Attachments | Single or multiple; accepted types; size limit |
| Filter Bar | Component | Search, dropdown filters and a count above any list | One dropdown per filter; icon-only reset button, disabled until a search or filter is active; reports the choices and leaves the filtering to the project |
| Icon Button | Component | Circular button with only an icon, always paired with a tooltip | The same seven styles as Button, set with one `variant`; sizes; required label |
| Input | CSS | Text input | Sizes; disabled; read only; events for validation; icon-only search that collapses to a circle on narrow containers |
| Input Group | CSS | Input with addons, icons and buttons | Leading and trailing addons, icons and icon buttons inside the field; a text button beside it in an input row |
| Input OTP | Component | One box per character with paste spread across boxes | 4, 6 or 8 characters; numeric or alphanumeric; events for validation |
| Kbd | CSS | Keyboard key | Single key; key combination |
| Link | CSS | Inline text link | Default; muted; external |
| Marker | CSS | Inline status, system note, bordered row or labelled separator in a conversation | Events; each of the four kinds |
| Menu Bar | Component | Persistent row of menus as in desktop applications | Same items as Context Menu; keyboard navigation across menus |
| Message | CSS | A message in a conversation | Optional avatar, header and footer; start or end alignment |
| Message Scroller | Component | Chat scroll container | Anchors turns; follows streamed responses; loads history without jumping; jumps to any message; opens saved transcripts |
| Number Stepper | Component | Number input between a decrease and an increase button | Min, max and step; each button turns off at its end; disabled |
| Pagination | Component | Page navigation | Rows per page and range on the left, go to page in the centre, page numbers on the right; short variant with only previous, page of total and next; when the row is too narrow the groups wrap and keep those alignments |
| Popover | CSS | Floating panel anchored to its trigger, built on `popover` and CSS anchor positioning | Placement; closes on outside click |
| Progress | CSS | Completion bar, built on `<progress>` | Events; indeterminate; sizes |
| Radio Group | CSS | Set of radios where only one is checked | Vertical or horizontal; disabled; events for validation |
| Scroll Area | CSS | Styled native scrolling | Vertical, horizontal or both |
| Separator | CSS | Horizontal or vertical divider line | Horizontal; vertical |
| Skeleton | CSS | Placeholder while content loads | Text lines, block, circle |
| Slider | CSS | Pick a value in a range, built on `<input type="range">` | Steps; disabled |
| Spinner | CSS | Two rings of four dots turning, drawn with SVG masks in the primary colour | Small 16, default 24, large 40; inline with text; inside busy buttons; full page at 56 on the scrim with a plain message beneath; in place of one region's content at 40, with no scrim, appearing only after 200ms so fast loads never flash it |
| Stat Tile | CSS | One figure with its label and change, on a card | Neutral or event-coloured change; group that wraps |
| Stepper | CSS | Steps of a process with the current step marked | Horizontal or vertical; done, current, upcoming, error |
| Switch | CSS | On and off control, a checkbox with `role="switch"` | Sizes; disabled |
| Table | CSS | Plain data table | Bordered; compact; selected rows; scrolls horizontally on narrow screens |
| Tabs | Component | Panels switched by a row of tabs | Line, or contained where tabs fill the frame edge to edge; scrolls on narrow screens; disabled tab |
| Textarea | CSS | Multi-line text input that grows with its content | Disabled; read only; events for validation |
| Timeline | CSS | Events that have happened, in order, built on `<ol>` | Title and time per event |
| Toast | Component | Notification stacked at the top right, starting just below the app header when there is one | Events; dismisses after a set time or stays until dismissed; optional action |
| Toggle | CSS | Two-state button, a checkbox styled as a button | Sizes; with icon; disabled |
| Toggle Group | CSS | Set of toggles in one framed row, the chosen ones filling the frame edge to edge | Single choice using radios; multiple choice using checkboxes; scrolls sideways when out of room |
| Tooltip | CSS | Text shown on hover or keyboard focus, positioned with CSS anchor positioning | Placement; CSS only, scoped with anchor-scope so no ids are needed |
| Tree | Component | Nested, expandable list such as a file system | Selection; keyboard navigation; icons per node |

## Layouts

| Name | Kind | What it is | Variants and properties |
|---|---|---|---|
| App Shell | CSS | Page frame placing header, sidebar, content and footer | With or without sidebar |
| Footer | CSS | Page footer using the fixed footer colours | Columns collapse to one on narrow screens |
| Grid | CSS | Responsive column grid | Column count; gap |
| Header | CSS | Page header using the fixed header colours | Brand, navigation and actions; navigation collapses into a menu on narrow screens |
| Navigation Menu | CSS | Header navigation with dropdown panels built on popovers | Links; panels of titled links; below 640px the links move into a side sheet opened from the header menu button |
| Page | CSS | Content container with standard widths and gutters | Narrow, default, wide, full |
| Sidebar | Component | Composable side navigation, toggled by the menu button at the start of the header | Expanded; collapsed to a rail on wide screens; off-canvas panel on narrow screens; remembers its state |
| Stack | CSS | Vertical or horizontal spacing between children | Direction; gap; alignment |

## Framework Components

Every item marked Component exists in both `packages/angular` and `packages/vue` with the same name, inputs and events, rendering exactly the markup and classes of the plain version. Tooltip and Navigation Menu are CSS only. The npm package exposes them as `yk21.web/angular` and `yk21.web/vue`.

| Framework | Form | Example |
|---|---|---|
| Angular | Standalone components and directives with signal inputs, `model()` for two-way values and `output()` for events. Selectors are attributes on the real outer element, such as `nav[yk21wPagination]` or `span[yk21wIconButton]`, so no wrapper element breaks the CSS child selectors | `<nav yk21wPagination [total]="248" [(page)]="page"></nav>` |
| Vue | Single-file components with `<script setup lang="ts">`, whose root is the real outer element. `v-model` for two-way values; class and style on Icon Button go to its tooltip wrapper | `<Yk21wPagination :total="248" v-model:page="page" />` |

| Need | Angular | Vue |
|---|---|---|
| Icon | `<svg yk21wIcon="search">` | `<Yk21wIcon name="search" />` |
| Open a menu | `[yk21wMenuTrigger]="menu"`, `[yk21wContextMenu]`, `[yk21wMenubarTrigger]` | `v-yk21w-menu-trigger="() => menu"`, `v-yk21w-context-menu`, `v-yk21w-menubar-trigger` |
| Close a dialog from a button | `yk21wDialogClose="value"` | The default slot's `close(value)` |
| Toast | `inject(Yk21wToastService).show({...})` | `toast({...})` |
| Custom table cell | `<ng-template yk21wCell="status" let-value>` | `<template #cell-status="{ value }">` |
| Sidebar button | Bind an icon button to the sidebar's `toggleLabel()`, `expanded()` and `toggle()` | The same through a template ref |

The framework-free helpers both packages share (dates, page numbers, files, search, highlighting) live in a `core` folder in each package; the two copies stay identical.

## Copying a Component

A component is one folder in `packages/angular/src/lib` or `packages/vue/src`. Copy that folder into a project that already loads `styles.css` and has the fonts and icons beside it. Components that build on others, such as Data Table on Pagination, list the folders they need at the top of their main file; most need `core`, and many need `icon` and `icon-button`.
