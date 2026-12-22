// Design mode: usage notes per page, shown under the demos.
window.Showcase.notes = {
  alert: [
    'Use an alert for a message that belongs to the content around it. For short-lived notifications use a toast.',
    'Use the error tone with role="alert" so screen readers announce it; the other tones use role="status".',
  ],
  button: [
    'One primary button per area. Secondary for the alternatives, tertiary for low-emphasis actions.',
    'Status tones are for actions with a clear outcome, such as error for deleting.',
    'Set aria-busy="true" while an action runs; the label stays for screen readers.',
  ],
  'icon-button': [
    'Every icon button has a tooltip and an aria-label with the same text.',
    'Without a variant it is tertiary. Use primary only for the main action of its area, such as sending a message.',
    'It is a plain button by default. Inside a form, set type="submit" to send the form.',
  ],
  card: [
    'For a summary figure use a Stat Tile, which is a card with a label, a value and a change.',
  ],
  'input-group': [
    'A button with text sits beside the field, in an input row. Only icon buttons, such as show password, go inside it.',
  ],
  stat: [
    'Say the direction of a change in words, such as Up or Down. The colour alone does not carry it.',
    'Green and red mean good and bad, not up and down: more overdue invoices is an error tone.',
    'Tiles in a stat group share the row and wrap on narrow screens.',
  ],
  'description-list': [
    'Use it for the facts of one record. Use a table when several records share the same columns.',
    'Wrap each dt and dd pair in a div. A long value moves under its label.',
  ],
  timeline: [
    'Use a timeline for what has happened, in order. For the steps of a process still under way use a stepper.',
    'It is an ordered list, so screen readers announce the position of each event.',
  ],
  'number-stepper': [
    'Use it for small counts, such as a quantity. For a rough value in a wide range use a slider.',
    'Set min and max where they exist: each button turns off at its end, and a typed value is brought back inside them.',
  ],
  'filter-bar': [
    'Use it above a list of cards or any other list. Data Table has the same toolbar built in.',
    'Each filter is a dropdown of set choices, and its first option means no filter.',
    'It reports the search and the chosen options; the project filters its own list.',
  ],
  'data-table': [
    'Each column names a field of the row objects with key, and sets label, sortable, and align: "end" for figures.',
    'Each filter adds a dropdown to the toolbar over one column, with key, label and the exact values as options.',
    'Custom cells come from a cell template for one column key. A status column uses Marker status with a tone class and an icon, as in Table.',
    'Selecting rows reports the selected row objects through the selection change event.',
  ],
  dialog: [
    'The closed event carries the value of the button that closed the dialog: the yk21wDialogClose value in Angular, the value passed to close() in Vue. It is empty when the dialog was dismissed.',
    'The event fires once the dialog has closed, so act on the value there rather than in the button\'s own click handler.',
    'An alert dialog closes only from its buttons. Point aria-labelledby at its heading and aria-describedby at its message.',
  ],
  'message-scroller': [
    'The scroller fills the height of its parent and scrolls inside it, so give the parent a height, such as 70dvh or the rest of a page.',
    'It follows new messages while the reader is at the bottom. After the user sends a message, call toBottom() so it shows even if they had scrolled up.',
    'For older messages, add them inside prepend() so the reader keeps their place, and call endHistory() when there are none left.',
    'The composer is a form with an input and a primary Icon Button with type="submit" and the send icon, or a primary button with a label.',
  ],
  sidebar: [
    'Mark the current page\'s item with aria-current="page". Angular\'s routerLinkActive with ariaCurrentWhenActive="page" and Vue\'s RouterLink set it for you.',
    'Keep each item inside its end-placed tooltip, so the rail still names every item.',
    'Add remember to keep the expanded or collapsed state between visits.',
  ],
  stack: [
    'The default gap is 16px. yk21w-stack-gap-1, -2, -3, -6, -8 and -12 set 4, 8, 12, 24, 32 and 48px.',
  ],
  colours: [
    'Components use semantic tokens only. Palette tokens exist to feed them.',
    'Change --yk21w-primary-seed to re-theme the whole system.',
    'Backgrounds, surfaces, header and footer never use primary: white in light mode, dark greys in dark mode. Greys have no hue.',
    'Header, footer and cards share one background: white in light mode, dark grey in dark mode.',
  ],
  input: ['Pair every input with a visible label through Field, or an aria-label where a label would repeat nearby text.'],
  tooltip: ['Tooltips hold short labels, never anything the user must act on.', 'They open on hover after a short delay and immediately on keyboard focus.'],
  typography: ['Headings use title case and stay on one line.', 'Buttons, labels and body text use sentence case.'],
};
