// Build a standalone, dependency-free reading copy of the knowledge Markdown.
// Deliberately supports only the Markdown subset used in this curriculum.
// The legacy site is unaffected. Run from any working directory.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const base = path.join(root, 'docs', 'knowledge');
const topicPaths = fs.readdirSync(path.join(base, 'topics'))
  .filter(name => name.endsWith('.md')).sort().map(name => 'topics/' + name);
const paths = ['README.md', ...topicPaths, 'journeys.md', 'architecture-choices.md', 'working-guide.md'];
const docs = new Map(paths.map(name => [name, fs.readFileSync(path.join(base, name), 'utf8')]));
const idPattern = /^[A-Z]+-\d{2}$/;
const conceptIds = new Set();
const prereqs = new Map();

function rows(source) {
  return source.split('\n').filter(line => line.startsWith('|'))
    .map(line => line.trim().slice(1, -1).split('|').map(cell => cell.trim()));
}
for (const name of topicPaths) {
  for (const row of rows(docs.get(name))) {
    if (!idPattern.test(row[0])) continue;
    assert.equal(row.length, 5, name + ': malformed concept row');
    assert(!conceptIds.has(row[0]), 'Duplicate ID: ' + row[0]);
    assert(row.slice(1).every(Boolean), 'Incomplete concept: ' + row[0]);
    conceptIds.add(row[0]);
    prereqs.set(row[0], row[4] === '—' ? [] : row[4].split(',').map(s => s.trim()));
  }
}
for (const [id, deps] of prereqs) {
  for (const dep of deps) assert(conceptIds.has(dep), id + ': unknown prerequisite ' + dep);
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
  for (const id of source.match(/\b[A-Z]+-\d{2}\b/g) || []) {
    assert(conceptIds.has(id), name + ': unknown concept ID ' + id);
  }
  for (const match of source.matchAll(/\[[^\]]+\]\(([^)]+\.md)\)/g)) {
    assert(fs.existsSync(path.resolve(base, path.dirname(name), match[1])), name + ': broken link ' + match[1]);
  }
}
const journeyIds = [...docs.get('journeys.md').matchAll(/^## (J\d{2}) · /gm)].map(m => m[1]);
assert.equal(new Set(journeyIds).size, journeyIds.length, 'Duplicate journey ID');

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
function render(name, source) {
  const lines = source.trim().split('\n');
  const out = [];
  for (let i = 0; i < lines.length;) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (line.startsWith('|')) {
      const table = [];
      while (i < lines.length && lines[i].startsWith('|')) table.push(lines[i++]);
      const cells = rows(table.join('\n'));
      const header = cells.shift();
      cells.shift(); // Markdown divider row
      out.push('<div class="table-wrap"><table><thead><tr>' + header.map(cell => '<th scope="col">' + inline(cell, name) + '</th>').join('') + '</tr></thead><tbody>');
      for (const row of cells) {
        const id = idPattern.test(row[0]) ? row[0] : '';
        out.push('<tr' + (id ? ' id="' + id + '"' : '') + '>' + row.map((cell, j) => '<td>' + inline(cell, name, !(id && j === 0)) + '</td>').join('') + '</tr>');
      }
      out.push('</tbody></table></div>');
    } else if (/^#{1,6} /.test(line)) {
      const m = /^(#+) (.*)$/.exec(line);
      const n = Math.min(6, m[1].length + 1);
      const j = /^(J\d{2}) · /.exec(m[2]);
      out.push('<h' + n + (j ? ' id="' + j[1] + '"' : '') + '>' + inline(m[2], name, false) + '</h' + n + '>');
      i++;
    } else if (/^(?:- |\d+\. )/.test(line)) {
      const ordered = /^\d+\. /.test(line);
      const tag = ordered ? 'ol' : 'ul';
      const pattern = ordered ? /^\d+\. / : /^- /;
      out.push('<' + tag + '>');
      while (i < lines.length && pattern.test(lines[i])) out.push('<li>' + inline(lines[i++].replace(pattern, ''), name) + '</li>');
      out.push('</' + tag + '>');
    } else {
      const para = [];
      while (i < lines.length && lines[i].trim() && !/^(?:#|\||- |\d+\. )/.test(lines[i])) para.push(lines[i++]);
      if (!para.length) para.push(lines[i++]);
      out.push('<p>' + inline(para.join(' '), name) + '</p>');
    }
  }
  return '<section id="' + anchor(name) + '">' + out.join('\n') + '</section>';
}
const toc = paths.map(name => '<li><a href="#' + anchor(name) + '">' +
  esc(docs.get(name).split('\n')[0].replace(/^# /, '')) + '</a></li>').join('');
const html = '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>AI Explained — Knowledge base</title>' +
  '<style>html{font-family:system-ui,sans-serif;line-height:1.55;color-scheme:light dark}body{max-width:76rem;margin:auto;padding:1.25rem}a{color:inherit;text-decoration:underline;text-underline-offset:.15em}section{margin:3rem 0}h1,h2,h3{line-height:1.2}nav ul{columns:2;padding-left:1.4rem}nav li{break-inside:avoid;margin:.25rem 0}.table-wrap{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:.94rem}td,th{border:1px solid GrayText;text-align:left;vertical-align:top;padding:.65rem}th{font-weight:700}td:first-child{white-space:nowrap}tr:target{outline:2px solid currentColor;outline-offset:-2px}p,li{max-width:85ch}@media(max-width:650px){nav ul{columns:1}body{padding:.75rem}table{min-width:40rem}}</style></head><body>' +
  '<h1>AI Explained — Knowledge base</h1><p>Documentation review copy. <a href="https://github.com/gorfreee/ai-explained/tree/main/docs/knowledge">Markdown source on GitHub</a> · <a href="../../">Parked visual prototype</a></p>' +
  '<nav aria-label="Contents"><h2>Contents</h2><ul>' + toc + '</ul></nav>' +
  paths.map(name => render(name, docs.get(name))).join('\n') +
  '</body></html>\n';

const output = path.join(base, 'index.html');
if (process.argv.includes('--check')) assert.equal(fs.readFileSync(output, 'utf8'), html, 'Preview is stale; run node scripts/knowledge.js');
else fs.writeFileSync(output, html);
console.log('Knowledge base: ' + conceptIds.size + ' verified concepts, ' + journeyIds.length + ' journeys; ' + (process.argv.includes('--check') ? 'preview current' : 'preview generated') + '.');
