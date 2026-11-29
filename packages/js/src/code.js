// Code Block: a small dependency-free highlighter, line wrapping, diff and terminal lines, and a copy button.
// <figure class="yk21w-code" data-yk21w-code data-lang="js|ts|html|vue|angular|css|json|bash" data-line-numbers data-diff data-terminal>
//   <div class="yk21w-code-header">...<button data-yk21w-code-copy>...</button></div><pre><code>raw code</code></pre></figure>
(function () {
  var yk21w = window.yk21w;
  var bound = false;

  var JS_KEYWORDS = 'const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|import|export|from|default|class|new|this|true|false|null|undefined|async|await|interface|type|extends|implements|public|private|protected|readonly|of|in|typeof|instanceof|as|try|catch|finally|throw|void|enum|static|get|set';

  var LANGS = {
    js: [
      ['comment', /\/\/[^\n]*|\/\*[\s\S]*?\*\//],
      ['string', /`(?:\\[\s\S]|[^\\`])*`|"(?:\\.|[^\\"\n])*"|'(?:\\.|[^\\'\n])*'/],
      ['tag', /@[A-Za-z]\w*/],
      ['keyword', new RegExp('\\b(?:' + JS_KEYWORDS + ')\\b')],
      ['number', /\b\d+(?:\.\d+)?\b/],
      ['function', /\b[A-Za-z_$][\w$]*(?=\s*\()/],
    ],
    css: [
      ['comment', /\/\*[\s\S]*?\*\//],
      ['string', /"(?:\\.|[^\\"\n])*"|'(?:\\.|[^\\'\n])*'/],
      ['keyword', /@[\w-]+|!important/],
      ['attr', /--?[A-Za-z][\w-]*(?=\s*:(?!:))/],
      ['function', /[A-Za-z-]+(?=\()/],
      ['number', /-?\d*\.?\d+(?:px|%|rem|em|ms|s|deg|turn|fr|vh|vw|dvh)?\b/],
      ['tag', /[.#][A-Za-z][\w-]*/],
    ],
    html: [
      ['comment', /<!--[\s\S]*?-->/],
      ['tag', /<\/?[A-Za-z][\w:.-]*|\/?>/],
      ['attr', /[\w:@#.[\]()*-]+(?==)/],
      ['string', /(?<==)"[^"]*"|(?<==)'[^']*'/],
      ['keyword', /\{\{|\}\}/],
    ],
    json: [
      ['attr', /"(?:\\.|[^\\"])*"(?=\s*:)/],
      ['string', /"(?:\\.|[^\\"])*"/],
      ['keyword', /\b(?:true|false|null)\b/],
      ['number', /-?\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b/],
    ],
    bash: [
      ['comment', /#[^\n]*/],
      ['string', /"(?:\\.|[^\\"])*"|'[^']*'/],
      ['attr', /(?<=\s)--?[\w-]+/],
      ['function', /^[\w./-]+|(?<=[|&;]\s*)[\w./-]+/m],
    ],
  };
  LANGS.ts = LANGS.js;
  LANGS.vue = LANGS.html;
  LANGS.angular = LANGS.html;
  LANGS.xml = LANGS.html;
  LANGS.shell = LANGS.bash;

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Returns an array of HTML strings, one per line, with token spans closed at line ends.
  function highlight(code, lang) {
    var rules = LANGS[lang] || [];
    var lines = [''];
    function push(text, cls) {
      text.split('\n').forEach(function (part, n) {
        if (n) lines.push('');
        if (part) lines[lines.length - 1] += cls ? '<span class="yk21w-tok-' + cls + '">' + esc(part) + '</span>' : esc(part);
      });
    }
    if (!rules.length) {
      push(code);
      return lines;
    }
    var re = new RegExp(rules.map(function (r) { return '(' + r[1].source + ')'; }).join('|'), 'gm');
    var last = 0;
    var m;
    while ((m = re.exec(code))) {
      if (!m[0]) { re.lastIndex++; continue; }
      push(code.slice(last, m.index));
      for (var g = 1; g < m.length; g++) {
        if (m[g] !== undefined) { push(m[0], rules[g - 1][0]); break; }
      }
      last = re.lastIndex;
    }
    push(code.slice(last));
    return lines;
  }

  function dedent(text) {
    var lines = text.replace(/^\n+|\s+$/g, '').split('\n');
    var min = Infinity;
    lines.forEach(function (l) {
      if (l.trim()) min = Math.min(min, l.match(/^\s*/)[0].length);
    });
    return lines.map(function (l) { return l.slice(min === Infinity ? 0 : min); }).join('\n');
  }

  function setup(fig) {
    if (fig.hasAttribute('data-ready')) return;
    fig.setAttribute('data-ready', '');
    var codeEl = fig.querySelector('pre > code');
    var raw = dedent(codeEl.textContent);
    var lang = fig.getAttribute('data-lang') || '';
    var diff = fig.hasAttribute('data-diff');
    var terminal = fig.hasAttribute('data-terminal');
    var srcLines = raw.split('\n');
    var copyText = raw;
    var out;

    if (terminal) {
      copyText = srcLines.filter(function (l) { return /^\$ /.test(l); }).map(function (l) { return l.slice(2); }).join('\n');
      out = srcLines.map(function (l) {
        if (/^\$ /.test(l)) return '<span class="yk21w-code-line yk21w-code-prompt">' + highlight(l.slice(2), 'bash').join('') + '</span>';
        return '<span class="yk21w-code-line yk21w-code-output">' + esc(l) + '</span>';
      });
    } else if (diff) {
      copyText = srcLines.filter(function (l) { return l[0] !== '-'; }).map(function (l) { return /^[+ ]/.test(l) ? l.slice(1) : l; }).join('\n');
      out = srcLines.map(function (l) {
        var mark = l[0] === '+' || l[0] === '-' || l[0] === ' ' ? l[0] : ' ';
        var body = mark === l[0] ? l.slice(1) : l;
        var cls = mark === '+' ? ' yk21w-code-added' : mark === '-' ? ' yk21w-code-removed' : '';
        return '<span class="yk21w-code-line' + cls + '"><span class="yk21w-code-mark" aria-hidden="true">' + (mark === ' ' ? ' ' : mark) + ' </span>' + highlight(body, lang).join('') + '</span>';
      });
    } else {
      out = highlight(raw, lang).map(function (l) { return '<span class="yk21w-code-line">' + l + '</span>'; });
    }
    codeEl.innerHTML = out.join('');
    fig._yk21wCopy = copyText;
  }

  yk21w.code = { highlight: highlight, setup: setup };

  yk21w.register('code', function (root) {
    root.querySelectorAll('[data-yk21w-code]').forEach(setup);
    if (bound) return;
    bound = true;

    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-yk21w-code-copy]');
      if (!btn) return;
      var fig = btn.closest('[data-yk21w-code]');
      var text = fig._yk21wCopy || fig.querySelector('code').textContent;
      var done = function () {
        var tip = btn.parentElement.querySelector('.yk21w-tooltip-content');
        var oldTip = tip ? tip.textContent : '';
        var oldIcon = btn.innerHTML;
        btn.innerHTML = yk21w.icon('check');
        btn.setAttribute('aria-label', 'Copied');
        if (tip) tip.textContent = 'Copied';
        setTimeout(function () {
          btn.innerHTML = oldIcon;
          btn.setAttribute('aria-label', oldTip || 'Copy code');
          if (tip) tip.textContent = oldTip;
        }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done);
      else done();
    });
  });
})();
