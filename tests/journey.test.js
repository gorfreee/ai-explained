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

test('each step offers two explanations and traceable sources', () => {
  assert.equal(story.length,53);
  assert.deepEqual([...new Set(story.map(s=>s.chapter))],chapters.map((_,i)=>i));
  for (const step of story) {
    assert.equal(new Set(step.copy).size,2);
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
  vm.runInContext(read('js/experiments.js'),scope);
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
  for(const [,file] of page.matchAll(/(?:src|href)="(?!https:|#)([^"]+)"/g)) assert.ok(fs.existsSync(file.split('?')[0]),file);
});

test('the map covers the story and its shared SVG references resolve', () => {
  const scope=vm.createContext({});
  vm.runInContext(fs.readFileSync('js/atlas-art.js','utf8'),scope);
  const art=vm.runInContext('atlasArt',scope);
  const landmarks=chapters.map((_,i)=>art.draw(i));
  const svg=art.defs+landmarks.join('');
  assert.equal(new Set(landmarks).size,chapters.length);
  assert.doesNotMatch(svg,/undefined|NaN/);
  for(const [,id] of svg.matchAll(/url\(#(.*?)\)/g)) assert.ok(svg.includes('id="'+id+'"'),id);
  const ids=story.map(s=>s.id);
  assert.equal(new Set(ids).size,ids.length);
  assert.deepEqual(ids.slice(0,7),['click','cpu','logic','input','chrome','binary','dram']);
  assert.deepEqual(ids.slice(ids.indexOf('adapter'),ids.indexOf('router')),['adapter','coding','antenna','receiver','wifi']);
  assert.deepEqual(ids.slice(-5),['stream','return','paint','display','reply']);
  assert.deepEqual(story.filter(s=>s.wired?.length===2).map(s=>s.id),['antenna','receiver','wifi']);
});

test('flipping one transmitted bit reverses only its own carrier interval', () => {
  const scope=vm.createContext({journey:require('../js/model.js')});
  vm.runInContext(fs.readFileSync('js/experiments.js','utf8'),scope);
  vm.runInContext(fs.readFileSync('js/visuals.js','utf8'),scope);
  const samples=bits=>scope.phasePath(bits).split(/[ML]/).slice(1).map(pair=>Number(pair.split(' ')[1]));
  const baseline=samples([0,0,0,0]);
  assert.equal(baseline.length,244);
  for(let i=0;i<4;i++) {
    const bits=[0,0,0,0];
    bits[i]=1;
    const wave=samples(bits);
    assert.ok(wave[i*61+3]<68);
    wave.forEach((y,j)=>assert.ok(Math.abs(y-(Math.floor(j/61)===i?136-baseline[j]:baseline[j]))<1e-9));
  }
});

test('the entry page references the current styles and scripts', () => {
  const page=fs.readFileSync('index.html','utf8');
  assert.equal(require('../scripts/assets.js').versionAssets(page),page,'Run node scripts/assets.js');
});

function loadLabs() {
  const scope=vm.createContext({journey:require('../js/model.js'),TextDecoder,TextEncoder});
  for(const name of ['experiments','visuals']) vm.runInContext(fs.readFileSync('js/'+name+'.js','utf8'),scope);
  return vm.runInContext('labs',scope);
}

test('every lab control produces complete, distinct diagrams in both tool paths',()=>{
  const {views,controls,defaults}=loadLabs();
  assert.equal(Object.keys(views).length,23);
  assert.deepEqual(Object.keys(controls),Object.keys(views));
  for (const [id,[key,labels,values]] of Object.entries(controls)) {
    assert.ok(story.some(s=>s.id===id));
    for (const tool of ['on','off']) {
      const scenes=labels.map((_,i)=>views[id]({...defaults,city:'Madrid',unit:'F',tool,[key]:values?.[i]??String(i)},[0,1,1,1]));
      assert.equal(new Set(scenes).size,labels.length,id);
      for(const scene of scenes) {
        assert.match(scene,/class="instrument"/);
        assert.doesNotMatch(scene,/NaN|undefined|\[object Object\]/);
      }
    }
  }
});

test('the byte, memory, transmission and response views agree with their inputs',()=>{
  const {views,defaults}=loadLabs();
  const state={...defaults,city:'Madrid',char:'’',unit:'F'};
  assert.match(views.binary(state),/226 · 128 · 153/);
  assert.match(views.dram(state),/11100010/);
  assert.match(views.receiver(state,[0,1,1,0]),/0 1 1 0/);
  assert.match(views.layers({...state,protocol:'h3',link:'wired'}),/Ethernet frame.*QUIC/);
  assert.match(views.execution(state),/79°F/);
  assert.match(views.execution({...state,budget:'short'}),/26°C/);
  assert.doesNotMatch(views.execution({...state,tool:'off'}),/°/);
  assert.match(views.detokenize({...state,part:'1'}),/incomplete character/);
  assert.match(views.detokenize(state),/<mark>’<\/mark>/);
  assert.match(views.multiply({...state,x:'2'}),/3 × 2 \+ 2 × 1 = 8/);
});
