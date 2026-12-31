const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

test('knowledge reader is generated from current Markdown and assets', () => {
  execFileSync(process.execPath, ['scripts/knowledge.js', '--check'], { cwd: root });
});
test('all sections, concepts, journeys and fragment links have unique valid targets', () => {
  const html = fs.readFileSync(path.join(root, 'docs/knowledge/index.html'), 'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, 'duplicate IDs');
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) assert(ids.includes(target), 'missing fragment: ' + target);
  const md = fs.readdirSync(path.join(root, 'docs/knowledge/topics')).map(name => fs.readFileSync(path.join(root, 'docs/knowledge/topics', name), 'utf8'));
  const concepts = md.flatMap(source => [...source.matchAll(/^\| ([A-Z]+-\d{2}) \|/gm)].map(m => m[1]));
  for (const id of concepts) assert(html.includes('class="concept" id="' + id + '"'));
  const journeys = fs.readFileSync(path.join(root, 'docs/knowledge/journeys.md'), 'utf8');
  for (const [, id] of journeys.matchAll(/^## (J\d{2}) · /gm)) assert(html.includes('class="panel" id="' + id + '" data-group="journeys"'));
  for (const group of ['overview','concepts','journeys','architecture','guide']) assert(html.includes('data-group="' + group + '"'));
});
test('homepage links to the knowledge reader', () => {
  const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(home, /class="knowledge-link" href="docs\/knowledge\/">Knowledge base<\/a>/);
  assert(fs.existsSync(path.join(root, 'docs/knowledge/index.html')));
});
