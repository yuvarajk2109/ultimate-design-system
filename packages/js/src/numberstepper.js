// Number Stepper: steps the number input inside [data-yk21w-number-stepper] with its two buttons.
// The buttons carry data-yk21w-step="-1" and data-yk21w-step="1". The input's own min, max and step apply.
// Fires the input's native "input" and "change" events, so forms need nothing special.
(function () {
  var yk21w = window.yk21w;
  var bound = false;

  // A button turns off when the input is disabled or the value has reached that end.
  function sync(el) {
    var input = el.querySelector('input');
    var value = input.valueAsNumber;
    el.querySelectorAll('[data-yk21w-step]').forEach(function (b) {
      var up = b.getAttribute('data-yk21w-step') === '1';
      var end = up ? input.max : input.min;
      b.disabled = input.disabled || (end !== '' && !isNaN(value) && (up ? value >= +end : value <= +end));
    });
  }

  yk21w.numberStepper = { sync: sync };

  yk21w.register('number-stepper', function (root) {
    root.querySelectorAll('[data-yk21w-number-stepper]').forEach(sync);
    if (bound) return;
    bound = true;

    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-yk21w-number-stepper] [data-yk21w-step]');
      if (!btn || btn.disabled) return;
      var el = btn.closest('[data-yk21w-number-stepper]');
      var input = el.querySelector('input');
      if (btn.getAttribute('data-yk21w-step') === '1') input.stepUp();
      else input.stepDown();
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      // The button that reached its end is now off; keep the keyboard inside the control.
      if (btn.disabled) input.focus();
    });
    document.addEventListener('input', function (e) {
      var el = e.target.closest('[data-yk21w-number-stepper]');
      if (el) sync(el);
    });
    // Typed values are brought back inside min and max when the field is left.
    document.addEventListener('change', function (e) {
      var el = e.target.closest('[data-yk21w-number-stepper]');
      if (!el) return;
      var input = e.target;
      if (input.min !== '' && input.valueAsNumber < +input.min) input.value = input.min;
      if (input.max !== '' && input.valueAsNumber > +input.max) input.value = input.max;
      sync(el);
    });
  });
})();
