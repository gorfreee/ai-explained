const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createSearchIndex, tokenize, snippet, editDistance } = require('../docs/knowledge/search.js');
const base = path.join(__dirname, '../docs/knowledge');
const field = (kind, text) => ({ kind, text });
const fixture = [
  { id: 'WEB-15', kind: 'concept', title: 'JavaScript and browser execution', context: 'Web', fields: [field('id','WEB-15'), field('title','JavaScript and browser execution'), field('basic','JavaScript responds to user events.'), field('advanced','The event loop schedules asynchronous promises.') ] },
  { id: 'WEB-03', kind: 'concept', title: 'Web resources: HTML, CSS and JavaScript', context: 'Web', fields: [field('id','WEB-03'), field('title','Web resources: HTML, CSS and JavaScript'), field('basic','A browser parses HTML and executes JavaScript.') ] },
  { id: 'J03-step-7', kind: 'journey', title: 'J03 · Step 7', context: 'Open a website', fields: [field('title','J03 · Step 7'), field('body','A JavaScript engine runs scripts.'), field('related','JavaScript and browser execution WEB-15') ] },
  { id: 'J03-detail-2', kind: 'journey', title: 'Step 2', context: 'J03', fields: [field('title','Step 2'),field('advanced','Optical network terminal')] },
  { id: 'SW-10', kind: 'concept', title: 'Programming languages', context: 'Software', fields: [field('id','SW-10'), field('title','Programming languages'), field('basic','Python, Java, C++ and C# are languages.') ] },
  { id: 'NET-06', kind: 'concept', title: 'Network devices', context: 'Networks', fields: [field('id','NET-06'), field('title','Network devices'), field('basic','Wi-Fi connects devices over radio.') ] },
  { id: 'doc-guide-block-1', kind: 'reference', title: 'Verification', context: 'Guide', fields: [field('body','Observe a café network and inspect HTTP/2 headers.') ] },
];
const engine = createSearchIndex(fixture);
const search = query => engine.search(query).results;
test('search prioritises concept titles and exact IDs over mentions', () => {
  assert.equal(search('JavaScript')[0].id, 'WEB-15');
  assert.equal(search('web-15')[0].id, 'WEB-15');
  assert.equal(search('WEB15')[0].id, 'WEB-15');
  assert(search('WEB-15').some(r => r.id === 'J03-step-7'));
  assert(search('javascript').some(r => r.kind === 'journey'));
});
test('search matches whole phrases, multiple words, acronyms, prefixes and technical syntax', () => {
  assert.equal(search('html css JS')[0].id, 'WEB-03');
  assert.equal(search('browser execut')[0].id, 'WEB-15');
  assert.equal(search('WiFi')[0].id, 'NET-06');
  assert.equal(search('C++')[0].id, 'SW-10');
  assert.equal(search('C#')[0].id, 'SW-10');
  assert.equal(search('http/2')[0].id, 'doc-guide-block-1');
  assert.equal(search('cafe')[0].id, 'doc-guide-block-1');
  assert.equal(search('javascript nonexistentthing').length, 0);
});
test('typing errors fall back to bounded edit distance and can reveal an Advanced hit', () => {
  assert.equal(editDistance('javscript', 'javascript', 1), 1);
  assert.equal(editDistance('javasript', 'javascript', 2), 1);
  assert.equal(editDistance('HTPT', 'HTTP', 1), 1);
  assert(engine.search('javscript').fuzzy);
  assert.equal(search('javscript')[0].id, 'WEB-15');
  const result = search('asynchronous promises')[0];
  assert.equal(result.id, 'WEB-15'); assert(result.advanced);
  assert(result.excerpt.includes('asynchronous promises'));
  assert.equal(search('javascript')[0].advanced, false);
  assert.equal(search('optical network terminal')[0].id, 'J03-detail-2');
  assert(search('optical network terminal')[0].advanced);
  assert.equal(search('   ').length, 0);
});
test('excerpt snippets include the match and preserve technical terms', () => {
  const text = 'Background '.repeat(24) + 'Wi-Fi uses electromagnetic signals.' + ' Additional detail.'.repeat(20);
  const excerpt = snippet(text, ['wifi']);
  assert(excerpt.includes('Wi-Fi')); assert(excerpt.startsWith('…')); assert(excerpt.length < 190);
  assert.deepEqual(tokenize('CI/CD, IPv6, HTTP/2, C++, front-end, Wi-Fi').map(t => t.word), ['ci','cd','ipv6','http2','c++','frontend','wifi']);
});
// Regression tests use all real concept rows, not just invented fixtures.
const names = new Map(), concepts = [];
for (const file of fs.readdirSync(path.join(base, 'topics'))) {
  const md = fs.readFileSync(path.join(base, 'topics', file), 'utf8');
  const topic = md.split('\n')[0].slice(2);
  for (const line of md.split('\n').filter(l => /^\| [A-Z]+-\d{2} \|/.test(l))) {
    const [id, title, basic, advanced, prereqs, scope, related, check, sources] = line.slice(1,-1).split('|').map(v => v.trim());
    names.set(id, title); concepts.push({id, kind:'concept', title, context:topic, fields:[field('id',id),field('title',title),field('basic',basic),field('advanced',advanced),field('body',check === '—' ? '' : check),field('body',sources === '—' ? '' : sources),field('related',prereqs + ' ' + related),field('context',topic),field('context',scope)]});
  }
}
for (const concept of concepts) {
  const related = concept.fields.find(f=>f.kind==='related');
  related.text += ' ' + [...related.text.matchAll(/[A-Z]+-\d{2}/g)].map(([id])=>names.get(id)||'').join(' ');
}
const journeys = fs.readFileSync(path.join(base, 'journeys.md'), 'utf8').split(/(?=^## J\d{2} · )/m).slice(1);
for (const j of journeys) {
  const heading = j.split('\n')[0].slice(3), id = heading.slice(0,3);
  for (const line of j.split('\n').filter(l => /^\| \d+ \|/.test(l))) {
    const [step, body, refs] = line.slice(1,-1).split('|').map(v=>v.trim());
    const title = `${id} · Step ${step}`;
    concepts.push({id:`${id}-step-${step}`,kind:'journey',title,context:heading,fields:[field('title',title),field('body',body),field('related',refs + ' ' + refs.split(', ').map(r=>names.get(r)).join(' ')),field('context',heading)]});
  }
}
const actual = createSearchIndex(concepts);
test('real curriculum titles and IDs are discoverable; broad results are not truncated', () => {
  for (const [id,title] of names) {
    assert.equal(actual.search(id).results[0].id,id, 'exact ID ' + id);
    assert(actual.search(title).results.some(r=>r.id===id), 'full title '+title);
  }
  for (const [query,target] of [['HTML','WEB-13'],['CSS','WEB-14'],['javascript','WEB-15'],['HTTP','WEB-02'],['GitHub','BUILD-14'],['source code','SW-10'],['DNS','INT-05'],['KV cache','LLM-13'],['tokenization','LLM-02'],['WiFi','NET-09']]) {
    const results=actual.search(query).results;
    assert(results.slice(0,12).some(r=>r.id===target), query+' should find '+target+' near top; got '+results.slice(0,12).map(r=>r.id));
  }
  assert(actual.search('browser').results.length>15,'all matches retained for pagination');
});
test('generated document has reachable search targets and exact step anchors', () => {
  const html = fs.readFileSync(path.join(base,'index.html'),'utf8');
  assert.match(html,/id="knowledge-query" type="search"/);
  assert.match(html,/src="search\.js\?v=[a-f0-9]+"/);
  for (const e of concepts) assert(html.includes('id="'+e.id+'"'), 'missing target '+e.id);
  assert(html.match(/data-search-block="(?:paragraph|heading|row|list)"/g).length>50);
});
