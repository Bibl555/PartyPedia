/* PartyPedia application. No build step and no external libraries:
   the site works by opening index.html or by hosting the folder on GitHub Pages. */
(function () {
  'use strict';

  var D = window.PP_DATA;
  var T = I18N.t;
  var L = I18N.L;
  var app = document.getElementById('app');

  var TYPES = ['games', 'characters', 'boards', 'minigames', 'glossary', 'articles'];
  var COLOR = { games: 'blue', characters: 'red', boards: 'green', minigames: 'purple', glossary: 'gold', articles: 'orange' };
  var MG_TYPES = ['4p', '1v3', '2v2', 'battle', 'duel', 'item'];

  // ---------- check the content files and collect problems ----------
  var PROBLEMS = [];
  TYPES.forEach(function (type) {
    var file = 'data/' + type + '.js';
    if (!Array.isArray(D[type])) {
      PROBLEMS.push(file + ': ' + T('problems.unreadable'));
      D[type] = [];
      return;
    }
    var seen = {};
    D[type] = D[type].filter(function (e) {
      var name = e && ((type === 'games' || type === 'articles') ? e.title : type === 'glossary' ? L(e.term) : e.name);
      if (!e || !e.id || !name) { PROBLEMS.push(file + ': ' + T('problems.missing')); return false; }
      if (seen[e.id]) { PROBLEMS.push(file + ': ' + T('problems.duplicate', { id: e.id })); return false; }
      seen[e.id] = true;
      if (type === 'games') { e.platforms = e.platforms || []; e.highlights = e.highlights || []; }
      if (type === 'glossary') { e.see = e.see || []; }
      return true;
    });
  });
  D.boards.concat(D.minigames).forEach(function (e) {
    if (!D.games.some(function (g) { return g.id === e.game; })) {
      PROBLEMS.push(T('problems.game', { name: e.name, game: e.game }));
    }
  });
  D.minigames.forEach(function (e) {
    if (MG_TYPES.indexOf(e.type) === -1) PROBLEMS.push(T('problems.type', { name: e.name, type: e.type }));
  });
  TYPES.forEach(function (type) {
    if (type === 'articles') return;
    D[type].forEach(function (e) {
      if (e.article && !find('articles', e.article)) {
        PROBLEMS.push(T('problems.article', { name: titleOf(type, e), article: e.article }));
      }
    });
  });
  if (PROBLEMS.length) {
    var box = document.createElement('div');
    box.className = 'problems';
    box.setAttribute('role', 'alert');
    box.innerHTML = '<strong>' + esc(T('problems.title')) + '</strong><ul>' +
      PROBLEMS.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul>';
    app.parentNode.insertBefore(box, app);
  }

  // ---------- helpers ----------
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function find(type, id) { return D[type].filter(function (e) { return e.id === id; })[0]; }
  function gameTitle(id) { var g = find('games', id); return g ? g.title : id; }
  function titleOf(type, e) {
    if (type === 'games' || type === 'articles') return e.title;
    if (type === 'glossary') return L(e.term);
    return e.name;
  }
  function subOf(type, e) {
    switch (type) {
      case 'games': return [e.year, e.platforms.join(', ')].filter(Boolean).join(', ');
      case 'characters': return e.species || '';
      case 'boards': return [gameTitle(e.game), e.theme].filter(Boolean).join(', ');
      case 'minigames': return [gameTitle(e.game), e.type ? T('mgtype.' + e.type) : ''].filter(Boolean).join(', ');
      case 'articles': case 'glossary': var d = L(type === 'articles' ? e.summary : e.definition); return d.length > 90 ? d.slice(0, 87).replace(/\s+\S*$/, '') + '…' : d;
    }
    return '';
  }
  function href(type, id) { return '#/' + type + '/' + encodeURIComponent(id); }
  function card(type, e) {
    return '<a class="card c-' + COLOR[type] + '" href="' + href(type, e.id) + '">' +
      '<span class="kind">' + esc(T('kind.' + type)) + '</span>' +
      '<strong>' + esc(titleOf(type, e)) + '</strong>' +
      '<span class="sub">' + esc(subOf(type, e)) + '</span></a>';
  }
  function byTitle(type) {
    return function (a, b) { return titleOf(type, a).localeCompare(titleOf(type, b), I18N.lang); };
  }
  function unique(arr) { return arr.filter(function (v, i) { return arr.indexOf(v) === i; }); }

  // ---------- favorites (saved in this browser only) ----------
  function getFavs() { try { return JSON.parse(localStorage.getItem('pp.fav')) || []; } catch (e) { return []; } }
  function setFavs(list) { try { localStorage.setItem('pp.fav', JSON.stringify(list)); } catch (e) {} }
  function isFav(key) { return getFavs().indexOf(key) !== -1; }
  function toggleFav(key) {
    var f = getFavs(); var i = f.indexOf(key);
    if (i === -1) f.push(key); else f.splice(i, 1);
    setFavs(f);
  }

  // ---------- search ----------
  function textOf(type, e) {
    var parts = [titleOf(type, e)];
    if (type === 'games') parts.push(L(e.summary), e.platforms.join(' '), e.developer, e.highlights.map(L).join(' '), e.year);
    if (type === 'characters') parts.push(e.species, L(e.description));
    if (type === 'boards') parts.push(gameTitle(e.game), e.theme, L(e.description));
    if (type === 'minigames') parts.push(gameTitle(e.game), L(e.description), e.type ? T('mgtype.' + e.type) : '');
    if (type === 'glossary') parts.push(L(e.definition));
    if (type === 'articles') parts.push(L(e.summary), articleText[e.id]);
    else if (e.article) parts.push(articleText[e.article]);
    return parts.join(' ').toLowerCase();
  }
  function search(query) {
    var tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return [];
    var out = [];
    TYPES.forEach(function (type) {
      D[type].forEach(function (e) {
        var title = titleOf(type, e).toLowerCase();
        var text = textOf(type, e);
        var score = 0;
        var ok = tokens.every(function (tok) {
          if (title.indexOf(tok) === 0) { score += 10; return true; }
          if (title.indexOf(tok) !== -1) { score += 6; return true; }
          if (text.indexOf(tok) !== -1) { score += 2; return true; }
          return false;
        });
        if (ok) out.push({ type: type, entry: e, score: score });
      });
    });
    out.sort(function (a, b) { return b.score - a.score || titleOf(a.type, a.entry).localeCompare(titleOf(b.type, b.entry)); });
    return out;
  }

  // ---------- list page configuration ----------
  var LIST = {
    games: {
      sorts: ['yearAsc', 'yearDesc', 'title'],
      filters: [{ key: 'platform', label: 'filter.platform',
        values: function () { return unique([].concat.apply([], D.games.map(function (g) { return g.platforms; }))).sort().map(function (v) { return { value: v, label: v }; }); },
        match: function (e, v) { return e.platforms.indexOf(v) !== -1; } }]
    },
    characters: {
      filters: [{ key: 'species', label: 'filter.species',
        values: function () { return unique(D.characters.map(function (c) { return c.species; }).filter(Boolean)).sort().map(function (v) { return { value: v, label: v }; }); },
        match: function (e, v) { return e.species === v; } }]
    },
    boards: {
      filters: [{ key: 'game', label: 'filter.game',
        values: function () { return D.games.filter(function (g) { return D.boards.some(function (b) { return b.game === g.id; }); }).map(function (g) { return { value: g.id, label: g.title }; }); },
        match: function (e, v) { return e.game === v; } }]
    },
    minigames: {
      filters: [
        { key: 'game', label: 'filter.game',
          values: function () { return D.games.filter(function (g) { return D.minigames.some(function (m) { return m.game === g.id; }); }).map(function (g) { return { value: g.id, label: g.title }; }); },
          match: function (e, v) { return e.game === v; } },
        { key: 'type', label: 'filter.type',
          values: function () { return MG_TYPES.map(function (t) { return { value: t, label: T('mgtype.' + t) }; }); },
          match: function (e, v) { return e.type === v; } }
      ]
    },
    glossary: { filters: [] },
    articles: { filters: [] }
  };
  var listState = {};

  function renderList(type) {
    var cfg = LIST[type];
    var st = listState[type] = listState[type] || { q: '', f: {}, sort: cfg.sorts ? cfg.sorts[0] : null };
    var controls = '<label>' + esc(T('list.filter')) + '<input type="search" id="f-q" value="' + esc(st.q) + '" placeholder="' + esc(T('list.filterPlaceholder')) + '"></label>';
    cfg.filters.forEach(function (flt) {
      controls += '<label>' + esc(T(flt.label)) + '<select data-filter="' + flt.key + '"><option value="">' + esc(T('list.all')) + '</option>' +
        flt.values().map(function (o) { return '<option value="' + esc(o.value) + '"' + (st.f[flt.key] === o.value ? ' selected' : '') + '>' + esc(o.label) + '</option>'; }).join('') +
        '</select></label>';
    });
    if (cfg.sorts) {
      controls += '<label>' + esc(T('list.sort')) + '<select id="f-sort">' +
        cfg.sorts.map(function (s) { return '<option value="' + s + '"' + (st.sort === s ? ' selected' : '') + '>' + esc(T('sort.' + s)) + '</option>'; }).join('') + '</select></label>';
    }
    app.innerHTML =
      '<div class="page-head"><h1 tabindex="-1">' + esc(T('nav.' + type)) + '</h1><p>' + esc(T(type + '.intro')) + '</p></div>' +
      '<div class="toolbar">' + controls + '</div><p class="count" id="count" aria-live="polite"></p><div id="results"></div>';

    function update() {
      var items = D[type].filter(function (e) {
        if (st.q && textOf(type, e).indexOf(st.q.toLowerCase()) === -1) return false;
        return cfg.filters.every(function (flt) { return !st.f[flt.key] || flt.match(e, st.f[flt.key]); });
      });
      if (st.sort === 'yearAsc') items.sort(function (a, b) { return (a.year || 0) - (b.year || 0) || a.title.localeCompare(b.title); });
      else if (st.sort === 'yearDesc') items.sort(function (a, b) { return (b.year || 0) - (a.year || 0) || a.title.localeCompare(b.title); });
      else items.sort(byTitle(type));
      document.getElementById('count').textContent = T('list.count', { n: items.length, m: D[type].length });
      document.getElementById('results').innerHTML = items.length
        ? '<div class="grid">' + items.map(function (e) { return card(type, e); }).join('') + '</div>'
        : '<p class="empty">' + esc(T(D[type].length ? 'list.empty' : 'list.nothingYet')) + '</p>';
    }
    document.getElementById('f-q').addEventListener('input', function (ev) { st.q = ev.target.value; update(); });
    Array.prototype.forEach.call(app.querySelectorAll('[data-filter]'), function (sel) {
      sel.addEventListener('change', function () { st.f[sel.dataset.filter] = sel.value; update(); });
    });
    var sortSel = document.getElementById('f-sort');
    if (sortSel) sortSel.addEventListener('change', function () { st.sort = sortSel.value; update(); });
    update();
    setTitle(T('nav.' + type));
  }

  // ---------- articles (Markdown files in the folder "articles") ----------
  var articleText = {};
  var articleLoads = {};
  var preloadDone = false;

  function articleFile(a) { return a.file || ('articles/' + a.id + '.md'); }
  function loadArticle(a) {
    if (!articleLoads[a.id]) {
      articleLoads[a.id] = fetch(articleFile(a), { cache: 'no-cache' }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      }).then(function (text) { articleText[a.id] = text; return text; });
    }
    return articleLoads[a.id];
  }
  function articlesAvailable() { return D.articles.length > 0 && location.protocol !== 'file:' && typeof fetch === 'function'; }
  function preloadArticles() {
    if (!articlesAvailable()) { preloadDone = true; return Promise.resolve(); }
    return Promise.all(D.articles.map(function (a) { return loadArticle(a).catch(function () {}); })).then(function () { preloadDone = true; });
  }
  function watchMedia(el) {
    Array.prototype.forEach.call(el.querySelectorAll('img, audio, video'), function (m) {
      m.addEventListener('error', function () {
        var note = document.createElement('span');
        note.className = 'media-missing';
        note.textContent = T('article.missingMedia', { path: m.getAttribute('src') });
        m.replaceWith(note);
      });
    });
    Array.prototype.forEach.call(el.querySelectorAll('[data-scroll]'), function (b) {
      b.addEventListener('click', function () {
        var target = document.getElementById(b.dataset.scroll);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }
  function fillArticle(host, a) {
    if (location.protocol === 'file:' || typeof fetch !== 'function') {
      host.innerHTML = '<p class="empty">' + esc(T('article.local')) + '</p>';
      return;
    }
    host.innerHTML = '<p class="count">' + esc(T('article.loading')) + '</p>';
    loadArticle(a).then(function (md) {
      host.innerHTML = PPMarkdown.render(md, { toc: true, tocLabel: T('article.toc') });
      watchMedia(host);
    }).catch(function () {
      host.innerHTML = '<p class="empty">' + esc(T('article.notFound', { file: articleFile(a) })) + '</p>';
    });
  }
  function lead(v) { v = L(v); return v ? '<p class="lead">' + esc(v) + '</p>' : ''; }

  // ---------- detail pages ----------
  function para(v) { v = L(v); return v ? '<p>' + esc(v) + '</p>' : ''; }
  function facts(rows) {
    rows = rows.filter(function (r) { return r[1]; });
    if (!rows.length) return '';
    return '<dl class="facts">' + rows.map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl>';
  }
  function chips(type, list) {
    if (!list.length) return '<p>' + esc(T('detail.noneYet')) + '</p>';
    return '<ul class="chips">' + list.map(function (e) { return '<li><a href="' + href(type, e.id) + '">' + esc(titleOf(type, e)) + '</a></li>'; }).join('') + '</ul>';
  }
  function gameLink(id) { return '<a href="' + href('games', id) + '">' + esc(gameTitle(id)) + '</a>'; }

  function renderDetail(type, id) {
    var e = find(type, id);
    if (!e) return renderNotFound();
    var key = type + ':' + id;
    var body = '';

    if (type === 'games') {
      body += facts([[T('detail.released'), esc(e.year)], [T('detail.platforms'), esc(e.platforms.join(', '))], [T('detail.developer'), esc(e.developer)]]);
      body += para(e.summary);
      if (e.highlights.length) body += '<h2>' + esc(T('detail.highlights')) + '</h2><ul>' + e.highlights.map(function (h) { return '<li>' + esc(L(h)) + '</li>'; }).join('') + '</ul>';
      body += '<h2>' + esc(T('detail.boards')) + '</h2>' + chips('boards', D.boards.filter(function (b) { return b.game === id; }));
      body += '<h2>' + esc(T('detail.minigames')) + '</h2>' + chips('minigames', D.minigames.filter(function (m) { return m.game === id; }));
    } else if (type === 'characters') {
      body += facts([[T('detail.species'), esc(e.species)]]) + para(e.description);
    } else if (type === 'boards') {
      body += facts([[T('detail.game'), gameLink(e.game)], [T('detail.theme'), esc(e.theme)]]) + para(e.description);
    } else if (type === 'minigames') {
      body += facts([[T('detail.game'), gameLink(e.game)], [T('detail.type'), e.type ? esc(T('mgtype.' + e.type)) : '']]) + para(e.description);
    } else if (type === 'glossary') {
      body += para(e.definition);
      var see = (e.see || []).map(function (sid) { return find('glossary', sid); }).filter(Boolean);
      if (see.length) body += '<h2>' + esc(T('detail.seeAlso')) + '</h2>' + chips('glossary', see);
    } else if (type === 'articles') {
      body += lead(e.summary) + '<div class="article" id="article-body"></div>';
    }
    var art = (type !== 'articles' && e.article) ? find('articles', e.article) : null;
    if (art) body += '<h2>' + esc(T('article.heading')) + '</h2><div class="article" id="article-body"></div>';

    var pager = '';
    if (type === 'games') {
      var ordered = D.games.slice().sort(function (a, b) { return (a.year || 0) - (b.year || 0); });
      var i = ordered.indexOf(e);
      pager = '<div class="pager">' +
        (i > 0 ? '<a href="' + href('games', ordered[i - 1].id) + '">&larr; ' + esc(T('detail.prev')) + ': ' + esc(ordered[i - 1].title) + '</a>' : '<span></span>') +
        (i < ordered.length - 1 ? '<a href="' + href('games', ordered[i + 1].id) + '">' + esc(T('detail.next')) + ': ' + esc(ordered[i + 1].title) + ' &rarr;</a>' : '<span></span>') + '</div>';
    }

    var fav = isFav(key);
    app.innerHTML =
      '<p class="crumb"><a href="#/' + type + '">&larr; ' + esc(T('detail.back', { list: T('nav.' + type) })) + '</a></p>' +
      '<article class="detail c-' + COLOR[type] + '">' +
      '<div class="detail-head"><div><span class="kind">' + esc(T('kind.' + type)) + '</span><h1 tabindex="-1">' + esc(titleOf(type, e)) + '</h1></div>' +
      '<button class="fav" type="button" aria-pressed="' + fav + '" id="fav-btn">' + esc(T(fav ? 'fav.remove' : 'fav.add')) + '</button></div>' +
      body + '<p class="note">' + esc(T('detail.dataNote')) + '</p></article>' + pager;

    var host = document.getElementById('article-body');
    var artSrc = type === 'articles' ? e : art;
    if (host && artSrc) fillArticle(host, artSrc);

    var btn = document.getElementById('fav-btn');
    btn.addEventListener('click', function () {
      toggleFav(key);
      var now = isFav(key);
      btn.setAttribute('aria-pressed', now);
      btn.textContent = T(now ? 'fav.remove' : 'fav.add');
    });
    setTitle(titleOf(type, e));
  }

  // ---------- other pages ----------
  function renderHome() {
    var steps = [['games', 'blue'], ['characters', 'red'], ['boards', 'green'], ['minigames', 'purple'], ['glossary', 'gold'], ['articles', 'orange']];
    var path = steps.map(function (s) {
      return '<li><a href="#/' + s[0] + '"><span class="space ' + s[1] + '" aria-hidden="true">' + D[s[0]].length + '</span>' +
        '<span class="label">' + esc(T('nav.' + s[0])) + '</span><span class="sub">' + esc(T('home.entries', { n: D[s[0]].length })) + '</span></a></li>';
    }).join('');
    var g = D.games.length ? D.games[Math.floor(Math.random() * D.games.length)] : null;
    var total = TYPES.reduce(function (n, t) { return n + D[t].length; }, 0);
    app.innerHTML =
      '<section class="hero"><h1 tabindex="-1">PartyPedia</h1><p class="lead">' + esc(T('home.lead')) + '</p>' +
      '<div class="hero-actions">' + (total ? '<button class="btn" type="button" id="random-btn">' + esc(T('home.random')) + '</button>' : '') +
      '<a class="btn ghost" href="#/timeline">' + esc(T('home.timeline')) + '</a></div>' +
      '<ol class="path">' + path + '</ol></section>' +
      (g ? '<section class="section"><h2>' + esc(T('home.spotlight')) + '</h2><div class="spotlight">' +
      '<div><h3>' + esc(g.title) + '</h3>' + para(g.summary) + '</div>' +
      '<p><a href="' + href('games', g.id) + '">' + esc(T('home.open')) + ' &rarr;</a></p></div></section>' : '') +
      '<p class="note">' + esc(T('search.hint')) + '</p>';
    var rb = document.getElementById('random-btn');
    if (rb) rb.addEventListener('click', randomEntry);
    setTitle('');
  }

  function randomEntry() {
    var types = TYPES.filter(function (t) { return D[t].length; });
    if (!types.length) return;
    var type = types[Math.floor(Math.random() * types.length)];
    var list = D[type];
    location.hash = href(type, list[Math.floor(Math.random() * list.length)].id);
  }

  function renderSearch(q) {
    var input = document.getElementById('search-input');
    if (input.value.trim() !== q.trim()) input.value = q;
    var html = '<div class="page-head"><h1 tabindex="-1">' + esc(T('search.title')) + '</h1></div>';
    if (!q.trim()) {
      html += '<p class="empty">' + esc(T('search.start')) + '</p>';
    } else {
      var res = search(q);
      if (!res.length) html += '<p class="empty">' + esc(T('search.none', { q: q })) + '</p>';
      else html += '<p class="count" aria-live="polite">' + esc(res.length === 1 ? T('search.one', { q: q }) : T('search.results', { n: res.length, q: q })) + '</p>' +
        '<div class="grid">' + res.map(function (r) { return card(r.type, r.entry); }).join('') + '</div>';
    }
    app.innerHTML = html;
    setTitle(T('search.title'));
    if (q.trim() && !preloadDone && articlesAvailable()) {
      preloadArticles().then(function () {
        if (location.hash.indexOf('#/search/') === 0) renderSearch(decodeURIComponent(location.hash.slice(9)));
      });
    }
  }

  function renderTimeline() {
    var years = unique(D.games.map(function (g) { return g.year; }).filter(Boolean)).sort(function (a, b) { return a - b; });
    app.innerHTML = '<div class="page-head"><h1 tabindex="-1">' + esc(T('nav.timeline')) + '</h1><p>' + esc(T('timeline.intro')) + '</p></div><ol class="timeline">' +
      years.map(function (y) {
        return '<li><span class="year">' + y + '</span><ul>' + D.games.filter(function (g) { return g.year === y; }).map(function (g) {
          return '<li><a href="' + href('games', g.id) + '">' + esc(g.title) + '</a> (' + esc(g.platforms.join(', ')) + ')</li>';
        }).join('') + '</ul></li>';
      }).join('') + '</ol>' + (years.length ? '' : '<p class="empty">' + esc(T('list.nothingYet')) + '</p>');
    setTitle(T('nav.timeline'));
  }

  function renderFavorites() {
    var items = getFavs().map(function (k) {
      var p = k.split(':'); var e = D[p[0]] && find(p[0], p.slice(1).join(':'));
      return e ? { type: p[0], entry: e } : null;
    }).filter(Boolean);
    app.innerHTML = '<div class="page-head"><h1 tabindex="-1">' + esc(T('nav.favorites')) + '</h1><p>' + esc(T('favorites.intro')) + '</p></div>' +
      (items.length ? '<div class="grid">' + items.map(function (r) { return card(r.type, r.entry); }).join('') + '</div>'
        : '<p class="empty">' + esc(T('favorites.empty')) + '</p>');
    setTitle(T('nav.favorites'));
  }

  function renderAbout() {
    app.innerHTML = '<div class="page-head"><h1 tabindex="-1">' + esc(T('about.title')) + '</h1></div>' +
      '<p>' + esc(T('about.p1')) + '</p><p>' + esc(T('about.p2')) + '</p>' +
      '<h2>' + esc(T('about.h.help')) + '</h2><p>' + esc(T('about.p3')) + '</p>' +
      '<h2>' + esc(T('about.h.lang')) + '</h2><p>' + esc(T('about.p4')) + '</p>' +
      '<h2>' + esc(T('about.h.legal')) + '</h2><p>' + esc(T('about.p5')) + '</p>';
    setTitle(T('nav.about'));
  }

  function renderNotFound() {
    app.innerHTML = '<div class="page-head"><h1 tabindex="-1">' + esc(T('notfound.title')) + '</h1></div><p>' + esc(T('notfound.text')) +
      '</p><p><a class="btn" href="#/">' + esc(T('notfound.home')) + '</a></p>';
    setTitle(T('notfound.title'));
  }

  function setTitle(t) { document.title = (t ? t + ' – ' : '') + 'PartyPedia'; }

  // ---------- router ----------
  function route() {
    var parts = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
    var page = parts[0] || '';
    var isSearch = page === 'search';

    if (page === '') renderHome();
    else if (isSearch) renderSearch(parts.slice(1).join('/'));
    else if (TYPES.indexOf(page) !== -1 && parts[1]) renderDetail(page, parts.slice(1).join('/'));
    else if (TYPES.indexOf(page) !== -1) renderList(page);
    else if (page === 'timeline') renderTimeline();
    else if (page === 'favorites') renderFavorites();
    else if (page === 'about') renderAbout();
    else renderNotFound();

    Array.prototype.forEach.call(document.querySelectorAll('[data-nav]'), function (a) {
      if (a.dataset.nav === page) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (!isSearch) {
      window.scrollTo(0, 0);
      var h = app.querySelector('h1');
      if (h) h.focus({ preventScroll: true });
    }
  }

  // ---------- static interface text, theme, language ----------
  function applyStaticText() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) { el.textContent = T(el.dataset.i18n); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-placeholder]'), function (el) { el.placeholder = T(el.dataset.i18nPlaceholder); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-title]'), function (el) { el.title = T(el.dataset.i18nTitle); });
    var langs = I18N.enabled();
    var wrap = document.getElementById('lang-wrap');
    var sel = document.getElementById('lang-select');
    wrap.hidden = langs.length < 2;
    sel.innerHTML = langs.map(function (c) { return '<option value="' + c + '"' + (c === I18N.lang ? ' selected' : '') + '>' + esc(I18N.languages[c].label) + '</option>'; }).join('');
  }

  document.getElementById('lang-select').addEventListener('change', function (ev) { I18N.setLang(ev.target.value); });
  document.addEventListener('langchange', function () { applyStaticText(); route(); });

  document.getElementById('theme-btn').addEventListener('click', function () {
    var root = document.documentElement;
    var dark = root.dataset.theme ? root.dataset.theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('pp.theme', root.dataset.theme); } catch (e) {}
  });

  var searchInput = document.getElementById('search-input');
  var searchTimer;
  document.getElementById('search-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    location.hash = '#/search/' + encodeURIComponent(searchInput.value.trim());
  });
  searchInput.addEventListener('input', function () {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () { location.hash = '#/search/' + encodeURIComponent(searchInput.value.trim()); }, 200);
  });
  document.addEventListener('keydown', function (ev) {
    var tag = (ev.target.tagName || '').toLowerCase();
    if (ev.key === '/' && tag !== 'input' && tag !== 'textarea' && tag !== 'select') { ev.preventDefault(); searchInput.focus(); searchInput.select(); }
    if (ev.key === 'Escape' && ev.target === searchInput) { searchInput.blur(); }
  });

  window.addEventListener('hashchange', route);
  applyStaticText();
  route();
})();
