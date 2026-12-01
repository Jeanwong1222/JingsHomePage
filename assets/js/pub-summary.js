// Publication summary chart for the Publications page.
// Reads every bibliography entry from the hidden #pub-src list (each entry carries a
// .pub-meta span written by _layouts/bib.html), counts them by category and author role,
// and draws one clover per 3 papers: solid leaf = first author, half leaf = co-first,
// outline leaf = co-author. Nothing here is hand-counted, so new papers appear automatically.
(function () {
  var box = document.getElementById('pub-stats');
  var src = document.getElementById('pub-src');
  if (!box || !src) return;

  var CATS = [
    { key: 'articles',    lbl: 'journal articles', c: '#e0607e' },
    { key: 'manuscripts', lbl: 'manuscripts',      c: '#8466d6' },
    { key: 'chapters',    lbl: 'book chapters',    c: '#2a9d78' },
    { key: 'talks',       lbl: 'conference talks', c: '#e0871c' }
  ];
  var ROLE = { f: 'first author', h: 'co-first author', c: 'co-author' };
  var ORDER = { f: 0, h: 1, c: 2 };
  // One heart-shaped leaflet pointing up from the clover centre (12,12) in a 24x24 box.
  var LEAF = 'M12 12C10.4 10.5 6.9 9.2 6.4 6.3 6.1 4.4 7.6 2.9 9.3 3.2c1.2.2 2.2 1.1 2.7 2.3.5-1.2 1.5-2.1 2.7-2.3 1.7-.3 3.2 1.2 2.9 3.1-.5 2.9-4 4.2-5.6 5.7z';
  var uid = 0;

  function esc(t) { return t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }

  function leaf(role, color, angle, tip) {
    var id = 'pubclip' + (uid++);
    var half = role === 'h'
      ? '<clipPath id="' + id + '"><rect x="0" y="0" width="12" height="24"/></clipPath>' +
        '<path d="' + LEAF + '" fill="' + color + '" clip-path="url(#' + id + ')"/>'
      : '';
    // rotation sits on the outer <g>; the inner .lf only carries the hover scale
    return '<g transform="rotate(' + angle + ' 12 12)"><g class="lf"' + (tip ? ' data-t="' + esc(tip) + '"' : '') + '>' +
      '<path d="' + LEAF + '" fill="' + (role === 'f' ? color : '#fff') + '" stroke="' + color +
      '" stroke-width="1.1" stroke-linejoin="round"/>' + half + '</g></g>';
  }

  function clover(items, color) {
    var stem = '<path d="M12.6 13.2c.9 3.4 2.6 6.4 5 8.6" fill="none" stroke="' + color +
      '" stroke-opacity=".55" stroke-width="1.2" stroke-linecap="round"/>';
    var angles = [0, -118, 118];
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + stem + items.map(function (it, i) {
      return leaf(it.role, color, angles[i], it.title + ' · ' + ROLE[it.role]);
    }).join('') + '</svg>';
  }

  var groups = { articles: [], manuscripts: [], chapters: [], talks: [] };
  src.querySelectorAll('li').forEach(function (li) {
    var m = li.querySelector('.pub-meta');
    if (!m) return;
    var t = m.dataset.type, cat = null;
    if (t === 'article') cat = m.dataset.manuscript === 'true' ? 'manuscripts' : 'articles';
    else if (t === 'incollection') cat = 'chapters';
    else if (t === 'inproceedings') cat = 'talks';
    if (!cat) return;
    var title = (li.querySelector('.title') || {}).textContent || '';
    var venue = (li.querySelector('.periodical') || {}).textContent || '';
    venue = venue.replace(/\[HTML\]/g, '').replace(/\s+/g, ' ').trim();
    groups[cat].push({ role: m.dataset.role || 'c', title: title.trim() + (venue ? ' (' + venue + ')' : '') });
  });
  src.remove();  // drop the hidden duplicate list (and its duplicate element ids)

  CATS.forEach(function (cat) {
    var items = groups[cat.key].sort(function (a, b) { return ORDER[a.role] - ORDER[b.role]; });
    if (!items.length) return;
    var html = '';
    for (var i = 0; i < items.length; i += 3) html += clover(items.slice(i, i + 3), cat.c);
    var nf = items.filter(function (x) { return x.role === 'f'; }).length;
    var nh = items.filter(function (x) { return x.role === 'h'; }).length;
    var parts = [];
    if (nf) parts.push(nf + ' as first author');
    if (nh) parts.push(nh + ' co-first');
    var el = document.createElement('div');
    el.className = 'stat';
    el.style.setProperty('--c', cat.c);
    el.setAttribute('aria-label', items.length + ' ' + cat.lbl + (parts.length ? ', ' + parts.join(', ') : ''));
    el.innerHTML = '<div class="num">' + items.length + '</div><div class="lbl">' + cat.lbl + '</div>' +
      '<div class="clovers">' + html + '</div>' +
      '<div class="sub">' + (parts.length ? parts.join(' · ') : '&nbsp;') + '</div>';
    box.appendChild(el);
  });

  // legend icons
  var g = '#5f6368';
  ['f', 'h', 'c'].forEach(function (r) {
    var s = document.getElementById('pub-lg-' + r);
    if (s) s.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 24 24" aria-hidden="true">' + leaf(r, g, 0) + '</svg>');
  });

  // hover tooltip: paper title + role
  var tip = document.createElement('div');
  tip.className = 'pub-tip';
  document.body.appendChild(tip);
  box.addEventListener('mouseover', function (e) {
    var s = e.target.closest('[data-t]');
    if (!s) { tip.style.opacity = 0; return; }
    tip.textContent = s.getAttribute('data-t');
    tip.style.opacity = 1;
  });
  box.addEventListener('mousemove', function (e) {
    tip.style.left = Math.min(e.clientX + 12, window.innerWidth - 280) + 'px';
    tip.style.top = (e.clientY + 14) + 'px';
  });
  box.addEventListener('mouseleave', function () { tip.style.opacity = 0; });
})();
