// Showcase registry. Pages register here; each mode folder adds its own content keyed by page and block id.
(function () {
  var S = (window.Showcase = {
    pages: [],
    sections: [
      { id: 'tokens', title: 'Design Tokens' },
      { id: 'components', title: 'Components' },
      { id: 'layouts', title: 'Layouts' },
    ],
    modes: [
      { id: 'design', title: 'Design' },
      { id: 'angular', title: 'Angular' },
      { id: 'vue', title: 'Vue' },
    ],
    // Per-mode content: notes[pageId] for Design, snippets[mode][pageId][blockId] for Angular and Vue.
    notes: {},
    snippets: { angular: {}, vue: {} },
  });

  // page: { id, section, title, icon, kind, keywords, blocks: [{ id, title, html, wide }], mount(root) }
  S.add = function (page) {
    S.pages.push(page);
  };

  S.icon = function (name, cls) {
    return (
      '<svg class="yk21w-icon' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#yk21w-icon-' + name + '"></use></svg>'
    );
  };

  // Icon-only button, always wrapped in a tooltip and labelled.
  S.iconButton = function (icon, label, opts) {
    opts = opts || {};
    var cls = 'yk21w-button yk21w-button-icon ' + (opts.variant != null ? opts.variant : 'yk21w-button-tertiary') + (opts.size ? ' ' + opts.size : '');
    var attrs = opts.attrs || '';
    return (
      '<span class="yk21w-tooltip' + (opts.place ? ' yk21w-tooltip-' + opts.place : '') + (opts.wrap ? ' ' + opts.wrap : '') + '">' +
      '<button type="button" class="' + cls + '" aria-label="' + label + '" ' + attrs + '>' + S.icon(icon) + '</button>' +
      '<span class="yk21w-tooltip-content" role="tooltip">' + label + '</span></span>'
    );
  };

  S.escape = function (s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  };

  // ---- Usage markup ----
  // Turns a demo block's HTML into the markup a project would write: showcase hints (.sc-hint) go,
  // showcase-only wrappers (classes that are all sc-*) are unwrapped, other sc-* classes are dropped,
  // inline handlers and layout-only styles go, demo names lose their sc- prefix, and the result is indented.
  var VOID = /^(area|br|col|hr|img|input|meta|source|track|wbr)$/;
  var PHRASING = /^(a|abbr|b|bdi|br|code|data|em|i|img|input|kbd|mark|q|s|samp|small|span|strong|sub|sup|svg|time|u|use|var|wbr|path|circle|rect|line|polyline)$/;
  var PREFORMATTED = /^(pre|textarea)$/;

  function cleanMarkup(parent) {
    Array.prototype.slice.call(parent.children).forEach(function (el) {
      var classes = Array.prototype.slice.call(el.classList);
      if (classes.indexOf('sc-hint') >= 0) return el.remove();
      cleanMarkup(el);
      var own = classes.filter(function (c) { return c.indexOf('sc-') !== 0; });
      // A showcase-only box that holds just text (demo content such as "Item") stays as a plain element.
      if (classes.length && !own.length && /^(div|span|section)$/.test(el.localName) && el.children.length) {
        while (el.firstChild) parent.insertBefore(el.firstChild, el);
        return el.remove();
      }
      if (own.length) el.setAttribute('class', own.join(' '));
      else el.removeAttribute('class');
      Array.prototype.slice.call(el.attributes).forEach(function (a) {
        // Inline handlers only drive the demo.
        if (/^on/.test(a.name)) return el.removeAttribute(a.name);
        // Inline styles only place the demo; custom properties are part of the usage, so they stay.
        if (a.name === 'style') {
          var keep = a.value.split(';').filter(function (d) { return /^\s*--/.test(d); }).join(';').trim();
          return keep ? el.setAttribute('style', keep) : el.removeAttribute('style');
        }
        if (a.name !== 'class' && /(^|[\s#])sc-/.test(a.value)) el.setAttribute(a.name, a.value.replace(/(^|[\s#])sc-/g, '$1'));
      });
    });
  }

  function openTag(el) {
    var s = '<' + el.localName;
    Array.prototype.forEach.call(el.attributes, function (a) {
      s += ' ' + a.name + (a.value === '' ? '' : '="' + a.value.replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '"');
    });
    return s + '>';
  }

  function text(t) {
    return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function oneLine(node) {
    if (node.nodeType === 3) return text(node.nodeValue.replace(/\s+/g, ' '));
    if (node.nodeType !== 1) return '';
    if (PREFORMATTED.test(node.localName)) return node.outerHTML;
    var inner = Array.prototype.map.call(node.childNodes, oneLine).join('');
    return openTag(node) + (VOID.test(node.localName) ? '' : inner + '</' + node.localName + '>');
  }

  function inlineOnly(el) {
    return Array.prototype.every.call(el.children, function (c) { return PHRASING.test(c.localName) && inlineOnly(c); });
  }

  function format(node, pad, out) {
    if (node.nodeType === 3) {
      var t = node.nodeValue.replace(/\s+/g, ' ').trim();
      if (t) out.push(pad + text(t));
      return;
    }
    if (node.nodeType !== 1) return;
    var line = oneLine(node).trim();
    if (!node.children.length || PREFORMATTED.test(node.localName) || (inlineOnly(node) && pad.length + line.length <= 110)) {
      out.push(pad + line);
      return;
    }
    out.push(pad + openTag(node));
    Array.prototype.forEach.call(node.childNodes, function (c) { format(c, pad + '  ', out); });
    out.push(pad + '</' + node.localName + '>');
  }

  S.markup = function (html) {
    var t = document.createElement('template');
    t.innerHTML = html;
    cleanMarkup(t.content);
    var out = [];
    Array.prototype.forEach.call(t.content.childNodes, function (c) { format(c, '', out); });
    return out.join('\n');
  };

  // ---- Demo links ----
  // Links in the demos lead nowhere (href="#"), and the router would read that as the home page. Every shell calls
  // this once with its own toast function: the click stays on the page and a toast names the link instead.
  S.keepDemoLinks = function (toast) {
    function stay(e) {
      var link = e.target.closest && e.target.closest('a[href="#"], a[href=""]');
      if (!link) return;
      e.preventDefault();
      if (e.type === 'auxclick' && e.button !== 1) return;
      var name = link.getAttribute('aria-label') || link.innerText.trim().split('\n')[0] || link.textContent;
      toast({ tone: 'info', title: 'Link clicked', message: name.replace(/\s+/g, ' ').trim(), duration: 3000 });
    }
    // Capture, so it works even where a demo stops the event. auxclick covers the middle button's new tab.
    document.addEventListener('click', stay, true);
    document.addEventListener('auxclick', stay, true);
  };

  // Converts any computed CSS colour to #rrggbb by drawing it.
  var ctx;
  S.toHex = function (color) {
    if (!ctx) {
      var c = document.createElement('canvas');
      c.width = c.height = 1;
      ctx = c.getContext('2d', { willReadFrequently: true });
    }
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = '#000';
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);
    var d = ctx.getImageData(0, 0, 1, 1).data;
    var hex = '#' + [d[0], d[1], d[2]].map(function (v) { return v.toString(16).padStart(2, '0'); }).join('');
    return d[3] < 255 ? hex + ' ' + Math.round((d[3] / 255) * 100) + '%' : hex;
  };
})();
