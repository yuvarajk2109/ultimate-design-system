// Calendar and Date Picker.
// Calendar: <div class="yk21w-calendar" data-yk21w-calendar data-mode="single|range" data-value data-start data-end data-min data-max data-week-start="1">
// Fires a bubbling "yk21w-date" event with { value } or { start, end } (ISO yyyy-mm-dd strings).
(function () {
  var yk21w = window.yk21w;
  var bound = false;
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d ? d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) : ''; }
  function parse(s) {
    if (!s) return null;
    var p = String(s).split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return isNaN(d) ? null : d;
  }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function addMonths(d, n) {
    var t = new Date(d.getFullYear(), d.getMonth() + n, 1);
    var last = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
    return new Date(t.getFullYear(), t.getMonth(), Math.min(d.getDate(), last));
  }
  function today() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  function format(d) { return d ? d.getDate() + ' ' + MONTHS[d.getMonth()].slice(0, 3) + ' ' + d.getFullYear() : ''; }

  function attr(el, name) { return el.getAttribute('data-' + name) || ''; }

  function inBounds(el, d) {
    var min = parse(attr(el, 'min'));
    var max = parse(attr(el, 'max'));
    return (!min || d >= min) && (!max || d <= max);
  }

  function render(el, focus) {
    var range = attr(el, 'mode') === 'range';
    var start = parse(range ? attr(el, 'start') : attr(el, 'value'));
    var end = range ? parse(attr(el, 'end')) : null;
    var focusDate = parse(attr(el, 'focus')) || start || today();
    var view = parse(attr(el, 'view') + '-01') || new Date(focusDate.getFullYear(), focusDate.getMonth(), 1);
    if (focusDate.getMonth() !== view.getMonth() || focusDate.getFullYear() !== view.getFullYear()) {
      focusDate = new Date(view.getFullYear(), view.getMonth(), 1);
    }
    el.setAttribute('data-view', view.getFullYear() + '-' + pad(view.getMonth() + 1));
    el.setAttribute('data-focus', iso(focusDate));
    var weekStart = attr(el, 'week-start') === '0' ? 0 : 1;
    var id = el.id || (el.id = 'yk21w-cal-' + Math.random().toString(36).slice(2, 8));
    var first = new Date(view.getFullYear(), view.getMonth(), 1);
    var offset = (first.getDay() - weekStart + 7) % 7;
    var cursor = addDays(first, -offset);
    var now = today();

    var head = '';
    for (var w = 0; w < 7; w++) {
      var name = WEEKDAYS[(w + weekStart) % 7];
      head += '<th scope="col" abbr="' + name + '">' + name.slice(0, 2) + '</th>';
    }
    var rows = '';
    for (var r = 0; r < 6; r++) {
      rows += '<tr>';
      for (var c = 0; c < 7; c++) {
        var d = cursor;
        var t = d.getTime();
        var isStart = start && t === start.getTime();
        var isEnd = end && t === end.getTime();
        var between = range && start && end && d > start && d < end;
        rows +=
          '<td><button type="button" class="yk21w-day" data-date="' + iso(d) + '" tabindex="' + (t === focusDate.getTime() ? 0 : -1) + '"' +
          ' aria-label="' + WEEKDAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear() + '"' +
          (isStart || isEnd ? ' aria-selected="true"' : '') +
          (isStart && range ? ' data-range-start' : '') + (isEnd ? ' data-range-end' : '') +
          (between ? ' data-in-range' : '') + (t === now.getTime() ? ' data-today aria-current="date"' : '') +
          (d.getMonth() !== view.getMonth() ? ' data-outside' : '') + (inBounds(el, d) ? '' : ' disabled') +
          '>' + d.getDate() + '</button></td>';
        cursor = addDays(cursor, 1);
      }
      rows += '</tr>';
    }

    el.innerHTML =
      '<div class="yk21w-calendar-header">' +
      yk21w.iconButton('chevron-left', 'Previous month', 'yk21w-button-tertiary', 'data-cal-move="-1"') +
      '<p class="yk21w-calendar-title" id="' + id + '-title" aria-live="polite">' + MONTHS[view.getMonth()] + ' ' + view.getFullYear() + '</p>' +
      yk21w.iconButton('chevron-right', 'Next month', 'yk21w-button-tertiary', 'data-cal-move="1"') +
      '</div><table class="yk21w-calendar-grid" role="grid" aria-labelledby="' + id + '-title"><thead><tr>' + head + '</tr></thead><tbody>' + rows + '</tbody></table>';

    if (focus) {
      var b = el.querySelector('.yk21w-day[tabindex="0"]');
      if (b) b.focus();
    }
  }

  function moveFocus(el, d) {
    el.setAttribute('data-focus', iso(d));
    el.setAttribute('data-view', d.getFullYear() + '-' + pad(d.getMonth() + 1));
    render(el, true);
  }

  function choose(el, d) {
    var detail;
    if (attr(el, 'mode') === 'range') {
      var start = parse(attr(el, 'start'));
      var end = parse(attr(el, 'end'));
      if (!start || end || d < start) {
        el.setAttribute('data-start', iso(d));
        el.setAttribute('data-end', '');
      } else {
        el.setAttribute('data-end', iso(d));
      }
      detail = { start: attr(el, 'start'), end: attr(el, 'end') };
    } else {
      el.setAttribute('data-value', iso(d));
      detail = { value: iso(d) };
    }
    el.setAttribute('data-focus', iso(d));
    render(el, true);
    el.dispatchEvent(new CustomEvent('yk21w-date', { bubbles: true, detail: detail }));
  }

  yk21w.calendar = { render: render, parse: parse, iso: iso, format: format };

  // ---- Date Picker ----
  function presets(mode) {
    var t = today();
    if (mode === 'range') {
      return [
        ['Today', t, t],
        ['Last 7 days', addDays(t, -6), t],
        ['Last 30 days', addDays(t, -29), t],
        ['This month', new Date(t.getFullYear(), t.getMonth(), 1), t],
        ['Last month', new Date(t.getFullYear(), t.getMonth() - 1, 1), new Date(t.getFullYear(), t.getMonth(), 0)],
      ];
    }
    return [['Today', t], ['Tomorrow', addDays(t, 1)], ['In a week', addDays(t, 7)], ['In a month', addMonths(t, 1)]];
  }

  function pickerParts(picker) {
    return {
      input: picker.querySelector('.yk21w-input'),
      panel: picker.querySelector('.yk21w-date-panel'),
      cal: picker.querySelector('.yk21w-date-panel .yk21w-calendar'),
    };
  }

  function setupPicker(picker) {
    if (picker.hasAttribute('data-ready')) return;
    picker.setAttribute('data-ready', '');
    var mode = attr(picker, 'mode') || 'single';
    var parts = pickerParts(picker);
    var presetHtml = picker.hasAttribute('data-presets')
      ? '<div class="yk21w-date-presets" role="group" aria-label="Presets">' +
        presets(mode).map(function (p, n) { return '<button type="button" data-preset="' + n + '" aria-pressed="false">' + p[0] + '</button>'; }).join('') +
        '</div>'
      : '';
    parts.panel.innerHTML =
      '<div class="yk21w-date-panel-body">' + presetHtml +
      '<div class="yk21w-calendar" data-yk21w-calendar data-mode="' + mode + '"' + (attr(picker, 'min') ? ' data-min="' + attr(picker, 'min') + '"' : '') + (attr(picker, 'max') ? ' data-max="' + attr(picker, 'max') + '"' : '') + '></div></div>';
    parts = pickerParts(picker);
    render(parts.cal, false);
    parts.input.setAttribute('aria-haspopup', 'dialog');
    parts.input.setAttribute('aria-expanded', 'false');
    parts.panel.setAttribute('role', 'dialog');
    parts.panel.setAttribute('aria-label', mode === 'range' ? 'Choose dates' : 'Choose a date');
    parts.panel.addEventListener('toggle', function (e) {
      parts.input.setAttribute('aria-expanded', String(e.newState === 'open'));
      if (e.newState === 'open') {
        var b = parts.cal.querySelector('.yk21w-day[tabindex="0"]');
        if (b) b.focus();
      }
    });
  }

  function writeValue(picker, detail, fromPreset) {
    var parts = pickerParts(picker);
    var text = detail.value !== undefined ? format(parse(detail.value)) : detail.end ? format(parse(detail.start)) + ' to ' + format(parse(detail.end)) : format(parse(detail.start));
    parts.input.value = text;
    if (!fromPreset) picker.querySelectorAll('[data-preset]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    picker.dispatchEvent(new CustomEvent('yk21w-date-picked', { bubbles: true, detail: detail }));
    if (detail.value !== undefined || detail.end) {
      parts.panel.hidePopover();
      parts.input.focus();
    }
  }

  yk21w.register('calendar', function (root) {
    root.querySelectorAll('[data-yk21w-date-picker]').forEach(setupPicker);
    root.querySelectorAll('[data-yk21w-calendar]').forEach(function (el) {
      if (!el.querySelector('.yk21w-day')) render(el, false);
    });
    if (bound) return;
    bound = true;

    document.addEventListener('click', function (e) {
      var move = e.target.closest('[data-cal-move]');
      if (move) {
        var cal = move.closest('.yk21w-calendar');
        var view = parse(attr(cal, 'view') + '-01');
        var next = addMonths(view, parseInt(move.getAttribute('data-cal-move'), 10));
        cal.setAttribute('data-view', next.getFullYear() + '-' + pad(next.getMonth() + 1));
        cal.setAttribute('data-focus', iso(next));
        render(cal, false);
        cal.querySelector('[data-cal-move="' + move.getAttribute('data-cal-move') + '"]').focus();
        return;
      }
      var day = e.target.closest('.yk21w-day');
      if (day && !day.disabled) {
        choose(day.closest('.yk21w-calendar'), parse(day.getAttribute('data-date')));
        return;
      }
      var preset = e.target.closest('[data-preset]');
      if (preset) {
        var picker = preset.closest('[data-yk21w-date-picker]');
        var mode = attr(picker, 'mode') || 'single';
        var p = presets(mode)[+preset.getAttribute('data-preset')];
        var c = pickerParts(picker).cal;
        picker.querySelectorAll('[data-preset]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === preset)); });
        if (mode === 'range') {
          c.setAttribute('data-start', iso(p[1]));
          c.setAttribute('data-end', iso(p[2]));
        } else c.setAttribute('data-value', iso(p[1]));
        c.setAttribute('data-focus', iso(p[1]));
        c.removeAttribute('data-view');
        render(c, false);
        writeValue(picker, mode === 'range' ? { start: iso(p[1]), end: iso(p[2]) } : { value: iso(p[1]) }, true);
        return;
      }
      var group = e.target.closest('[data-yk21w-date-picker] .yk21w-input-group');
      if (group) pickerParts(group.closest('[data-yk21w-date-picker]')).panel.togglePopover();
    });

    document.addEventListener('yk21w-date', function (e) {
      var picker = e.target.closest('[data-yk21w-date-picker]');
      if (picker && e.target.closest('.yk21w-date-panel')) writeValue(picker, e.detail, false);
    });

    document.addEventListener('keydown', function (e) {
      var input = e.target.closest && e.target.closest('[data-yk21w-date-picker] .yk21w-input');
      if (input && (e.key === 'ArrowDown' || e.key === 'Enter')) {
        e.preventDefault();
        pickerParts(input.closest('[data-yk21w-date-picker]')).panel.showPopover();
        return;
      }
      var day = e.target.closest && e.target.closest('.yk21w-day');
      if (!day) return;
      var cal = day.closest('.yk21w-calendar');
      var d = parse(day.getAttribute('data-date'));
      var weekStart = attr(cal, 'week-start') === '0' ? 0 : 1;
      var col = (d.getDay() - weekStart + 7) % 7;
      var map = {
        ArrowLeft: addDays(d, -1),
        ArrowRight: addDays(d, 1),
        ArrowUp: addDays(d, -7),
        ArrowDown: addDays(d, 7),
        Home: addDays(d, -col),
        End: addDays(d, 6 - col),
        PageUp: addMonths(d, e.shiftKey ? -12 : -1),
        PageDown: addMonths(d, e.shiftKey ? 12 : 1),
      };
      if (map[e.key]) {
        e.preventDefault();
        moveFocus(cal, map[e.key]);
      }
    });
  });
})();
