const fs = require('node:fs');
const {chapters,story,sources} = require('../js/story.js');

function transcript() {
  const page = ['# From click to answer', 'The same route at three depths. This transcript describes an illustrative cloud assistant. See [the scope and sources](../SOURCES.md) for what is simulated.'];
  for (const [i,step] of story.entries()) {
    if (story[i-1]?.chapter !== step.chapter) page.push('## '+chapters[step.chapter]);
    page.push('### '+(i+1)+'. '+step.title.replace('|',' '));
    step.copy.forEach((value,j)=>page.push('**'+['Basic','Intermediate','Advanced'][j]+'**\n'+value));
    page.push(step.refs.map(key=>'['+sources[key][0]+']('+sources[key][1]+')').join(' · '));
  }
  return page.join('\n\n')+'\n';
}
function bibliography() {
  const page = ['# Evidence and simulation boundaries',
    'This is one possible cloud request path. Standards describe individual protocols. Vendor guides show specific examples. The Chrome articles are a conceptual architecture walkthrough. The transformer paper introduces attention, while the serving guides cover modern decoder inference. No provider’s private infrastructure or system prompt is reproduced.',
    '## What runs locally',
    'The browser calculates UTF-8 byte counts, applies a miniature hand-built byte-pair vocabulary and computes softmax over illustrative scores. Pressing Send starts a local simulation. There is no real service request. Addresses, network errors, server state, vector intensities, attention scores and weather are illustrative. The queue admits three requests per round. The sampling exercise is independent of the scripted answer. Both streaming modes play the same response over four simulated seconds.',
    'DNS and connection setup can be skipped or overlapped. A DNS query itself needs transport. The local access and routing chapters explain that shared path once. The service can split checks between hosts, assemble inputs iteratively, schedule work differently and perform more than one tool turn. The return stream can overlap generation.',
    'See the [transcript](docs/transcript.md) for per-step references.'];
  chapters.forEach((name,i)=>{
    const refs = new Set(story.filter(s=>s.chapter===i).flatMap(s=>s.refs));
    page.push('## '+name);
    page.push([...refs].map(k=>'- ['+sources[k][0]+']('+sources[k][1]+')').join('\n'));
  });
  return page.join('\n\n')+'\n';
}
if (require.main === module) {
  fs.writeFileSync('docs/transcript.md',transcript());
  fs.writeFileSync('SOURCES.md',bibliography());
}
module.exports = {transcript,bibliography};
