// Fixed local fixtures. Changing the city changes the example, never the network route.
const journey = (() => {
  const reports = {
    Tokyo: { degrees: 18, sky: 'cloudy' },
    Madrid: { degrees: 26, sky: 'sunny' },
    London: { degrees: 12, sky: 'rainy' }
  };
  const question = city => `What’s the weather in ${city}?`;
  const encode = text => Array.from(new TextEncoder().encode(text));
  const vocabulary = Array.from({length: 256}, (_, byte) => [byte]);
  const rules = [];
  // Build a small ordered merge table from byte sequences, sharing prefixes.
  for (const piece of ['What', '’s', ' the', ' weath', 'er', ' in', ' Tok', 'yo', ' Mad', 'rid', ' Lon', 'don']) {
    let [left, ...suffix] = encode(piece);
    for (const right of suffix) {
      let rule = rules.find(r => r.left === left && r.right === right);
      if (!rule) {
        rule = {left, right, id: vocabulary.length};
        rules.push(rule);
        vocabulary.push([...vocabulary[left], right]);
      }
      left = rule.id;
    }
  }

  function tokenize(text, limit = rules.length) {
    let ids = encode(text);
    for (const {left, right, id} of rules.slice(0, limit)) {
      const result = [];
      for (let i = 0; i < ids.length; i++) {
        if (ids[i] === left && ids[i+1] === right) {
          result.push(id);
          i++;
        } else result.push(ids[i]);
      }
      ids = result;
    }
    return ids.map(id => {
      const bytes = vocabulary[id];
      const word = new TextDecoder().decode(new Uint8Array(bytes));
      const label = word.includes('�') ? bytes.map(b => b.toString(16)).join(' ') : word.replaceAll(' ', '·');
      return {id, label, bytes};
    });
  }

  function softmax(scores, temperature = 1) {
    const max = Math.max(...scores);
    const weights = scores.map(s => Math.exp((s - max) / temperature));
    const total = weights.reduce((sum, w) => sum + w, 0);
    return weights.map(w => w / total);
  }

  function lookup(city, unit) {
    const {degrees, sky} = reports[city];
    return {sky, reading: (unit === 'C' ? degrees : Math.round(degrees * 1.8 + 32)) + '°' + unit};
  }

  function reply({city, unit, tool}) {
    if (tool === 'off') return `I can’t check the current weather in ${city} here. A local weather service can give you the latest conditions.`;
    const {sky, reading} = lookup(city, unit);
    return `It’s ${reading} and ${sky} in ${city}, according to the weather report. ` +
      {cloudy: 'Expect cloud cover if you head out.', sunny: 'You might want to bring sunglasses.', rainy: 'You might want to take an umbrella.'}[sky];
  }
  return {question, encode, tokenize, ruleCount: rules.length, softmax, lookup, reply};
})();
if (typeof module !== 'undefined') module.exports = journey;
