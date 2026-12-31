// Local full-text search. Index the rendered curriculum, not a second copy of it.
(() => {
  'use strict';
  const weights = { id: 25, title: 22, basic: 8, advanced: 7, body: 7, related: 2, context: 1.5 };
  const stop = new Set('a an the and or to of in on for is are was were what how does do did can i you your with from by when why'.split(' '));
  const aliasGroups = [
    ['js', 'javascript'], ['ts', 'typescript'], ['kv', 'keyvalue'], ['repo', 'repos', 'repository', 'repositories'],
    ['db', 'dbs', 'database', 'databases'], ['vm', 'vms', 'virtualization', 'virtualisation'],
    ['fiber', 'fibre'], ['tokenization', 'tokenisation'], ['authorization', 'authorisation'],
    ['modeling', 'modelling'], ['behavior', 'behaviour'], ['authn', 'authentication'], ['authz', 'authorization'],
  ];
  const aliases = new Map();
  for (const group of aliasGroups) for (const value of group) {
    aliases.set(value, new Set([...(aliases.get(value) || []), ...group]));
  }
  const compact = text => String(text).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  function tokenize(text) {
    // Treat common technical compounds as one word and keep C++/C# distinct from C.
    const pattern = /\b(?:key[-\s]?value|wi[-\s]?fi|front[-\s]?end|back[-\s]?end|git[-\s]?hub|java[-\s]?script|type[-\s]?script|http(?:\/|[-\s])?[123](?:\.1)?)\b|[\p{L}\p{N}\p{M}]+(?:\+\+|#)?/giu;
    return [...String(text).matchAll(pattern)].map(m => {
      const word = m[0].normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[-/\s.]/g, '');
      return { word, start: m.index, end: m.index + m[0].length };
    }).filter(t => t.word);
  }
  const phrase = text => tokenize(text).map(t => t.word).join(' ');
  function singular(word) {
    if (word.length > 4 && word.endsWith('ies')) return word.slice(0, -3) + 'y';
    if (word.length > 4 && /(?:ches|shes|xes|zes|sses)$/.test(word)) return word.slice(0, -2);
    if (word.length > 3 && word.endsWith('s') && !/(?:ss|us|is)$/.test(word)) return word.slice(0, -1);
    return word;
  }
  // Optimal string alignment distance, including one adjacent transposition.
  function editDistance(a, b, limit) {
    if (Math.abs(a.length - b.length) > limit) return limit + 1;
    let prevPrev = null, prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const row = [i];
      for (let j = 1; j <= b.length; j++) {
        row[j] = Math.min(row[j - 1] + 1, prev[j] + 1, prev[j - 1] + Number(a[i - 1] !== b[j - 1]));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], prevPrev[j - 2] + 1);
      }
      if (Math.min(...row) > limit) return limit + 1;
      prevPrev = prev; prev = row;
    }
    return prev[b.length];
  }
  function quality(term, word, fuzzy) {
    if (term === word) return 1;
    if (aliases.get(term)?.has(word) || aliases.get(word)?.has(term)) return .92;
    if (singular(term) === singular(word)) return .89;
    if (term.length >= 2 && word.startsWith(term)) return .57 + .27 * Math.min(1, term.length / word.length);
    if (term.length >= 3 && word.includes(term)) return .40 + .18 * term.length / word.length;
    if (fuzzy && term.length >= 4 && word.length >= 3 && /^[\p{L}\p{N}]+$/u.test(term)) {
      const max = term.length >= 8 ? 2 : 1;
      const distance = editDistance(term, word, max);
      if (distance <= max) return distance === 1 ? .53 : .36;
    }
    return 0;
  }

  function createSearchIndex(entries) {
    const indexed = entries.map((entry, order) => ({ ...entry, order, fields: entry.fields.filter(field => field.text).map(field => ({ ...field, tokens: tokenize(field.text), normalized: phrase(field.text) })) }));
    const vocabulary = new Map();
    indexed.forEach((entry, i) => entry.fields.forEach((field, j) => {
      for (const word of new Set(field.tokens.map(t => t.word))) {
        if (!vocabulary.has(word)) vocabulary.set(word, []);
        vocabulary.get(word).push([i, j]);
      }
    }));
    function search(input) {
      const raw = phrase(input);
      if (!raw) return { results: [], fuzzy: false };
      const originals = [...new Set(raw.split(' '))];
      const meaningful = originals.filter(word => !stop.has(word));
      const terms = meaningful.length ? meaningful : originals;
      const fullId = compact(input.trim());
      function run(fuzzy) {
        const records = new Map();
        terms.forEach((term, ti) => {
          const termBest = new Map();
          for (const [word, postings] of vocabulary) {
            const q = quality(term, word, fuzzy);
            if (!q) continue;
            for (const [i, j] of postings) {
              const field = indexed[i].fields[j];
              const value = q * (weights[field.kind] || 5);
              if (!records.has(i)) records.set(i, { score: 0, terms: new Set(), fields: new Map() });
              const record = records.get(i);
              const detail = record.fields.get(j) || { terms: new Set(), words: new Set(), score: 0 };
              detail.terms.add(ti); detail.words.add(word); detail.score = Math.max(detail.score, value);
              record.fields.set(j, detail);
              termBest.set(i, Math.max(termBest.get(i) || 0, value));
            }
          }
          for (const [i, value] of termBest) { const record = records.get(i); record.score += value; record.terms.add(ti); }
        });
        const results = [];
        // Compact exact IDs (WEB02, J03, etc.) should work even if tokenized differently.
        indexed.forEach((entry, i) => {
          const exactId = /^(?:[a-z]+-\d{2}|j\d{2})$/i.test(entry.id) && compact(entry.id) === fullId;
          const record = records.get(i);
          if (!exactId && record?.terms.size !== terms.length) return;
          const title = entry.fields.find(field => field.kind === 'title')?.normalized || '';
          const titleMatch = title === raw ? 75 : title.startsWith(raw + ' ') ? 35 : (' ' + title + ' ').includes(' ' + raw + ' ') ? 22 : 0;
          const fields = record?.fields || new Map();
          let score = (record?.score || 0) + (entry.kind === 'concept' ? 5 : 0) + titleMatch + (exactId ? 150 : 0);
          const candidates = entry.fields.map((field, j) => ({ field, j, hit: fields.get(j) }));
          // Prefer the best explanatory excerpt, not an identifier or a repeated section title.
          const readable = candidates.filter(({ field }) => ['basic', 'advanced', 'body', 'related'].includes(field.kind));
          const ranked = readable.filter(c => c.hit).sort((a,b) => b.hit.terms.size - a.hit.terms.size || (b.field.kind !== 'related') - (a.field.kind !== 'related') || b.hit.score - a.hit.score || a.j - b.j);
          const excerpt = ranked[0] || readable.find(c => c.field.kind !== 'related') || readable[0];
          if (terms.length > 1 && candidates.some(({field}) => (' ' + field.normalized + ' ').includes(' ' + raw + ' '))) score += 12;
          const visible = new Set(candidates.filter(c => c.field.kind !== 'advanced').flatMap(c => [...(c.hit?.terms || [])]));
          const advanced = (entry.kind === 'concept' || entry.kind === 'journey') && (excerpt?.field.kind === 'advanced' || (record && visible.size < terms.length && candidates.some(c => c.field.kind === 'advanced' && c.hit)));
          const titleWords = new Set(candidates.filter(c => ['title','id'].includes(c.field.kind)).flatMap(c => [...(c.hit?.words || [])]));
          // Display titles may be composed from a row label, e.g. J03 · Step 5.
          for (const token of tokenize(entry.title)) if (terms.some(t => quality(t, token.word, fuzzy))) titleWords.add(token.word);
          results.push({ id: entry.id, kind: entry.kind, title: entry.title, context: entry.context, score, advanced: Boolean(advanced), excerpt: excerpt?.field.text || '', excerptKind: excerpt?.field.kind || '', words: [...(excerpt?.hit?.words || [])], titleWords: [...titleWords], order: entry.order });
        });
        return results.sort((a,b) => b.score - a.score || a.order - b.order);
      }
      const strict = run(false);
      if (strict.length) return { results: strict, fuzzy: false };
      const approximate = run(true);
      return { results: approximate, fuzzy: approximate.length > 0 };
    }
    return { search, size: indexed.length };
  }
  const clean = text => String(text || '').replace(/\s+/g, ' ').trim();
  const f = (kind, text) => ({ kind, text: clean(text) });
  const linkedIds = node => [...node.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href').slice(1)).filter(id => /^[A-Z]+-\d{2}$/.test(id)).join(' ');
  function extractEntries(doc) {
    const entries = [];
    for (const panel of doc.querySelectorAll('.panel')) {
      const panelTitle = clean(panel.querySelector('h2')?.textContent);
      const kind = panel.dataset.group === 'journeys' ? 'journey' : 'reference';
      entries.push({ id: panel.id, kind, title: panelTitle, context: kind === 'journey' ? 'Journey' : 'Section', fields: [f('id', panel.id), f('title', panelTitle)] });
      for (const article of panel.querySelectorAll('article.concept')) {
        const title = clean(article.querySelector('h3')?.textContent);
        const basic = clean(article.querySelector('p:not(.advanced):not(.prerequisites):not(.related)')?.textContent).replace(/^Basic\s*/, '');
        const advanced = clean(article.querySelector('.advanced')?.textContent).replace(/^Advanced\s*/, '');
        entries.push({ id: article.id, kind: 'concept', title, context: panelTitle, fields: [f('id', article.id), f('title', title), f('basic', basic), f('advanced', advanced), ...[...article.querySelectorAll('.concept-check, .concept-sources')].map(e => f('body', e.textContent)), f('related', [...article.querySelectorAll('.prerequisites, .related')].map(e => clean(e.textContent) + ' ' + linkedIds(e)).join(' ')), f('context', panelTitle), f('context', article.querySelector('.concept-head .concept-code')?.textContent)] });
      }
      let heading = panelTitle;
      for (const block of panel.querySelectorAll('[data-search-block]')) {
        const type = block.dataset.searchBlock;
        const text = clean(block.textContent);
        if (type === 'heading') heading = text;
        if (type === 'step') {
          const cells = [...block.querySelectorAll('td')];
          const title = panel.id + ' · Step ' + clean(cells[0]?.textContent);
          entries.push({ id: block.id, kind: 'journey', title, context: panelTitle, fields: [f('title', title), f('body', cells[1]?.textContent), f('related', cells[2] ? clean(cells[2].textContent) + ' ' + linkedIds(cells[2]) : ''), f('context', panelTitle)] });
        } else if (type === 'row') {
          const cells = [...block.querySelectorAll('td')];
          const title = clean(cells[0]?.textContent) || heading;
          entries.push({ id: block.id, kind, title, context: panelTitle === heading ? panelTitle : panelTitle + ' · ' + heading, fields: [f('title', title), f('body', cells.slice(1).map(c => clean(c.textContent)).join(' · ')), f('context', panelTitle)] });
        } else {
          const title = type === 'heading' ? text : heading;
          entries.push({ id: block.id, kind, title, context: panelTitle, fields: [f(type === 'heading' ? 'title' : block.classList.contains('advanced') ? 'advanced' : 'body', text), f('context', heading)] });
        }
      }
    }
    return entries;
  }

  function snippet(text, words, limit = 180) {
    const matches = new Set(words);
    const hit = tokenize(text).find(t => matches.has(t.word));
    let start = hit ? Math.max(0, hit.start - 42) : 0;
    if (start > 0) { const boundary = text.indexOf(' ', start); if (boundary >= start && boundary < (hit?.start ?? 0)) start = boundary + 1; }
    let end = Math.min(text.length, start + limit);
    if (end < text.length) { const boundary = text.lastIndexOf(' ', end); if (boundary > start + 80 && (!hit || boundary >= hit.end)) end = boundary; }
    return (start ? '…' : '') + text.slice(start, end).trim() + (end < text.length ? '…' : '');
  }
  function highlight(element, text, words) {
    const doc = element.ownerDocument, matched = new Set(words);
    let offset = 0;
    for (const token of tokenize(text)) if (matched.has(token.word)) {
      element.append(doc.createTextNode(text.slice(offset, token.start)));
      const mark = doc.createElement('mark'); mark.textContent = text.slice(token.start, token.end); element.append(mark); offset = token.end;
    }
    element.append(doc.createTextNode(text.slice(offset)));
  }
  function init(doc) {
    const box = doc.getElementById('knowledge-search');
    if (!box) return;
    const input = doc.getElementById('knowledge-query'), popup = doc.getElementById('knowledge-results');
    const clear = box.querySelector('.search-clear'), list = box.querySelector('.search-list'), status = box.querySelector('.search-status'), more = box.querySelector('.search-more');
    const filterButtons = [...box.querySelectorAll('[data-search-filter]')];
    let index, matches = [], fuzzy = false, filter = 'all', shown = 0;
    const pageSize = 15;
    const label = { concept: 'Concept', journey: 'Journey', reference: 'Section' };
    const filterLabel = { all: 'All', concept: 'Concepts', journey: 'Journeys', reference: 'Other' };
    const ensureIndex = () => index ||= createSearchIndex(extractEntries(doc));
    const filtered = () => filter === 'all' ? matches : matches.filter(result => result.kind === filter);
    function close() { popup.hidden = true; }
    function resetFilter() { filter = 'all'; }
    function makeResult(result) {
      const li = doc.createElement('li'), link = doc.createElement('a');
      link.href = '#' + result.id; link.className = 'search-result'; link.dataset.searchTarget = result.id;
      if (result.advanced) link.dataset.advanced = 'true';
      const meta = doc.createElement('span'); meta.className = 'search-meta';
      meta.textContent = label[result.kind] + (result.kind === 'concept' ? ' · ' + result.id : '') + (result.advanced ? ' · Advanced' : '') + ' · ' + result.context;
      const title = doc.createElement('strong'); title.className = 'search-title'; highlight(title, result.title, result.titleWords);
      link.append(meta, title);
      if (result.excerpt) {
        const excerpt = doc.createElement('span'); excerpt.className = 'search-excerpt';
        if (result.excerptKind === 'related') excerpt.append(doc.createTextNode('Related: '));
        highlight(excerpt, snippet(result.excerpt, result.words), result.words); link.append(excerpt);
      }
      li.append(link); return li;
    }
    function appendPage() {
      const results = filtered(), next = results.slice(shown, shown + pageSize);
      const fragment = doc.createDocumentFragment(); next.forEach(result => fragment.append(makeResult(result))); list.append(fragment);
      shown += next.length; more.hidden = shown >= results.length;
      more.textContent = 'Show more results (' + (results.length - shown) + ' remaining)';
    }
    function render() {
      list.replaceChildren(); shown = 0; popup.scrollTop = 0;
      const counts = { all: matches.length, concept: 0, journey: 0, reference: 0 };
      for (const match of matches) counts[match.kind]++;
      filterButtons.forEach(button => {
        const key = button.dataset.searchFilter;
        button.textContent = filterLabel[key] + ' (' + counts[key] + ')';
        button.setAttribute('aria-pressed', String(key === filter));
      });
      const count = counts[filter];
      status.textContent = !matches.length ? 'No results. Try a different term, acronym or concept ID.' : !count ? 'No results in this category. Try All.' : (fuzzy ? 'No exact matches. ' : '') + count + (count === 1 ? ' result' : ' results') + (fuzzy ? ' with similar spelling' : '');
      appendPage(); popup.hidden = false;
    }
    function update() {
      const value = input.value.trim(); clear.hidden = !input.value;
      if (!value) { close(); matches = []; list.replaceChildren(); return; }
      ({ results: matches, fuzzy } = ensureIndex().search(value)); resetFilter(); render();
    }
    function openSearch() { input.focus(); input.scrollIntoView({ block: 'nearest' }); if (input.value.trim() && popup.hidden) update(); }
    input.addEventListener('focus', () => { ensureIndex(); if (input.value.trim() && popup.hidden) update(); });
    input.addEventListener('input', update);
    input.addEventListener('click', () => { if (input.value.trim() && popup.hidden) update(); });
    clear.addEventListener('click', () => { input.value = ''; update(); input.focus(); });
    filterButtons.forEach(button => button.addEventListener('click', () => { filter = button.dataset.searchFilter; render(); }));
    more.addEventListener('click', () => { const before = shown; appendPage(); list.querySelectorAll('a')[before]?.focus(); });
    list.addEventListener('click', event => {
      const link = event.target.closest('a[data-search-target]');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button > 0) return;
      event.preventDefault(); close();
      doc.dispatchEvent(new CustomEvent('knowledge-search:open', { detail: { id: link.dataset.searchTarget, advanced: link.dataset.advanced === 'true' } }));
    });
    box.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !popup.hidden) { event.preventDefault(); input.focus(); close(); return; }
      if (popup.hidden) return;
      const links = [...list.querySelectorAll('a')], current = links.indexOf(doc.activeElement);
      if (event.key === 'Enter' && doc.activeElement === input && links.length) { event.preventDefault(); links[0].click(); }
      if (event.key === 'ArrowDown' && (doc.activeElement === input || current >= 0)) {
        event.preventDefault(); links[Math.min(current + 1, links.length - 1)]?.focus();
      }
      if (event.key === 'ArrowUp' && current >= 0) {
        event.preventDefault(); if (current === 0) input.focus(); else links[current - 1].focus();
      }
    });
    doc.addEventListener('pointerdown', event => { if (!box.contains(event.target)) close(); });
    box.addEventListener('focusout', event => { if (event.relatedTarget && !box.contains(event.relatedTarget)) close(); });
    doc.addEventListener('keydown', event => {
      const editing = event.target.matches?.('input, textarea, select, [contenteditable]:not([contenteditable=false])');
      if (((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') || (event.key === '/' && !editing && !event.ctrlKey && !event.metaKey && !event.altKey)) {
        event.preventDefault(); openSearch(); input.select();
      }
    });
    addEventListener('hashchange', close);
    const mac = /Mac|iPhone|iPad/.test(navigator.platform || '');
    box.querySelector('.search-shortcut').textContent = mac ? '⌘ K' : 'Ctrl K';
    box.hidden = false;
    // Build in an idle frame on supporting browsers; otherwise first focus builds synchronously.
    if (typeof requestIdleCallback === 'function') requestIdleCallback(ensureIndex, { timeout: 1200 });
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { createSearchIndex, tokenize, extractEntries, snippet, editDistance };
  else init(document);
})();
