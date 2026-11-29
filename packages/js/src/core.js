// yk21w core: a registry of behaviours that run on page load and on demand for new content.
(function () {
  var yk21w = (window.yk21w = window.yk21w || {});
  var behaviours = [];

  yk21w.register = function (name, init) {
    behaviours.push({ name: name, init: init });
  };

  // Runs every behaviour on a root element. Safe to call again on content added later.
  yk21w.init = function (root) {
    root = root || document;
    behaviours.forEach(function (b) {
      try {
        b.init(root);
      } catch (e) {
        console.error('yk21w ' + b.name + ':', e);
      }
    });
  };

  // Icon markup from the sprite.
  yk21w.icon = function (name, cls) {
    return '<svg class="yk21w-icon' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#yk21w-icon-' + name + '"></use></svg>';
  };

  // Icon-only button inside a tooltip, as the rules require.
  yk21w.iconButton = function (icon, label, variant, attrs) {
    return (
      '<span class="yk21w-tooltip"><button type="button" class="yk21w-button yk21w-button-icon yk21w-button-sm ' +
      (variant || 'yk21w-button-tertiary') + '" aria-label="' + label + '"' + (attrs ? ' ' + attrs : '') + '>' +
      yk21w.icon(icon) + '</button><span class="yk21w-tooltip-content" role="tooltip">' + label + '</span></span>'
    );
  };

  yk21w.store = {
    get: function (key) {
      try {
        return window.localStorage.getItem(key);
      } catch (e) {
        return null;
      }
    },
    set: function (key, value) {
      try {
        window.localStorage.setItem(key, value);
      } catch (e) {
        /* storage unavailable */
      }
    },
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      yk21w.init(document);
    });
  } else {
    setTimeout(function () {
      yk21w.init(document);
    });
  }
})();
