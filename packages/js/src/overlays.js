// Avatar fallback, Dialog and Toast behaviours.
(function () {
  var yk21w = window.yk21w;
  var bound = false;

  // ---- Avatar: hide a broken image so the initials underneath show. ----
  function failAvatar(img) {
    img.setAttribute('data-failed', '');
  }

  // ---- Dialog ----
  // Open with data-yk21w-dialog-open="<id>", close with data-yk21w-dialog-close="<return value>".
  // Clicking the backdrop closes a standard dialog. An alert dialog (role="alertdialog") only closes from its buttons.
  yk21w.dialog = {
    open: function (id) {
      var d = typeof id === 'string' ? document.getElementById(id) : id;
      if (d && !d.open) {
        // A dialog dismissed with Escape keeps the last return value, so clear it on each opening.
        d.returnValue = '';
        d.showModal();
      }
      return d;
    },
    close: function (d, value) {
      if (d && d.open) d.close(value);
    },
  };

  // ---- Toast ----
  var toaster;
  var toneIcon = { info: 'info', success: 'success', warning: 'warning', error: 'error' };

  function getToaster() {
    if (!toaster) {
      toaster = document.createElement('section');
      toaster.className = 'yk21w-toaster';
      toaster.setAttribute('popover', 'manual');
      toaster.setAttribute('aria-label', 'Notifications');
      document.body.appendChild(toaster);
    }
    // Re-show so the stack sits above anything opened since.
    if (toaster.matches(':popover-open')) toaster.hidePopover();
    toaster.showPopover();
    return toaster;
  }

  // yk21w.toast({ title, message, tone: 'info'|'success'|'warning'|'error', duration: ms or null, action: { label, onClick } })
  yk21w.toast = function (opts) {
    opts = opts || {};
    var tone = opts.tone || '';
    var duration = opts.duration === undefined ? 5000 : opts.duration;
    var el = document.createElement('div');
    el.className = 'yk21w-alert yk21w-toast' + (tone ? ' yk21w-alert-' + tone : '');
    el.setAttribute('role', tone === 'error' ? 'alert' : 'status');
    el.innerHTML =
      yk21w.icon(toneIcon[tone] || 'bell') +
      '<div class="yk21w-alert-body">' +
      (opts.title ? '<p class="yk21w-alert-title"></p>' : '') +
      (opts.message ? '<p class="yk21w-toast-message"></p>' : '') +
      (opts.action ? '<div class="yk21w-toast-action"><button type="button" class="yk21w-button yk21w-button-secondary yk21w-button-sm"></button></div>' : '') +
      '</div>' +
      yk21w.iconButton('x', 'Dismiss', 'yk21w-button-tertiary', 'data-yk21w-toast-close');
    if (opts.title) el.querySelector('.yk21w-alert-title').textContent = opts.title;
    if (opts.message) el.querySelector('.yk21w-toast-message').textContent = opts.message;
    if (opts.action) {
      var btn = el.querySelector('.yk21w-toast-action button');
      btn.textContent = opts.action.label;
      btn.addEventListener('click', function () {
        if (opts.action.onClick) opts.action.onClick();
        close();
      });
    }

    var timer;
    function close() {
      clearTimeout(timer);
      if (el.hasAttribute('data-leaving')) return;
      el.setAttribute('data-leaving', '');
      setTimeout(function () {
        el.remove();
        if (toaster && !toaster.children.length) toaster.hidePopover();
      }, 200);
    }
    function arm() {
      if (duration) timer = setTimeout(close, duration);
    }
    el.addEventListener('mouseenter', function () { clearTimeout(timer); });
    el.addEventListener('mouseleave', arm);
    el.querySelector('[data-yk21w-toast-close]').addEventListener('click', close);

    getToaster().appendChild(el);
    arm();
    return { close: close, element: el };
  };

  yk21w.register('overlays', function (root) {
    root.querySelectorAll('.yk21w-avatar > img').forEach(function (img) {
      if (img.complete && img.naturalWidth === 0) failAvatar(img);
    });
    if (bound) return;
    bound = true;

    document.addEventListener(
      'error',
      function (e) {
        var t = e.target;
        if (t && t.tagName === 'IMG' && t.parentElement && t.parentElement.classList.contains('yk21w-avatar')) failAvatar(t);
      },
      true
    );

    document.addEventListener('click', function (e) {
      var opener = e.target.closest('[data-yk21w-dialog-open]');
      if (opener) {
        yk21w.dialog.open(opener.getAttribute('data-yk21w-dialog-open'));
        return;
      }
      var closer = e.target.closest('[data-yk21w-dialog-close]');
      if (closer) {
        yk21w.dialog.close(closer.closest('dialog'), closer.getAttribute('data-yk21w-dialog-close') || '');
        return;
      }
      var d = e.target;
      if (d.tagName === 'DIALOG' && d.classList.contains('yk21w-dialog') && d.getAttribute('role') !== 'alertdialog') {
        var r = d.getBoundingClientRect();
        var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        if (!inside) d.close('');
      }
    });

    document.addEventListener(
      'cancel',
      function (e) {
        if (e.target.getAttribute && e.target.getAttribute('role') === 'alertdialog') e.preventDefault();
      },
      true
    );
  });
})();
