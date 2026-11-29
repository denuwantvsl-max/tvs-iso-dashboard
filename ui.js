/*
 * Shared behaviour for the TVS ISO Dashboard (every page, in <head> after evidence.js):
 * projector/print mode, the search box (Ctrl K), and the visual blocks that pages ask for with an empty element:
 *   #ui-readiness  #ui-actions  #ui-expiring  (Overview)      #ui-timeline  #ui-iosh  (Statutory)
 *   #ui-clausemap  #ui-suppliers  (Clause page)                #ui-ncrline  (NCR page)
 * All data comes from evidence.js. Text is English; i18n.js swaps any line that is in its DICT.
 */
(function () {
  var root = document.documentElement;
  var THEME = 'isoTheme';
  if (localStorage.getItem(THEME) === 'proj') root.classList.add('proj');

  var E = window.ISO_EVIDENCE || { clauses: [], items: [], actions: [], expiries: [], groups: {}, iosh: [], ncrEvents: [] };
  var DAY = 864e5;
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function day(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function today() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  function fmt(d) { return ('0' + d.getDate()).slice(-2) + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear(); }
  function daysTo(s) { return Math.round((day(s) - today()) / DAY); }
  function ext(u) { return /^https?:/.test(u || ''); }
  function link(u) { return u ? ' href="' + esc(u) + '"' + (ext(u) ? ' target="_blank" rel="noopener"' : '') : ''; }
  var FT = { pdf: 'PDF', word: 'DOC', excel: 'XLS', folder: 'DIR', page: 'PAGE' };
  function ft(t) { return '<span class="ui-ft ' + (t || 'page') + '">' + (FT[t] || 'PAGE') + '</span>'; }
  var ST = { ok: ['ok', 'On file'], pending: ['pending', 'Pending'], missing: ['missing', 'Missing'] };
  function pill(s) { var x = ST[s] || ['grey', s]; return '<span class="ui-pill ' + x[0] + '">' + x[1] + '</span>'; }

  // ---------- evidence maths ----------
  function itemsOf(c) { return E.items.filter(function (i) { return i.c === c; }); }
  function clauseStatus(c) {
    if (c.na) return 'na';
    var it = itemsOf(c.id);
    if (!it.some(function (i) { return i.s === 'ok'; })) return 'none';
    return it.every(function (i) { return i.s === 'ok'; }) ? 'ok' : 'pending';
  }
  function groupScore(g) {
    var ids = E.clauses.filter(function (c) { return c.group === g && !c.na; }).map(function (c) { return c.id; });
    var it = E.items.filter(function (i) { return ids.indexOf(i.c) >= 0; });
    var ok = it.filter(function (i) { return i.s === 'ok'; }).length;
    return { ok: ok, all: it.length, pct: it.length ? Math.round(ok / it.length * 100) : 0 };
  }

  // ---------- projector mode + top bar ----------
  function setProj(on) {
    root.classList.toggle('proj', on);
    localStorage.setItem(THEME, on ? 'proj' : 'dark');
    var b = document.getElementById('uiProj');
    if (b) b.querySelector('.lbl').textContent = on ? 'Dark mode' : 'Projector mode';
  }
  var wasProj = false;
  window.addEventListener('beforeprint', function () { wasProj = root.classList.contains('proj'); root.classList.add('proj'); });
  window.addEventListener('afterprint', function () { if (!wasProj) root.classList.remove('proj'); });

  function topbar() {
    var pill = document.querySelector('.topbar .pill');
    if (!pill) return;
    var bar = el('div', 'ui-tb');
    var s = el('button', 'ui-btn', '🔎 <span class="lbl ui-hide-sm">Search</span> <kbd class="ui-hide-sm">Ctrl K</kbd>');
    s.type = 'button'; s.title = 'Search every document on the dashboard'; s.onclick = openSearch;
    var p = el('button', 'ui-btn', '◐ <span class="lbl">' + (root.classList.contains('proj') ? 'Dark mode' : 'Projector mode') + '</span>');
    p.type = 'button'; p.id = 'uiProj'; p.title = 'Light colours for a projector screen or printing';
    p.onclick = function () { setProj(!root.classList.contains('proj')); };
    bar.appendChild(s); bar.appendChild(p);
    var holder = pill.parentNode;
    if (holder.classList.contains('topbar')) { holder.insertBefore(bar, pill); bar.appendChild(pill); }
    else holder.insertBefore(bar, holder.firstChild);
  }

  // ---------- search ----------
  var PAGES = [['index.html', 'Overview'], ['statutory-certificates.html', 'Statutory Certificates'], ['factory-engineer-certifications.html', 'Factory Engineer Certs'],
    ['ncr-register.html', 'NCR Register'], ['mrm.html', 'MRM Records'], ['calibration.html', 'Calibration'], ['clauses.html', 'Clause 4-9 QMS'],
    ['audit-history.html', 'Audit History'], ['department-objectives.html', 'Department Objectives']];
  var idx = null, sel = 0, shown = [];
  function guessType(u, label) {
    if (/folders\//.test(u)) return 'folder';
    if (!ext(u)) return 'page';
    if (/\bword\b|\.docx?\b|\bdoc\b/i.test(label)) return 'word';
    if (/excel|xlsx?|evaluation/i.test(label)) return 'excel';
    return 'pdf';
  }
  function buildIndex(done) {
    if (idx) return done();
    var list = [], seen = {};
    function add(o) { var k = (o.u || '') + '|' + o.t; if (seen[k]) return; seen[k] = 1; list.push(o); }
    PAGES.forEach(function (p) { add({ t: p[1], sub: 'Page', u: p[0], type: 'page' }); });
    E.clauses.forEach(function (c) { add({ t: 'Clause ' + c.id + ' — ' + c.title, sub: c.checks, u: 'clauses.html#c-' + c.id, type: 'page' }); });
    E.items.forEach(function (i) { add({ t: i.t, sub: 'Clause ' + i.c + (i.n ? ' · ' + i.n : '') + (i.s !== 'ok' ? ' · ' + (ST[i.s] || [0, i.s])[1] : ''), u: i.u || 'clauses.html#c-' + i.c, type: i.type }); });
    var cached = null;
    try { cached = JSON.parse(sessionStorage.getItem('uiIdx') || 'null'); } catch (e) {}
    function finish(rows) { rows.forEach(add); idx = list; done(); }
    if (cached && cached.at > Date.now() - 30 * 60e3) return finish(cached.rows);
    var rows = [], left = PAGES.length;
    PAGES.forEach(function (p) {
      fetch(p[0], { cache: 'no-cache' }).then(function (r) { return r.text(); }).then(function (h) {
        var doc = new DOMParser().parseFromString(h, 'text/html');
        var main = doc.querySelector('.content-pad') || doc.body;
        [].forEach.call(main.querySelectorAll('a[href]'), function (a) {
          var u = a.getAttribute('href'); if (!u || u.charAt(0) === '#') return;
          var nm = a.querySelector('.name'), meta = a.querySelector('.meta');
          var t = (nm ? nm.textContent : a.textContent).replace(/[↗]/g, '').replace(/\s+/g, ' ').trim();
          if (!t || t.length < 3) return;
          var card = a.closest('.cat-card'), ct = card && card.querySelector('.cat-title');
          var sub = [p[1], ct ? ct.textContent.replace(/\s+/g, ' ').trim() : '', meta ? meta.textContent.trim() : ''].filter(String).join(' · ');
          rows.push({ t: t.slice(0, 140), sub: sub, u: u, type: guessType(u, t + ' ' + sub) });
        });
      }).catch(function () {}).then(function () {
        if (--left) return;
        try { sessionStorage.setItem('uiIdx', JSON.stringify({ at: Date.now(), rows: rows })); } catch (e) {}
        finish(rows);
      });
    });
  }
  function hi(text, words) {
    var s = esc(text);
    words.forEach(function (w) { if (w.length > 1) s = s.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); });
    return s;
  }
  function runSearch() {
    var q = document.getElementById('uiQ').value.toLowerCase().trim(), box = document.getElementById('uiRes');
    var words = q.split(/\s+/).filter(String);
    if (!idx) { box.innerHTML = '<div class="ui-empty">Loading…</div>'; return; }
    shown = !words.length ? E.items.filter(function (i) { return i.s !== 'ok'; }).map(function (i) { return { t: i.t, sub: 'Clause ' + i.c + ' · ' + (i.n || 'Pending'), u: i.u || 'clauses.html#c-' + i.c, type: i.type }; })
      : idx.map(function (o) {
        var hay = (o.t + ' ' + o.sub).toLowerCase(), sc = 0;
        for (var i = 0; i < words.length; i++) { var p = hay.indexOf(words[i]); if (p < 0) return null; sc += (o.t.toLowerCase().indexOf(words[i]) >= 0 ? 3 : 1) + (p === 0 ? 1 : 0); }
        return { o: o, sc: sc };
      }).filter(Boolean).sort(function (a, b) { return b.sc - a.sc; }).slice(0, 40).map(function (x) { return x.o; });
    sel = 0;
    if (!shown.length) { box.innerHTML = '<div class="ui-empty">Nothing found. Try another word, or ask the ISO assistant.</div>'; return; }
    box.innerHTML = (words.length ? '' : '<div class="ui-empty" style="padding:12px 18px;text-align:left">Still open before the audit:</div>') +
      shown.map(function (o, i) { return '<a class="ui-res' + (i ? '' : ' sel') + '" data-i="' + i + '"' + link(o.u) + '>' + ft(o.type) + '<div class="tt">' + hi(o.t, words) + '<small>' + hi(o.sub || '', words) + '</small></div><span class="ui-pill grey">' + (FT[o.type] || 'PAGE') + '</span></a>'; }).join('');
  }
  function moveSel(d) {
    var rows = document.querySelectorAll('#uiRes .ui-res'); if (!rows.length) return;
    rows[sel] && rows[sel].classList.remove('sel');
    sel = (sel + d + rows.length) % rows.length;
    rows[sel].classList.add('sel'); rows[sel].scrollIntoView({ block: 'nearest' });
  }
  function openSearch() {
    var bg = document.getElementById('uiSearch');
    if (!bg) {
      bg = el('div', 'ui-search-bg', '<div class="ui-search" role="dialog" aria-label="Search"><div class="ui-search-in">🔎<input id="uiQ" type="text" autocomplete="off" placeholder="Search documents, clauses, certificates…"/><span class="ui-btn" id="uiQx">Esc</span></div><div class="ui-search-list" id="uiRes"></div><div class="ui-search-foot"><span>↑ ↓ to move · Enter to open · Esc to close</span><span>Searches every page and the evidence list</span></div></div>');
      bg.id = 'uiSearch';
      document.body.appendChild(bg);
      bg.addEventListener('mousedown', function (e) { if (e.target === bg) closeSearch(); });
      document.getElementById('uiQx').onclick = closeSearch;
      var q = document.getElementById('uiQ');
      q.addEventListener('input', runSearch);
      q.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') { e.preventDefault(); moveSel(1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); moveSel(-1); }
        else if (e.key === 'Enter') { var r = document.querySelectorAll('#uiRes .ui-res')[sel]; if (r) { r.click(); closeSearch(); } }
        else if (e.key === 'Escape') closeSearch();
      });
      document.getElementById('uiRes').addEventListener('click', function () { setTimeout(closeSearch, 50); });
    }
    bg.classList.add('open');
    var q2 = document.getElementById('uiQ'); q2.value = ''; q2.focus();
    runSearch(); buildIndex(runSearch);
  }
  function closeSearch() { var bg = document.getElementById('uiSearch'); if (bg) bg.classList.remove('open'); }
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); openSearch(); }
    else if (e.key === '/' && !/input|textarea/i.test((e.target.tagName || '')) && !e.target.isContentEditable) { e.preventDefault(); openSearch(); }
  });

  // ---------- Overview: readiness ----------
  function ring(pct, big, small) {
    var r = 70, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
    return '<svg width="190" height="190" viewBox="0 0 190 190" aria-hidden="true"><defs><linearGradient id="uiG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5ee6cf"/><stop offset="1" stop-color="#6fa3ff"/></linearGradient></defs>' +
      '<circle cx="95" cy="95" r="' + r + '" fill="none" stroke="currentColor" stroke-opacity=".1" stroke-width="14"/>' +
      '<circle cx="95" cy="95" r="' + r + '" fill="none" stroke="url(#uiG)" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 95 95)"/>' +
      '<text x="95" y="96" text-anchor="middle" class="ui-num" font-weight="800" font-size="42" fill="currentColor">' + big + '</text>' +
      '<text x="95" y="120" text-anchor="middle" font-weight="700" font-size="10.5" fill="currentColor" fill-opacity=".55" letter-spacing="1.4">' + small + '</text></svg>';
  }
  function readiness(box) {
    var all = 0, ok = 0, rows = '';
    Object.keys(E.groups).forEach(function (g) {
      var s = groupScore(+g); all += s.all; ok += s.ok;
      var col = s.pct === 100 ? 'ok' : (s.pct >= 60 ? 'pend' : 'bad');
      var first = E.clauses.filter(function (c) { return c.group === +g && clauseStatus(c) !== 'ok' && !c.na; })[0] || E.clauses.filter(function (c) { return c.group === +g; })[0];
      rows += '<a class="ui-cl" href="clauses.html#c-' + first.id + '"><div class="n"><span>' + g + '</span>' + E.groups[g] + '</div><div class="ui-bar"><i style="width:' + s.pct + '%;background:var(--' + (col === 'ok' ? 'teal' : col === 'pend' ? 'amber' : 'red') + ')"></i></div><div class="ui-pct c-' + col + '">' + s.pct + '%</div></a>';
    });
    var pct = all ? Math.round(ok / all * 100) : 0, a = E.audit, n = daysTo(a.date);
    box.innerHTML = '<div class="ui-hero"><div class="ui-card glass ui-ring">' + ring(pct, n >= 0 ? n : '✓', n >= 0 ? 'DAYS TO SA2' : 'AUDIT HELD') +
      '<div class="cap"><span>' + a.name + '</span> · <b>' + fmt(day(a.date)) + '</b> · <span>' + a.body + '</span><br/><span>Evidence on file:</span> <b>' + pct + '%</b> <span>(' + ok + ' / ' + all + ')</span></div>' +
      '<div class="btns"><a class="ui-btn solid big" href="clauses.html">🗺️ <span>Open the clause map</span></a><button type="button" class="ui-btn big" id="uiPrint">⎙ <span>Print summary</span></button></div></div>' +
      '<div class="ui-card glass"><div class="ui-h3"><span>Readiness by ISO clause</span><small>Click a clause to see its evidence</small></div>' + rows +
      '<div class="ui-legend"><span><i style="background:var(--teal)"></i>All evidence on file</span><span><i style="background:var(--amber)"></i>Something still pending</span><span class="r">Worked out from the evidence list</span></div></div></div>';
    var pb = document.getElementById('uiPrint'); if (pb) pb.onclick = function () { window.print(); };
  }
  function actions(box) {
    box.innerHTML = '<div class="ui-actions">' + E.actions.map(function (x) {
      var dl = x.due ? daysTo(x.due) : null;
      var st = dl !== null && dl < 0 ? 'late' : (/open|missing/i.test(x.s) ? 'missing' : 'pending');
      return '<a class="ui-act"' + link(x.u) + '><div class="top"><span class="ui-pill ' + st + '">' + esc(x.s) + '</span><span>Clause ' + x.c + '</span></div><div class="tt">' + esc(x.t) + '</div>' +
        '<div class="mt"><span>👤 ' + esc(x.o) + '</span>' + (x.due ? '<span>⏱ <span>Due</span> ' + fmt(day(x.due)) + '</span>' : '') + '</div></a>';
    }).join('') + '</div>';
  }
  function expiring(box) {
    var list = E.expiries.filter(function (x) { return x.to; }).sort(function (a, b) { return day(a.to) - day(b.to); }).slice(0, 4);
    box.innerHTML = '<div class="ui-strip">' + list.map(function (x) {
      var n = daysTo(x.to), c = n < 0 ? 'c-bad' : n < 120 ? 'c-pend' : 'c-ok';
      return '<a class="ui-ex glass"' + link(x.u) + '><div class="d ui-num ' + c + '">' + fmt(day(x.to)) + '</div><div class="l"><b>' + esc(x.t) + '</b><br/>' +
        (n < 0 ? '<span>Expired</span>' : '<span>in</span> ' + n + ' <span>days</span>') + (x.note ? '<br/><span>' + esc(x.note) + '</span>' : '') + '</div></a>';
    }).join('') + '</div>';
  }

  // ---------- Statutory: compliance timeline ----------
  function timeline(box) {
    var t0 = today(), ends = E.expiries.map(function (x) { return x.to ? day(x.to) : t0; });
    var start = new Date(t0.getFullYear(), t0.getMonth() - 3, 1);
    var last = new Date(Math.max.apply(null, ends.concat([day(E.audit.date)])));
    var end = new Date(last.getFullYear(), last.getMonth() + 2, 1);
    var span = end - start, X = function (d) { return Math.max(0, Math.min(100, (d - start) / span * 100)); };
    var months = '', m = new Date(start);
    while (m < end) { months += '<div>' + MON[m.getMonth()] + (m.getMonth() === 0 || +m === +start ? ' ' + String(m.getFullYear()).slice(2) : '') + '</div>'; m = new Date(m.getFullYear(), m.getMonth() + 1, 1); }
    var rows = E.expiries.map(function (x) {
      var a = X(x.from ? day(x.from) : start), b, cls, lab;
      if (x.to) { var n = daysTo(x.to); b = X(day(x.to)); cls = n < 0 ? 'late' : n < 120 ? 'soon' : 'ok'; lab = (n < 0 ? 'expired ' : 'to ') + fmt(day(x.to)); }
      else { b = 100; cls = 'pend'; lab = x.pending || 'pending'; }
      return '<div class="ui-tl-r"><div class="nm">' + esc(x.t) + '<small>' + esc(x.by || '') + '</small></div><div class="ui-track"><a class="ui-seg ' + cls + '"' + link(x.u) + ' style="left:' + a.toFixed(2) + '%;width:' + Math.max(1, b - a).toFixed(2) + '%" title="' + esc(x.t + ' — ' + lab) + '">' + lab + '</a></div></div>';
    }).join('');
    var tx = X(t0), ax = X(day(E.audit.date));
    box.innerHTML = '<div class="ui-tl"><div class="ui-tl-in"><div class="ui-tl-h"><div></div><div class="ui-months">' + months + '</div></div><div style="position:relative">' + rows +
      '<div style="position:absolute;left:250px;right:0;top:0;bottom:0;pointer-events:none"><div class="ui-vl" style="left:' + tx.toFixed(2) + '%;background:var(--blue)"><span style="background:var(--blue);color:#fff;right:4px">TODAY</span></div>' +
      '<div class="ui-vl" style="left:' + ax.toFixed(2) + '%;background:var(--amber)"><span style="background:var(--amber);color:#2a1a00;left:4px">SA2</span></div></div></div>' +
      '<div class="ui-legend" style="margin-top:38px"><span><i style="background:rgba(94,230,207,.5)"></i>Valid</span><span><i style="background:rgba(255,194,103,.55)"></i>Expires within 4 months</span><span><i style="background:rgba(255,122,122,.55)"></i>Expired</span><span><i style="background:repeating-linear-gradient(135deg,rgba(255,194,103,.2) 0 4px,rgba(255,194,103,.5) 4px 8px)"></i>Records pending</span><span class="r">Click a bar to open the document</span></div></div></div>';
  }
  function iosh(box) {
    box.innerHTML = '<div class="ui-meters">' + E.iosh.map(function (x) {
      var bad = x.kind === 'max' ? x.v > x.lim : x.kind === 'min' ? x.v < x.lim : true;
      var lp = x.lim / x.max * 100, vp = Math.min(98, x.v / x.max * 100), G = 'rgba(94,230,207,.38)', R = 'rgba(255,122,122,.42)', A = 'rgba(255,194,103,.42)';
      var bg = x.kind === 'max' ? 'linear-gradient(90deg,' + G + ' 0,' + G + ' ' + lp + '%,' + R + ' ' + lp + '%,' + R + ' 100%)'
        : x.kind === 'min' ? 'linear-gradient(90deg,' + R + ' 0,' + R + ' ' + lp + '%,' + G + ' ' + lp + '%,' + G + ' 100%)' : A;
      return '<div class="ui-meter"><div class="mh"><b>' + esc(x.t) + '</b><span class="' + (bad ? 'c-bad' : 'c-ok') + '">' + x.v + ' ' + x.unit + (x.kind === 'flag' ? '' : ' <span style="color:var(--text-low)">/ ' + (x.kind === 'min' ? 'min ' : 'limit ') + x.lim + '</span>') + '</span></div>' +
        '<div class="ui-mtr" style="background:' + bg + '"><div class="v" style="left:calc(' + vp.toFixed(1) + '% - 2px)"></div></div><div class="mc">' + (bad ? '⚠ ' : '✓ ') + esc(x.n) + '</div></div>';
    }).join('') + '</div><div class="ui-legend"><span><i style="background:rgba(94,230,207,.5)"></i>Within the limit</span><span><i style="background:rgba(255,122,122,.55)"></i>Outside the limit</span><span class="r">White mark = measured value</span></div>';
  }

  // ---------- Clause map ----------
  function clauseMap(box) {
    var STL = { ok: 'On file', pending: 'Pending', none: 'No evidence', na: 'Excluded' };
    var html = '<div class="ui-cmap"><div class="ui-card glass"><div class="ui-h3"><span>ISO 9001:2015 clause map</span><small>Pick a clause to see its evidence</small></div>';
    Object.keys(E.groups).forEach(function (g) {
      var s = groupScore(+g);
      html += '<div class="ui-cg"><div class="gt"><span>' + g + ' · <span>' + E.groups[g] + '</span></span><span class="ui-pill ' + (s.pct === 100 ? 'ok' : 'pending') + '">' + s.pct + '%</span></div><div class="ui-tiles">' +
        E.clauses.filter(function (c) { return c.group === +g; }).map(function (c) { var st = clauseStatus(c); return '<button type="button" class="ui-tile ' + st + '" data-c="' + c.id + '" title="' + esc(c.title) + '"><b>' + c.id + '</b>' + STL[st] + '</button>'; }).join('') + '</div></div>';
    });
    html += '<div class="ui-legend"><span><i style="background:rgba(94,230,207,.5)"></i>Evidence on file</span><span><i style="background:rgba(255,194,103,.55)"></i>Something pending</span><span><i style="background:rgba(255,122,122,.45)"></i>No evidence linked</span><span><i style="background:rgba(255,255,255,.15)"></i>Excluded from scope</span></div></div><div class="ui-card glass ui-drawer" id="uiDrawer"></div></div>';
    box.innerHTML = html;
    function show(id, scroll) {
      var c = E.clauses.filter(function (x) { return x.id === id; })[0]; if (!c) return;
      [].forEach.call(box.querySelectorAll('.ui-tile'), function (t) { t.classList.toggle('sel', t.getAttribute('data-c') === id); });
      var it = itemsOf(id), dr = document.getElementById('uiDrawer');
      dr.innerHTML = '<div class="dh">' + c.id + ' · <span>' + esc(c.title) + '</span></div><div class="ds"><b>What the auditor checks:</b> ' + esc(c.checks) + '</div>' +
        (c.na ? '<div class="ui-ev"><span class="ui-ft page">N/A</span><div class="tt">Not in the certified scope<small>See the scope on the Audit History page</small></div>' + pill('ok') + '</div>' : '') +
        it.map(function (i) { return '<a class="ui-ev"' + link(i.u) + '>' + ft(i.type) + '<div class="tt">' + esc(i.t) + (i.n ? '<small>' + esc(i.n) + '</small>' : '') + '</div>' + pill(i.s) + '</a>'; }).join('') +
        (!it.length && !c.na ? '<div class="ui-ev"><span class="ui-ft pdf">!</span><div class="tt">No evidence linked yet</div>' + pill('missing') + '</div>' : '') +
        '<div class="ui-ask" id="uiAsk">✨ <b>Ask the ISO assistant</b> <span>about clause</span> ' + c.id + '</div>';
      document.getElementById('uiAsk').onclick = function () {
        var b = document.getElementById('isoAiBtn'), inp = document.getElementById('isoAiInput');
        if (!b || !inp) return;
        if (!document.getElementById('isoAiPanel').classList.contains('open') && getComputedStyle(document.getElementById('isoAiPanel')).display === 'none') b.click();
        inp.value = 'What evidence do we have for ISO 9001 clause ' + c.id + ' (' + c.title + '), and what is still missing?'; inp.focus();
      };
      if (history.replaceState) history.replaceState(null, '', '#c-' + id);
      if (scroll && window.innerWidth < 1050) dr.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    box.addEventListener('click', function (e) { var t = e.target.closest('.ui-tile'); if (t) show(t.getAttribute('data-c'), true); });
    function fromHash() {
      var h = decodeURIComponent(location.hash || ''), m = h.match(/^#c-([\d.]+)$/);
      var first = E.clauses.filter(function (c) { return clauseStatus(c) === 'pending' || clauseStatus(c) === 'none'; })[0] || E.clauses[0];
      show(m ? m[1] : first.id, false);
      if (m) box.scrollIntoView({ block: 'start' });
    }
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }

  // ---------- Charts ----------
  function suppliers(box) {
    var tb = document.getElementById(box.getAttribute('data-table') || 'sup-table'); if (!tb) return;
    var rows = [].slice.call(tb.querySelectorAll('tr')).slice(1).map(function (tr) {
      var td = tr.querySelectorAll('td'); return td.length > 3 ? { n: td[0].textContent.trim(), ty: td[1].textContent.trim(), v: parseFloat(td[3].textContent) } : null;
    }).filter(function (r) { return r && !isNaN(r.v); }).sort(function (a, b) { return b.v - a.v; });
    var lo = 60, hiV = 92, X = function (v) { return (v - lo) / (hiV - lo) * 100; };
    function col(v) { return v > 85 ? 'var(--teal)' : v > 75 ? 'rgba(94,230,207,.62)' : v > 65 ? 'var(--amber)' : 'var(--red)'; }
    function grade(v) { return v > 85 ? 'A+' : v > 80 ? 'A' : v > 75 ? 'B' : v > 70 ? 'C' : v > 65 ? 'D' : '—'; }
    box.innerHTML = rows.map(function (r) {
      return '<div class="ui-sb" title="' + esc(r.n + ' · ' + r.ty + ' · ' + r.v + '% · ' + grade(r.v)) + '"><div class="n">' + esc(r.n) + '</div><div class="ui-sbar"><i style="width:' + X(r.v).toFixed(1) + '%;background:' + col(r.v) + '"></i><div class="ui-lim" style="left:' + X(65).toFixed(1) + '%"></div></div><div class="ui-pct" style="color:' + col(r.v) + '">' + r.v + '</div></div>';
    }).join('') + '<div class="ui-legend"><span><i style="background:var(--teal)"></i>A+ (above 85)</span><span><i style="background:rgba(94,230,207,.62)"></i>A / B (75–85)</span><span><i style="background:var(--amber)"></i>C / D (65–75)</span><span><i style="background:var(--red);width:3px"></i>65% approval limit</span></div>';
  }
  function ncrLine(box) {
    var ev = E.ncrEvents.slice().sort(function (a, b) { return day(a.d) - day(b.d); });
    var K = { ok: 'var(--teal)', raised: 'var(--amber)', audit: 'var(--blue)' };
    box.innerHTML = '<div class="ui-vt">' + ev.map(function (x) {
      var d = day(x.d);
      return '<div class="st"><div class="dot" style="border-color:' + K[x.k] + '"></div><div class="dt">' + MON[d.getMonth()] + ' ' + d.getFullYear() + '</div><b>' + esc(x.t) + '</b><span>' + esc(x.s) + '</span></div>';
    }).join('') + '</div><div class="ui-legend"><span><i style="background:var(--amber)"></i>Raised</span><span><i style="background:var(--teal)"></i>Closed</span><span><i style="background:var(--blue)"></i>Bureau Veritas audit</span></div>';
  }

  function start() {
    topbar();
    var R = { 'ui-readiness': readiness, 'ui-actions': actions, 'ui-expiring': expiring, 'ui-timeline': timeline, 'ui-iosh': iosh, 'ui-clausemap': clauseMap, 'ui-suppliers': suppliers, 'ui-ncrline': ncrLine };
    Object.keys(R).forEach(function (id) { var b = document.getElementById(id); if (b) { try { R[id](b); } catch (err) { b.innerHTML = ''; if (window.console) console.error(id, err); } } });
  }
  window.isoUi = { openSearch: openSearch, setProj: setProj, clauseStatus: clauseStatus, groupScore: groupScore };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
