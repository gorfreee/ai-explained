// Build a standalone, dependency-free reading copy of the knowledge Markdown.
// Deliberately supports only the Markdown subset used in this curriculum.
// Markdown remains authoritative. Run from any working directory.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');

const root = path.resolve(__dirname, '..');
const base = path.join(root, 'docs', 'knowledge');
const topicPaths = fs.readdirSync(path.join(base, 'topics'))
  .filter(name => name.endsWith('.md')).sort().map(name => 'topics/' + name);
const paths = ['README.md', ...topicPaths, 'journeys.md', 'architecture-choices.md', 'working-guide.md', 'curriculum-audit.md'];
const docs = new Map(paths.map(name => [name, fs.readFileSync(path.join(base, name), 'utf8')]));
const idPattern = /^[A-Z]+-\d{2}$/;
const conceptIds = new Set();
const conceptNames = new Map();
const prereqs = new Map();
const related = new Map();
const developed = new Set();
const parseRefs = cell => cell === '—' ? [] : cell.split(',').map(s => s.trim());

function rows(source) {
  return source.split('\n').filter(line => line.startsWith('|'))
    .map(line => line.trim().slice(1, -1).split('|').map(cell => cell.trim()));
}
for (const name of topicPaths) {
  for (const row of rows(docs.get(name))) {
    if (!idPattern.test(row[0])) continue;
    assert.equal(row.length, 9, name + ': malformed concept row');
    assert(['Core', 'Extension'].includes(row[5]), row[0] + ': invalid scope');
    assert(!conceptIds.has(row[0]), 'Duplicate ID: ' + row[0]);
    assert(row.slice(1).every(Boolean), 'Incomplete concept: ' + row[0]);
    const [check, sources] = row.slice(7);
    assert.equal(check === '—', sources === '—', row[0] + ': check and sources must be completed together');
    if (check !== '—') {
      assert(/\[[^\]]+\]\(https:\/\/[^)]+\)/.test(sources), row[0] + ': developed concept needs a source link');
      developed.add(row[0]);
    }
    conceptIds.add(row[0]);
    conceptNames.set(row[0], row[1]);
    prereqs.set(row[0], parseRefs(row[4]));
    related.set(row[0], parseRefs(row[6]));
  }
}
for (const [id, deps] of prereqs) {
  assert.equal(new Set(deps).size, deps.length, id + ': duplicate prerequisite');
  for (const dep of deps) assert(conceptIds.has(dep) && dep !== id, id + ': invalid prerequisite ' + dep);
  const links = related.get(id);
  assert.equal(new Set(links).size, links.length, id + ': duplicate related link');
  for (const ref of links) {
    assert(conceptIds.has(ref) && ref !== id, id + ': invalid related concept ' + ref);
    assert(!deps.includes(ref), id + ': related link duplicates prerequisite ' + ref);
  }
}
const visited = new Set(), active = new Set();
function visit(id) {
  if (visited.has(id)) return;
  assert(!active.has(id), 'Prerequisite cycle at ' + id);
  active.add(id);
  for (const dep of prereqs.get(id)) visit(dep);
  active.delete(id);
  visited.add(id);
}
for (const id of conceptIds) visit(id);
for (const [name, source] of docs) {
  assert(!/transcript\.md|SOURCES\.md/i.test(source), name + ': legacy documentation dependency');
  for (const id of source.match(/\b[A-Z]+-\d{2}\b/g) || []) {
    assert(conceptIds.has(id), name + ': unknown concept ID ' + id);
  }
  for (const match of source.matchAll(/\[[^\]]+\]\(([^)]+\.md)\)/g)) {
    assert(fs.existsSync(path.resolve(base, path.dirname(name), match[1])), name + ': broken link ' + match[1]);
  }
}
const journeyIds = [...docs.get('journeys.md').matchAll(/^## (J\d{2}) · /gm)].map(m => m[1]);
assert.equal(new Set(journeyIds).size, journeyIds.length, 'Duplicate journey ID');
// Only references in actual journey steps count toward curriculum coverage.
const journeyRefs = new Set();
for (const part of docs.get('journeys.md').split(/(?=^## J\d{2} · )/m).slice(1)) {
  const stepRows = rows(part).filter(row => /^\d+$/.test(row[0]));
  assert(stepRows.length > 0, 'Journey without steps: ' + part.split('\n')[0]);
  const isPilot = part.startsWith('## J03 · ');
  stepRows.forEach((row, i) => {
    assert.equal(row.length, 3, 'Malformed journey step');
    assert.equal(Number(row[0]), i + 1, 'Nonsequential journey steps');
    const refs = parseRefs(row[2]);
    assert(refs.length > 0, 'Journey step without concepts');
    assert.equal(new Set(refs).size, refs.length, 'Duplicate concept in journey step');
    for (const id of refs) {
      assert(conceptIds.has(id), 'Unknown journey concept ' + id);
      journeyRefs.add(id);
      if (isPilot) assert(developed.has(id), 'J03 references undeveloped concept ' + id);
    }
  });
  if (isPilot) {
    const detail = [...part.matchAll(/^### Step (\d+) — /gm)].map(m => Number(m[1]));
    assert.deepEqual(detail, stepRows.map(row => Number(row[0])), 'J03 must have a lesson for each step');
  }
}
for (const id of conceptIds) assert(journeyRefs.has(id), 'No journey includes ' + id);

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const anchor = name => 'doc-' + name.replace(/\.md$/, '').replace(/[^a-zA-Z0-9-]/g, '-').toLowerCase();
function link(target, name) {
  if (/^https?:\/\//.test(target)) return target;
  const relative = path.posix.normalize(path.posix.join(path.posix.dirname(name), target));
  if (docs.has(relative)) return '#' + anchor(relative);
  const repoPath = path.relative(root, path.resolve(base, path.dirname(name), target)).split(path.sep).join('/');
  return 'https://github.com/gorfreee/ai-explained/blob/main/' + repoPath;
}
function inline(s, name, ids = true) {
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`|\b([A-Z]+-\d{2}|J\d{2})\b/g;
  let result = '', offset = 0;
  for (const m of s.matchAll(pattern)) {
    result += esc(s.slice(offset, m.index));
    if (m[1]) result += '<a href="' + esc(link(m[2], name)) + '">' + inline(m[1], name, false) + '</a>';
    else if (m[3]) result += '<strong>' + inline(m[3], name, ids) + '</strong>';
    else if (m[4]) result += '<code>' + esc(m[4]) + '</code>';
    else if (ids && (conceptIds.has(m[5]) || journeyIds.includes(m[5]))) result += '<a href="#' + m[5] + '">' + m[5] + '</a>';
    else result += esc(m[0]);
    offset = m.index + m[0].length;
  }
  return result + esc(s.slice(offset));
}
function conceptRefs(value) {
  return value.split(',').map(part => {
    const id = part.trim();
    return conceptNames.has(id)
      ? '<a href="#' + id + '" title="' + id + '">' + esc(conceptNames.get(id)) + '</a>'
      : esc(id);
  }).join(' · ');
}
function conceptCard(row, name) {
  const [id, title, basic, advanced, deps, scope, links, check, sources] = row;
  return '<article class="concept" id="' + id + '"><div class="concept-head"><h3>' + inline(title, name) +
    '</h3><span class="concept-code">' + esc(scope) + '</span><a class="concept-code" href="#' + id + '" aria-label="Link to ' + esc(title) + '">' + id + '</a></div>' +
    '<p><span class="level-label">Basic</span>' + inline(basic, name) + '</p>' +
    '<p class="advanced"><span class="level-label">Advanced</span>' + inline(advanced, name) + '</p>' +
    (check === '—' ? '' : '<p class="concept-check"><strong>Check:</strong> ' + inline(check, name) + '</p><p class="concept-sources"><strong>Sources:</strong> ' + inline(sources, name) + '</p>') +
    (deps === '—' ? '' : '<p class="prerequisites"><strong>Prerequisites:</strong> ' + conceptRefs(deps) + '</p>') +
    (links === '—' ? '' : '<p class="related"><strong>Related:</strong> ' + conceptRefs(links) + '</p>') + '</article>';
}
function render(name, source, group, id = anchor(name)) {
  const lines = source.trim().split('\n');
  const out = [];
  let block = 0;
  const blockId = () => id + '-block-' + (++block);
  const searchable = (target, kind) => ' id="' + target + '" data-search-block="' + kind + '"';
  for (let i = 0; i < lines.length;) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (line.startsWith('|')) {
      const table = [];
      while (i < lines.length && lines[i].startsWith('|')) table.push(lines[i++]);
      const cells = rows(table.join('\n'));
      const header = cells.shift();
      cells.shift(); // Markdown divider row
      if (header[0] === 'ID' && header[2] === 'Basic') {
        out.push('<div class="concept-list">' + cells.map(row => conceptCard(row, name)).join('') + '</div>');
      } else {
        const steps = header[0] === 'Step' && header[2] === 'Concepts';
        out.push('<div class="table-wrap"><table' + (steps ? ' class="journey-steps"' : '') + '><thead><tr>' +
          header.map(cell => '<th scope="col">' + inline(cell, name) + '</th>').join('') + '</tr></thead><tbody>');
        const tableId = blockId();
        for (const [index, row] of cells.entries()) {
          const rowId = steps ? id + '-step-' + row[0] : tableId + '-row-' + (index + 1);
          out.push('<tr' + searchable(rowId, steps ? 'step' : 'row') + '>' + row.map((cell, j) => '<td>' + (steps && j === 2 ? conceptRefs(cell) : inline(cell, name)) + '</td>').join('') + '</tr>');
        }
        out.push('</tbody></table></div>');
      }
    } else if (/^#{1,6} /.test(line)) {
      const m = /^(#+) (.*)$/.exec(line);
      const n = Math.min(6, m[1].length + 1);
      out.push('<h' + n + (n > 2 ? searchable(blockId(), 'heading') : '') + '>' + inline(m[2], name, false) + '</h' + n + '>');
      i++;
    } else if (/^(?:- |\d+\. )/.test(line)) {
      const ordered = /^\d+\. /.test(line);
      const tag = ordered ? 'ol' : 'ul';
      const pattern = ordered ? /^\d+\. / : /^- /;
      out.push('<' + tag + searchable(blockId(), 'list') + '>');
      while (i < lines.length && pattern.test(lines[i])) out.push('<li>' + inline(lines[i++].replace(pattern, ''), name) + '</li>');
      out.push('</' + tag + '>');
    } else {
      const para = [];
      while (i < lines.length && lines[i].trim() && !/^(?:#|\||- |\d+\. )/.test(lines[i])) para.push(lines[i++]);
      if (!para.length) para.push(lines[i++]);
      const advanced = /^\*\*Advanced:\*\*/.test(para[0]) && group === 'journeys';
      out.push('<p' + (advanced ? ' class="advanced"' : '') + searchable(blockId(), 'paragraph') + '>' + inline(para.join(' '), name) + '</p>');
    }
  }
  return '<section class="panel" id="' + id + '" data-group="' + group + '">' + out.join('\n') + '</section>';
}
const title = name => docs.get(name).split('\n')[0].replace(/^# /, '');
const topics = topicPaths.map(name => ({ id: anchor(name), label: title(name) }));
const journeyParts = docs.get('journeys.md').split(/(?=^## J\d{2} · )/m);
const journeys = journeyParts.slice(1).map(source => {
  const heading = source.split('\n')[0].replace(/^## /, '');
  return { id: heading.slice(0, 3), label: heading, source: source.replace(/^## /, '# ') };
});
assert.deepEqual(journeys.map(j => j.id), journeyIds);
const navItems = [
  ['overview', 'Overview', anchor('README.md')],
  ['concepts', 'Concepts', topics[0].id],
  ['journeys', 'Journeys', anchor('journeys.md')],
  ['architecture', 'Architecture', anchor('architecture-choices.md')],
  ['guide', 'Working guide', anchor('working-guide.md')]
];
const nav = navItems.map(([group, label, id]) => '<a href="#' + id + '" data-group="' + group + '">' + label + '</a>').join('');
function sidebar(group, label, items) {
  return '<nav class="side-nav" data-group="' + group + '" aria-label="' + label + '"><h2>' + label +
    '</h2><ul>' + items.map(item => '<li><a href="#' + item.id + '">' + esc(item.label) + '</a></li>').join('') + '</ul></nav>';
}
function version(file) {
  return file + '?v=' + createHash('sha256').update(fs.readFileSync(path.join(base, file))).digest('hex').slice(0, 12);
}
const html = '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
  '<title>AI Explained — Knowledge base</title><link rel="icon" href="favicon.svg"><link rel="stylesheet" href="' + version('reader.css') + '">' +
  '<script defer src="' + version('reader.js') + '"></script><script defer src="' + version('search.js') + '"></script></head><body>' +
  '<a class="skip" href="#content">Skip to content</a><header class="header"><div class="header-inner"><div class="brand-row">' +
  '<a class="brand" href="#doc-readme"><img src="favicon.svg" alt="" width="28" height="28">AI Explained · Knowledge base</a>' +
  '<div class="header-links"><a href="../../">Project home</a><a href="https://github.com/gorfreee/ai-explained/tree/main/docs/knowledge">GitHub</a></div></div>' +
  '<div class="knowledge-search" id="knowledge-search" role="search" aria-label="Search knowledge base" hidden>' +
  '<div class="search-field"><label class="sr-only" for="knowledge-query">Search the knowledge base</label>' +
  '<span class="search-icon" aria-hidden="true"></span><input id="knowledge-query" type="search" placeholder="Search concepts, journeys and explanations…" autocomplete="off" spellcheck="false" maxlength="200" aria-controls="knowledge-results">' +
  '<button class="search-clear" type="button" aria-label="Clear search" hidden>×</button><kbd class="search-shortcut" aria-hidden="true"></kbd></div>' +
  '<div class="search-results" id="knowledge-results" hidden><div class="search-toolbar"><div class="search-filters" role="group" aria-label="Filter results">' +
  ['all', 'concept', 'journey', 'reference'].map((kind, i) => '<button type="button" data-search-filter="' + kind + '" aria-pressed="' + (i === 0) + '">' + ['All', 'Concepts', 'Journeys', 'Other'][i] + '</button>').join('') +
  '</div><p class="search-status" role="status" aria-live="polite" aria-atomic="true"></p></div><ul class="search-list"></ul><button class="search-more" type="button" hidden>Show more results</button></div></div>' +
  '<nav class="main-nav" aria-label="Knowledge sections">' + nav + '</nav></div></header>' +
  '<noscript><p class="noscript">JavaScript is disabled. All documents are shown below; use the section links to jump between them.</p></noscript>' +
  '<div class="layout"><aside class="sidebar" id="sidebar">' + sidebar('concepts', 'Topics', topics) +
  sidebar('journeys', 'Learning journeys', [{ id: anchor('journeys.md'), label: 'Journey overview' }, ...journeys]) +
  sidebar('guide', 'Editorial guides', ['working-guide.md', 'curriculum-audit.md'].map(name => ({ id: anchor(name), label: title(name) }))) +
  '<div class="mobile-picker" hidden><label id="picker-label" for="section-picker">Section</label><select id="section-picker"></select></div></aside>' +
  '<main id="content" tabindex="-1"><div class="depth" role="group" aria-label="Explanation depth" hidden><span>Explanation depth</span><div class="depth-buttons">' +
  '<button type="button" data-depth="basic" aria-pressed="true">Basic</button><button type="button" data-depth="advanced" aria-pressed="false">Advanced</button></div></div>' +
  render('README.md', docs.get('README.md'), 'overview') +
  topicPaths.map(name => render(name, docs.get(name), 'concepts')).join('\n') +
  render('journeys.md', journeyParts[0], 'journeys') +
  journeys.map(j => render('journeys.md', j.source, 'journeys', j.id)).join('\n') +
  render('architecture-choices.md', docs.get('architecture-choices.md'), 'architecture') +
  render('working-guide.md', docs.get('working-guide.md'), 'guide') +
  render('curriculum-audit.md', docs.get('curriculum-audit.md'), 'guide') +
  '</main></div></body></html>\n';

const output = path.join(base, 'index.html');
if (process.argv.includes('--check')) assert.equal(fs.readFileSync(output, 'utf8'), html, 'Preview is stale; run node scripts/knowledge.js');
else fs.writeFileSync(output, html);
console.log('Knowledge base: ' + conceptIds.size + ' structurally validated concepts (' + developed.size + ' developed), ' + journeyIds.length + ' journeys; ' + (process.argv.includes('--check') ? 'preview current' : 'preview generated') + '.');
