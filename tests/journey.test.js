const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { question, encode, tokenize, ruleCount, reply, softmax } = require('../js/model.js');

test('each merge preserves every byte, including the three-byte apostrophe', () => {
  for (const city of ['Tokyo','Madrid','London']) {
    const input = question(city);
    const bytes = encode(input);
    assert.equal(bytes.length, input.length + 2);
    assert.equal(tokenize(input, 0).length, bytes.length);
    let count = bytes.length;
    for (let limit = 0; limit <= ruleCount; limit++) {
      const pieces = tokenize(input, limit);
      assert.deepEqual(pieces.flatMap(p => p.bytes), bytes);
      assert.ok(pieces.length <= count);
      count = pieces.length;
    }
    assert.equal(count, 9);
  }
});

test('each route preserves the city and only a lookup supplies a reading', () => {
  for (const [city,c,f] of [['Tokyo',18,64],['London',12,54],['Madrid',26,79]]) {
    for (const [unit, number] of [['C',c],['F',f]]) {
      const withTool = reply({city, unit, tool:'on'});
      const without = reply({city, unit, tool:'off'});
      assert.ok(withTool.includes(number+'°'+unit));
      assert.ok(withTool.includes(city) && without.includes(city));
      assert.doesNotMatch(without, /°|cloudy|sunny|rainy/);
    }
  }
});

test('sampling normalizes weights and flattens them at higher temperatures', () => {
  const peak = [0.3,1,2].map(t => {
    const probs = softmax([1002.5,1001.4,1000.6],t);
    assert.ok(Math.abs(probs.reduce((a,b) => a+b)-1) < 1e-10);
    return probs[0];
  });
  assert.ok(peak[0] > peak[1] && peak[1] > peak[2]);
});

const {chapters,story,sources} = require('../js/story.js');
const {transcript,bibliography} = require('../scripts/transcript.js');
const vm = require('node:vm');

test('each step offers three explanations and traceable sources', () => {
  assert.equal(story.length,26);
  assert.deepEqual([...new Set(story.map(s=>s.chapter))],chapters.map((_,i)=>i));
  for (const step of story) {
    assert.equal(new Set(step.copy).size,3);
    assert.ok(step.copy.every(s=>s.length>60));
    assert.ok(step.refs.length);
    for(const key of step.refs) assert.equal(new URL(sources[key][1]).protocol,'https:');
  }
  assert.equal(fs.readFileSync('docs/transcript.md','utf8'),transcript());
  assert.equal(fs.readFileSync('SOURCES.md','utf8'),bibliography());
});

test('each stop has a visual, unique controls, resolvable local assets and links', () => {
  const read = path=>fs.readFileSync(path,'utf8');
  const scope=vm.createContext({journey:require('../js/model.js')});
  vm.runInContext(read('js/visuals.js'),scope);
  let page=read('index.html');
  for(const s of story) {
    const scene=scope.visual(s.id);
    assert.ok(scene.length>0,s.id);
    page+='<section id="'+s.id+'">'+scene+vm.runInContext('experiments["'+s.id+'"] || ""',scope)+'</section>';
  }
  const ids=[...page.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
  for(const [,id] of page.matchAll(/(?:href="#|for="|aria-labelledby=")([^"]+)"/g)) assert.ok(ids.includes(id),id);
  for(const [,file] of page.matchAll(/(?:src|href)="(?!https:|#)([^"]+)"/g)) assert.ok(fs.existsSync(file),file);
});
