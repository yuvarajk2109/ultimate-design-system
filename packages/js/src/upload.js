// File Upload and Attachment.
// Drop zone: <label class="yk21w-dropzone" data-yk21w-dropzone data-max-size="bytes" data-yk21w-upload-list="<list id>"><input type="file" accept multiple>...</label>
// Fires "yk21w-files" with { files, rejected }. Accepted files are added to the list as uploading attachments;
// the app reports progress with yk21w.attachment.progress(), done() and fail().
// Attachments fire "yk21w-attachment-remove" and "yk21w-attachment-retry"; removal can be cancelled with preventDefault().
(function () {
  var yk21w = window.yk21w;
  var bound = false;

  function size(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return Math.round(bytes / 1024) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  }
  function kind(file) {
    var ext = (file.name.split('.').pop() || '').toUpperCase();
    return ext && ext !== file.name.toUpperCase() ? ext : 'File';
  }
  function accepts(input, file) {
    var accept = (input.getAttribute('accept') || '').split(',').map(function (s) { return s.trim().toLowerCase(); }).filter(Boolean);
    if (!accept.length) return true;
    var name = file.name.toLowerCase();
    var type = (file.type || '').toLowerCase();
    return accept.some(function (a) {
      if (a[0] === '.') return name.slice(-a.length) === a;
      if (a.slice(-2) === '/*') return type.indexOf(a.slice(0, -1)) === 0;
      return type === a;
    });
  }

  function create(file, opts) {
    opts = opts || {};
    var isImage = /^image\//.test(file.type || '') || opts.image;
    var url = opts.url || (isImage && typeof URL !== 'undefined' && file instanceof Blob ? URL.createObjectURL(file) : '');
    var li = document.createElement('li');
    li.className = 'yk21w-attachment';
    li.setAttribute('data-state', opts.state || 'uploading');
    li.innerHTML =
      '<span class="yk21w-attachment-media">' + (url ? '<img alt="" src="' + url + '">' : yk21w.icon(isImage ? 'image' : 'file')) + '</span>' +
      '<div class="yk21w-attachment-body"><span class="yk21w-attachment-name"></span>' +
      '<span class="yk21w-attachment-meta"><span>' + size(file.size || 0) + '</span><span data-role="status">' + kind(file) + '</span></span>' +
      '<progress class="yk21w-progress" max="100" value="0" aria-label="Upload progress"></progress></div>' +
      '<div class="yk21w-attachment-actions">' +
      yk21w.iconButton('refresh', 'Retry upload', 'yk21w-button-tertiary', 'data-yk21w-attachment-action="retry"') +
      yk21w.iconButton('trash', 'Remove file', 'yk21w-button-tertiary', 'data-yk21w-attachment-action="remove"') +
      '</div>';
    li.querySelector('.yk21w-attachment-name').textContent = file.name;
    li._yk21wFile = file;
    if (opts.state === 'failed' && opts.message) fail(li, opts.message);
    return li;
  }
  function progress(li, pct) {
    li.setAttribute('data-state', 'uploading');
    li.querySelector('progress').value = pct;
    li.querySelector('[data-role="status"]').textContent = Math.round(pct) + '%';
  }
  function done(li) {
    li.setAttribute('data-state', 'done');
    li.querySelector('[data-role="status"]').textContent = kind(li._yk21wFile || { name: '' });
  }
  function fail(li, message) {
    li.setAttribute('data-state', 'failed');
    li.querySelector('[data-role="status"]').textContent = message || 'Upload failed';
  }

  yk21w.attachment = { create: create, progress: progress, done: done, fail: fail, size: size };

  function handle(zone, fileList) {
    var input = zone.querySelector('input[type="file"]');
    var max = parseInt(zone.getAttribute('data-max-size'), 10);
    var files = [];
    var rejected = [];
    Array.prototype.forEach.call(fileList, function (f) {
      if (!accepts(input, f)) rejected.push({ file: f, reason: 'This file type is not accepted' });
      else if (max && f.size > max) rejected.push({ file: f, reason: 'Larger than ' + size(max) });
      else files.push(f);
    });
    if (!input.multiple && files.length > 1) files = files.slice(0, 1);
    var list = document.getElementById(zone.getAttribute('data-yk21w-upload-list'));
    var items = [];
    if (list) {
      if (!input.multiple) list.innerHTML = '';
      files.forEach(function (f) { var li = create(f); list.appendChild(li); items.push(li); });
      rejected.forEach(function (r) { list.appendChild(create(r.file, { state: 'failed', message: r.reason })); });
    }
    zone.dispatchEvent(new CustomEvent('yk21w-files', { bubbles: true, detail: { files: files, rejected: rejected, items: items } }));
    input.value = '';
  }

  yk21w.register('upload', function () {
    if (bound) return;
    bound = true;

    ['dragenter', 'dragover'].forEach(function (type) {
      document.addEventListener(type, function (e) {
        var zone = e.target.closest && e.target.closest('[data-yk21w-dropzone]');
        if (!zone || zone.querySelector('input:disabled')) return;
        e.preventDefault();
        zone.setAttribute('data-dragover', '');
      });
    });
    document.addEventListener('dragleave', function (e) {
      var zone = e.target.closest && e.target.closest('[data-yk21w-dropzone]');
      if (zone && !zone.contains(e.relatedTarget)) zone.removeAttribute('data-dragover');
    });
    document.addEventListener('drop', function (e) {
      var zone = e.target.closest && e.target.closest('[data-yk21w-dropzone]');
      if (!zone) return;
      e.preventDefault();
      zone.removeAttribute('data-dragover');
      if (!zone.querySelector('input:disabled')) handle(zone, e.dataTransfer.files);
    });
    document.addEventListener('change', function (e) {
      var zone = e.target.closest('[data-yk21w-dropzone]');
      if (zone && e.target.type === 'file') handle(zone, e.target.files);
    });

    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-yk21w-attachment-action]');
      if (!btn) return;
      var li = btn.closest('.yk21w-attachment');
      var action = btn.getAttribute('data-yk21w-attachment-action');
      var ev = new CustomEvent('yk21w-attachment-' + action, { bubbles: true, cancelable: true, detail: { item: li, file: li._yk21wFile } });
      var ok = li.dispatchEvent(ev);
      if (action === 'remove' && ok) li.remove();
    });
  });
})();
