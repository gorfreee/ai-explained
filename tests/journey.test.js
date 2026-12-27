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

test('navigation, controls and local assets resolve from the project root', () => {
  const html = fs.readFileSync('index.html','utf8');
  const js = fs.readFileSync('js/app.js','utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [,id] of [...html.matchAll(/(?:href="#|data-open="|for="|aria-labelledby=")([^"]+)"/g), ...js.matchAll(/(?:\$|text)\('([\w-]+)'/g)]) {
    assert.ok(ids.includes(id), id);
  }
  for (const [,file] of html.matchAll(/(?:src|href)="(?!https:|#)([^"]+)"/g)) assert.ok(fs.existsSync(file),file);
});
