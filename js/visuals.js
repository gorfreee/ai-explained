// Artwork is separate from semantic text. SVG view boxes keep annotations registered.
const icons = [
  'M12 2a7 7 0 0 0-7 7v6a7 7 0 0 0 14 0V9a7 7 0 0 0-7-7Zm0 4v4',
  'M2 8q10-9 20 0M5 12q7-6 14 0M8 16q4-4 8 0M12 20h.01',
  'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20Z',
  'M3 3h18v7H3zM3 14h18v7H3zM6 6.5h1M6 17.5h1',
  'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
  'M21 5a6 6 0 0 1-7.5 7.6L6 20.2a2.2 2.2 0 0 1-3.1-3.1l7.5-7.5A6 6 0 0 1 18 2l-4 4 4 3z',
  'M21 14a4 4 0 0 1-4 4H9l-6 4V7a4 4 0 0 1 4-4h10A4 4 0 0 1 21 7zM7 10.5h10M7 14h6'
];
const chapterIcons = [icons[0],'M2 4h20v16H2ZM2 9h20M6 6.5h1M10 6.5h1M7 14h10',...icons.slice(1)];
const svg = path => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';
const photo = {
  click:['mouse','Cutaway mouse showing the switch beneath the left button'],
  wifi:['router','Wi-Fi access point with four antennas'],
  isp:['fiber','Cross-section of an optical cable'],
  routing:['earth','Illustrative routes between networks seen from orbit'],
  campus:['campus','A data center surrounded by forest'],
  balance:['racks','A corridor of server racks'],
  gpu:['chip','A processor on a circuit board'],
  paint:['pixels','A cursor seen as illuminated subpixels'],
  reply:['laptop','The laptop receiving the reply']
};
const marker = (x,y) => `<g transform="translate(${x} ${y})"><circle r="16" class="ping"/><circle r="6" class="dot"/></g>`;
const signal = path => `<path d="${path}" class="trace"/><path d="${path}" class="beam" pathLength="100"/>`;
const ring = (x,y,r) => `<circle class="wave" cx="${x}" cy="${y}" r="${r}" style="animation-delay:-${r/70}s;transform-origin:${x}px ${y}px"/>`;
function artwork(id) {
  const [name,alt] = photo[id];
  const overlays = {
    click: marker(187,200)+'<path class="leader" d="M187 200 99 288H24"/><text x="24" y="316">Microswitch</text>',
    wifi: [100,185,265].map(r=>ring(356,321,r)).join(''),
    isp: signal('M90 515 376 263Q520 128 665 76'),
    routing: signal('M36 417Q220 29 526 162T760 56')+marker(526,162),
    campus: marker(365,270)+signal('M48 523 197 421 365 270'),
    balance: [65,640].map(x=>signal('M355 326 '+x+' 500')).join(''),
    gpu: [0,1,2,3,4,5].map(i=>signal('M'+(10+i*43)+' 559v-66l147-121')).join(''),
    paint: signal('M331 133 313 389'),
    reply: marker(322,252)
  };
  const src = id==='click' ? 'srcset="art/mouse-sm.webp 800w, art/mouse.webp 1402w" sizes="(max-width:760px) 96vw,61vw" fetchpriority="high"' : 'loading="lazy" decoding="async"';
  return `<div class="photo"><img alt="${alt}" src="art/${name}.webp" width="701" height="561" ${src}>
    <svg aria-hidden="true" class="overlay" viewBox="0 0 701 561">${overlays[id]}</svg></div>`;
}

const q = '<span class="question">What’s the weather in Tokyo?</span>';

function options(key,labels,values,label) {
  return `<div class="options" role="group" aria-label="${label}">`+labels.map((v,i)=>
    `<button data-key="${key}" data-value="${values[i]}">${v}</button>`).join('')+'</div>';
}
const tools = options('tool',['With tool','Without tool'],['on','off'],'Weather tool access');
const units = options('unit',['Celsius','Fahrenheit'],['C','F'],'Earlier preference');
const slider = (key,title,min,max,value,step=1) => `<label class="meter" for="${key}">${title}<output id="${key}-value"></output></label>
  <input type="range" id="${key}" min="${min}" max="${max}" step="${step}" value="${value}">`;
function rows(items) {
  return '<div class="rows">'+items.map(([name,value],i)=>`<div style="--i:${i}"><small>${name}</small><span>${value}</span></div>`).join('')+'</div>';
}
function flow(labels) {
  return '<div class="flow">'+labels.map((label,i)=>`<div style="--i:${i}"><i></i>${label}</div>`).join('')+'</div>';
}
function instrument(label,content,foot='') {
  return '<div class="instrument"><div class="label">'+label+'</div>'+content+(foot?'<p class="note">'+foot+'</p>':'')+'</div>';
}
const compose = `<div class="compose">${q}<button id="change" aria-label="Change city" title="Change city">${svg('M4 10a8 8 0 0 1 14-3l2 3M20 5v5h-5M20 14a8 8 0 0 1-14 3l-2-3M4 19v-5h5')}</button><a href="#cpu" class="primary">Send${svg('M3 3l18 9-18 9 3-9zM6 12h15')}</a></div>`;
const experiments = {
  click:compose,
  cpu:'<button class="action" id="trace-cpu">Next signal</button>',
  antenna:options('link',['Wi-Fi','Ethernet'],['wifi','wired'],'Signal medium'),
  input:'<button class="action" id="press">Replay press and release</button>',
  chrome:'<button class="action" id="dispatch">Trace a click</button>',
  dns:options('connection',['New connection','Reuse connection'],['cold','warm'],'Connection'),
  wifi:options('link',['Wi-Fi','Ethernet'],['wifi','wired'],'Local link'),
  router:options('ip',['Private IPv4','Routed IPv6'],['v4','v6'],'IP example'),
  tls:options('protocol',['HTTP/2','HTTP/3'],['h2','h3'],'Transport'),
  packets:'<button class="action" id="loss">Drop a packet</button>',
  edge:options('access',['Valid','Expired','Rate limited'],['ok','expired','limited'],'Try a session check'),
  gpu:'<button class="action" id="vectors" aria-expanded="false">Show token vectors</button>',
  balance:'<button class="action" id="reroute">Take a server offline</button>',
  context:units+tools,
  memory:options('budget',['Short history','Full history'],['short','full'],'History included'),
  tokens:slider('merge','Merge rules',0,journey.ruleCount,journey.ruleCount),
  queue:slider('jobs','Requests ahead',0,11,4),
  attention:'<p class="hint">Select a word in the diagram to see what it can use.</p>',
  decode:slider('temp','Temperature',.3,2,1,.1)+'<button class="action" id="sample">Sample a token</button>',
  tools, resume:tools,
  stream:options('delivery',['Stream','Wait for all'],['stream','wait'],'Reply delivery'),
  reply:'<div class="actions"><a href="#click" class="primary">Start again</a><button class="action" id="review">Review the journey</button></div>'
};
for (const [id,[key,labels,values]] of Object.entries(labs.controls)) {
  experiments[id]=options(key,labels,values || labels.map((_,i)=>String(i)),key+' example');
}
function panel(id) {
  switch(id) {
    case 'cpu': return instrument('Inside your computer',`
      <svg class="bus" id="bus" data-event="0" viewBox="0 0 480 262" role="img" aria-label="USB controller writes to RAM, signals the CPU, and the CPU reads from RAM">
        <defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path fill="#cdff49" stroke="none" d="M0 0L6 3 0 6Z"/></marker></defs>
        ${['M100 169V86H177','M131 201H346','M303 86H380V169'].map((d,i)=>`<g class="transfer t${i}">${signal(d)}</g>`).join('')}
        ${[[240,83,'RAM','Button = 1'],[72,202,'USB','Controller'],[408,202,'CPU','Driver code']].map(([x,y,a,b])=>`
          <g transform="translate(${x} ${y})">
          ${Array.from({length:10},(_,i)=>`<path d="M${-45+i*10} -42v84" stroke="#64727a" stroke-width="4"/>`).join('')}
          <rect x="-60" y="-35" width="120" height="70" rx="8"/>
          <text y="-3">${a}</text><text class="minor" y="19">${b}</text></g>`).join('')}
        <text class="minor" x="240" y="22">Input buffer</text>
      </svg><div id="bus-message" role="status">1 / 3 · The controller writes the report into RAM.</div>`);
    case 'adapter': return instrument('Transmit queue',diagram([['Memory',4],['Driver',5],['Adapter',1]],false,false)+
      rows([['Packet','Waiting in RAM'],['Driver','Shares location and length'],['Adapter','Reads bytes and prepares a frame']]),'The gateway is the next hop. The service can be many hops away.');
    case 'antenna': return `<div id="radio-demo">${instrument('One radio tone · flip a bit',`
      <div id="bits" role="group" aria-label="Transmitted bits"><button></button><button></button><button></button><button></button></div>
      <svg viewBox="0 0 480 136" class="tone" role="img" aria-label="A one starts upward, a zero starts downward.">
        <path d="M0 68h480 M120 0v136M240 0v136M360 0v136"/>
        <path id="phase"/></svg>
      <div id="received" role="status"></div>`,'Here a 1 starts upward and a 0 starts downward. Real Wi-Fi combines many tones and adds error protection.')}</div>
      <div id="cable-demo" hidden>${instrument('Copper Ethernet',diagram([['Adapter',5],['Cable',2],['Switch',3]],false,false),'A receiver measures the difference in voltage between two wires in a pair.')}</div>`;
    case 'return': return instrument('One reply · many updates',diagram([['Service',3],['Gateway',1],['Laptop',0]],false,false)+rows([['Network','Packets return to your device'],['Adapter','Bytes land in memory'],['Chrome','Reads the response stream']]),'A connection can carry several conversations. Each response belongs to a specific request.');
    case 'input': return instrument('USB receiver · HID',
      '<svg class="scope" viewBox="0 0 500 144"><path d="M5 120H495M5 22H495"/><path id="pulse" d="M5 120H125V22H345V120H495"/></svg>'+
      flow(['Button down','Button up','OS input']),'<span id="report" role="status">Two changes of state. No message text.</span>');
    case 'chrome': return '<div class="window"><div class="windowbar"><i></i><i></i><i></i>chat.example</div><div class="mock">'+q+'<span>Send</span>'+svg('M4 3l15 10-7 1-4 6Z')+'</div></div>'+flow(['hit test','click','fetch()']);
    case 'request': return instrument('Before encryption · example',
      '<div class="code">POST /chat<br>Host: chat.example<br>Cookie: session=[hidden]<br>Content-Type: application/json<br><br><span id="body"></span></div>',
      '<span id="bytes"></span> · UTF-8 body only');
    case 'dns': return instrument('Name resolution','<div id="dns-route"></div><div id="resolution"></div>','Example domain and reserved IP address');
    case 'router': return instrument('Address mapping','<div id="ip-route"></div><div id="mapping"></div>','Illustrative addresses · one outbound flow');
    case 'tls': return instrument('Connection stack','<div id="stack"></div><div id="transport"></div>');
    case 'packets': return instrument('One stream · four ranges','<div id="ranges"></div><div id="recovery" role="status"></div>','A gap delays delivery of later bytes on this stream.');
    case 'edge': return instrument('Gateway · independent test','<div id="checks" role="status"></div>','The journey continues along the accepted path.');
    case 'context': return instrument('Illustrative model input','<div id="prompt"></div>','Example instructions only. No private system prompt is shown.');
    case 'memory': return instrument('Context budget · simplified','<div id="history"></div>','We always reserve space for instructions, the new question and output.');
    case 'tokens': return instrument('Teaching vocabulary', '<h3>'+q+'</h3><div id="pieces"></div><div id="count" role="status"></div>','Only the user message is shown. A dot marks a space. Hex labels show partial UTF-8 sequences.');
    case 'queue': return instrument('Three slots per round','<div id="batch"></div><div id="wait" role="status"></div>','Requests in a batch share compute time, not conversation history.');
    case 'attention': return instrument('Attention · illustrative scores','<div id="words"></div><div id="weights"></div>','One simplified head, grouped by word. Longer lines mean more weight in this mix.');
    case 'decode': return instrument('Three possible openings','<div id="scores"></div><div id="picked" role="status"></div>','Invented scores. This experiment doesn’t change the scripted reply. [call] stands for a tool request.');
    case 'tools': return instrument('Function call · simulated','<div id="tool-route"></div><div id="lookup"></div>','Weather readings are fictional. Nothing is sent to a live provider.');
    case 'resume': return instrument('Context for the answer','<div id="turn"></div>');
    case 'stream': return instrument('Simulated playback · 4 seconds','<div class="answer" id="answer"></div><progress id="progress" max="1" value="0" aria-label="Reply generation"></progress><p id="timing"></p><div class="actions"><button id="play" class="action">Play reply</button><button id="finish" class="quiet">Show full reply</button></div>');
    default: return '';
  }
}
function visual(id) {
  if (labs.views[id]) return '<div class="lab" aria-live="polite" data-lab="'+id+'"></div>';
  if (!photo[id]) return panel(id);
  const extra = {
    wifi:'<div class="caption" id="radio"></div>',
    balance:'<div class="caption" id="servers" role="status"></div>',
    gpu:'<div class="caption">Token IDs · Embeddings · Transformer layers</div>',
    reply:'<div class="caption" id="final"></div>'
  };
  return artwork(id)+(extra[id] || '')+(id==='gpu'?'<div class="instrument" id="embedding" hidden></div>':'');
}

// A request and a return path. These are schematic routes, independent of timing.
function diagram(labels, bypass=false, returning=true) {
  const offset = bypass ? 'M83 61 Q250 -26 417 61' : 'M83 61 H417';
  const back = bypass ? 'M417 67 Q250 146 83 67' : 'M417 73 H83';
  return `<svg viewBox="0 0 500 142" aria-hidden="true" class="signal-link">
    ${signal(offset)}${returning?signal(back):''}
    ${labels.map((label,i)=>{
      const x=65+185*i;
      return `<g class="${i===1 && bypass?'dim':''}">
        <circle class="node ${i!==1 || !bypass?'hot':''}" cx="${x}" cy="67" r="24"/>
        <g transform="translate(${x-12} 55)"><path d="${icons[label[1]]}"/></g>
        <text x="${x}" y="132">${label[0]}</text></g>`;
    }).join('')}
  </svg>`;
}
function matrix(tokens) {
  // Placeholder vectors only. Identical IDs produce the same illustrative row.
  const cells=tokens.map((t,i)=>{
    const y=25+i*29;
    const squares = Array.from({length:10},(_,col)=>{
      const opacity=.12+.88*((t.id*(col+3)**2)%31)/31;
      return `<rect x="${149+col*33}" y="${y-15}" width="27" height="22" rx="3" opacity="${opacity}" style="--col:${col}"/>`;
    }).join('');
    return `<text x="40" y="${y}">${t.label}</text><text x="111" y="${y}">${t.id}</text>${squares}`;
  }).join('');
  return `<div class="label">Token · ID · vector</div>
    <svg class="matrix" viewBox="0 0 490 ${29*tokens.length+16}" role="img" aria-label="Each token ID selects one row of ten example numbers, represented by brightness.">${cells}</svg>
    <p class="note">Each row starts with one token. Its ID selects a vector of numbers. Brightness represents the values in this toy example. During prefill the model can process these rows together.</p>`;
}

// Two cycles per symbol. Reverse the sign to shift the phase by half a cycle.
function phasePath(bits) {
  return bits.map((bit,i)=>Array.from({length:61},(_,j)=>{
    const y=68+(bit?-48:48)*Math.sin(j*Math.PI/15);
    return (i===0 && j===0?'M':'L')+(120*i+2*j)+' '+y.toFixed(2);
  }).join('')).join('');
}
