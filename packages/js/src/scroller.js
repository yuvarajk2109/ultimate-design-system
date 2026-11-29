// Message Scroller.
// <div class="yk21w-scroller" data-yk21w-scroller data-history><div class="yk21w-scroller-viewport"><div class="yk21w-scroller-content">...</div></div></div>
// Follows new content while the reader is at the bottom, shows a jump button when they are not,
// anchors a new turn to the top, keeps its place when history is prepended, and jumps to any message.
// Fires "yk21w-load-history" when the top is reached; answer with yk21w.scroller.prepend() or end().
(function () {
  var yk21w = window.yk21w;
  var bound = false;
  var NEAR = 32;

  function parts(el) {
    return { viewport: el.querySelector('.yk21w-scroller-viewport'), content: el.querySelector('.yk21w-scroller-content') };
  }
  function distance(vp) { return vp.scrollHeight - vp.scrollTop - vp.clientHeight; }

  function toBottom(el, smooth) {
    var vp = parts(el).viewport;
    vp.scrollTo({ top: vp.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
    el._yk21wFollow = true;
  }

  function spacer(el) {
    var c = parts(el).content;
    var s = c.querySelector(':scope > .yk21w-scroller-spacer');
    if (!s) {
      s = document.createElement('div');
      s.className = 'yk21w-scroller-spacer';
      s.setAttribute('aria-hidden', 'true');
      c.appendChild(s);
    }
    c.appendChild(s);
    return s;
  }

  // Keep the anchored turn at the top: the spacer fills whatever the response has not yet filled.
  function sizeSpacer(el) {
    var turn = el._yk21wAnchor;
    if (!turn || !turn.isConnected) return;
    var p = parts(el);
    var s = spacer(el);
    var gap = parseFloat(getComputedStyle(p.content).rowGap) || 0;
    var padTop = parseFloat(getComputedStyle(p.content).paddingTop) || 0;
    var below = s.offsetTop - turn.offsetTop - gap;
    s.style.height = Math.max(0, p.viewport.clientHeight - below - padTop * 2 - gap) + 'px';
  }

  function anchor(el, turn) {
    el._yk21wAnchor = turn;
    el._yk21wFollow = false;
    sizeSpacer(el);
    var p = parts(el);
    var pad = parseFloat(getComputedStyle(p.content).paddingTop) || 0;
    p.viewport.scrollTo({ top: turn.offsetTop - p.content.offsetTop - pad, behavior: 'smooth' });
  }

  function append(el, html) {
    var c = parts(el).content;
    var s = c.querySelector(':scope > .yk21w-scroller-spacer');
    var tmp = document.createElement('div');
    tmp.innerHTML = html;
    var nodes = Array.prototype.slice.call(tmp.children);
    nodes.forEach(function (n) { c.insertBefore(n, s); });
    yk21w.init(c);
    return nodes[nodes.length - 1];
  }

  function prepend(el, html) {
    var p = parts(el);
    var top = p.content.querySelector('.yk21w-scroller-history');
    var before = p.viewport.scrollHeight;
    var tmp = document.createElement('div');
    tmp.innerHTML = html;
    var ref = top ? top.nextSibling : p.content.firstChild;
    Array.prototype.slice.call(tmp.children).forEach(function (n) { p.content.insertBefore(n, ref); });
    p.viewport.scrollTop += p.viewport.scrollHeight - before;
    el._yk21wLoading = false;
    yk21w.init(p.content);
  }

  function end(el) {
    var h = parts(el).content.querySelector('.yk21w-scroller-history');
    if (h) h.textContent = 'Start of the conversation';
    el._yk21wDone = true;
    el._yk21wLoading = false;
  }

  function jumpTo(el, target) {
    var t = typeof target === 'string' ? document.getElementById(target) : target;
    if (!t) return;
    t.scrollIntoView({ block: 'center', behavior: 'smooth' });
    t.removeAttribute('data-highlight');
    void t.offsetWidth;
    t.setAttribute('data-highlight', '');
    setTimeout(function () { t.removeAttribute('data-highlight'); }, 1700);
  }

  function load(el, html) {
    var c = parts(el).content;
    var h = c.querySelector('.yk21w-scroller-history');
    c.innerHTML = '';
    if (h) c.appendChild(h);
    el._yk21wAnchor = null;
    append(el, html);
    toBottom(el, false);
  }

  function setup(el) {
    if (el.hasAttribute('data-ready')) return;
    el.setAttribute('data-ready', '');
    var p = parts(el);
    el._yk21wFollow = true;
    if (!el.querySelector('.yk21w-scroller-jump')) {
      var jump = document.createElement('button');
      jump.type = 'button';
      jump.className = 'yk21w-button yk21w-button-secondary yk21w-button-sm yk21w-scroller-jump';
      jump.innerHTML = yk21w.icon('arrow-down') + 'Latest';
      jump.addEventListener('click', function () { el._yk21wAnchor = null; toBottom(el, true); });
      el.insertBefore(jump, p.viewport.nextSibling);
    }
    if (el.hasAttribute('data-history') && !p.content.querySelector('.yk21w-scroller-history')) {
      var h = document.createElement('div');
      h.className = 'yk21w-scroller-history';
      h.innerHTML = '<span class="yk21w-spinner yk21w-spinner-sm" role="status" aria-label="Loading earlier messages"></span>';
      p.content.insertBefore(h, p.content.firstChild);
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting && !el._yk21wLoading && !el._yk21wDone) {
          el._yk21wLoading = true;
          el.dispatchEvent(new CustomEvent('yk21w-load-history', { bubbles: true }));
        }
      }, { root: p.viewport }).observe(h);
    }
    p.viewport.addEventListener('scroll', function () {
      var near = distance(p.viewport) < NEAR;
      el._yk21wFollow = near && !el._yk21wAnchor;
      if (near) el.removeAttribute('data-away');
      else el.setAttribute('data-away', '');
    });
    var frame;
    new ResizeObserver(function () {
      // Defer to the next frame so resizing the spacer never loops inside the observer.
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(function () {
        sizeSpacer(el);
        if (el._yk21wFollow) p.viewport.scrollTop = p.viewport.scrollHeight;
      });
    }).observe(p.content);
    toBottom(el, false);
  }

  yk21w.scroller = { append: append, prepend: prepend, end: end, anchor: anchor, jumpTo: jumpTo, load: load, toBottom: toBottom };

  yk21w.register('scroller', function (root) {
    root.querySelectorAll('[data-yk21w-scroller]').forEach(setup);
    if (bound) return;
    bound = true;
  });
})();
