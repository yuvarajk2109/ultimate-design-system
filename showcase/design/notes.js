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
  'icon-button': ['Every icon button has a tooltip and an aria-label with the same text.'],
  colours: [
    'Components use semantic tokens only. Palette tokens exist to feed them.',
    'Change --yk21w-primary-seed to re-theme the whole system.',
    'Backgrounds, surfaces, header and footer never use primary: warm off-white and white in light mode, dark greys in dark mode. Borders are light grey.',
    'Header, footer and cards share one background: white in light mode, dark grey in dark mode.',
  ],
  input: ['Pair every input with a visible label through Field, or an aria-label where a label would repeat nearby text.'],
  tooltip: ['Tooltips hold short labels, never anything the user must act on.', 'They open on hover after a short delay and immediately on keyboard focus.'],
  typography: ['Headings use title case and stay on one line.', 'Buttons, labels and body text use sentence case.'],
};
