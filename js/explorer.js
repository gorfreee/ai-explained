// The map and outline index the same stops as the scrolling reader.
function createExplorer({state, open, onMap, motion, reply, advanced}) {
  const $ = id=>document.getElementById(id);
  const pad = n=>String(n).padStart(2,'0');
  const viewport=$('viewport'), world=$('world'), circuit=$('circuit');
  const first=chapters.map((_,ch)=>story.findIndex(s=>s.chapter===ch));
  const names=chapters;
  const labels=['Input and memory','HTTP and encryption','Signal transmission','Routing and fibre','Checks & dispatch','Text to tokens','Token prediction','Weather lookup','Stream to pixels'];
  const summaries=()=>advanced()?[
    'The USB controller writes a button report to memory. CPU instructions turn that input into a Chrome event and a Fetch request.',
    'DNS resolves the hostname if needed. The browser sends the request over a new or existing HTTPS connection.',
    state.link==='wifi'?'The adapter reads a packet from memory. Its radio maps coded bits to symbols across many tones.':'The Ethernet adapter converts coded data into differential signals on twisted pairs.',
    state.protocol==='h2'?'TLS protects HTTP/2 over TCP. Routers use IP prefixes to select the next hop.':'QUIC integrates TLS and carries HTTP/3 streams over UDP. Routers forward IP packets.',
    'An edge proxy terminates TLS. Session and authorization checks precede the application handoff in this example.',
    'A chat template marks role boundaries. The tokenizer maps pieces of the selected context to vocabulary IDs.',
    'Prefill builds attention state. Each decode step can reuse cached keys and values to score the next token.',
    state.tool==='on'?'The runtime validates the city, calls the weather function and adds the result as tokens for another model turn.':'Without a tool schema, this demo skips the external lookup and the second model turn.',
    state.delivery==='stream'?'The client reassembles streamed events and updates the DOM. Chrome can batch several updates in one frame.':'The client waits for the full body before rendering the reply. Layout and rasterization turn text into pixels.'
  ]:[
    'You click Send. Chrome turns “'+journey.question(state.city)+'” into a request.',
    'Chrome prepares the question for delivery, looks up the address if needed and encrypts the request.',
    state.link==='wifi'?'Your laptop encodes bits in radio waves. Your router forwards the packets to your provider.':'Your adapter sends a frame over Ethernet. The router forwards packets to your provider.',
    'Routers use addresses to move encrypted data. Only the HTTPS endpoints can read the question.',
    'The service checks your session and sends the request to an available application server.',
    'Instructions, chat history and your question become a sequence of token IDs.',
    'Processors run the model to predict one token at a time, using each choice to make the next.',
    state.tool==='on'?'The app runs a weather lookup for '+state.city+' and feeds the result back to the model.':'With the tool off, the app skips the lookup. The model has no fresh weather report.',
    'Simulated reply · '+reply()
  ];
  $('inks').innerHTML=atlasArt.defs;
  $('nodes').innerHTML=names.map((name,i)=>`<button class="stop" aria-label="Explore ${name}, ${labels[i]}">
    ${atlasArt.draw(i)}<span class="place"><small>${pad(i+1)}</small>${name}</span>
    <span class="sub">${labels[i]}</span></button>`).join('');
  const nodes=[...$('nodes').children];
  $('tree').innerHTML=names.map((name,i)=>`<details>
    <summary>${svg(chapterIcons[i])}${name}</summary>
    ${story.map((s,j)=>s.chapter===i?`<a href="#${s.id}"><small>${pad(j+1)}</small>${s.topic}</a>`:'').join('')}
    </details>`).join('');
  const entries=[...$('tree').querySelectorAll('a')];
  let selected=0, step=0, timer=null, zoom=1, columns=0;
  function outline(i) {
    entries.forEach((a,j)=>j===i?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current'));
    const item=entries[i];
    item.parentElement.open=true;
    const rect=item.getBoundingClientRect();
    if(rect.top<$('tree').getBoundingClientRect().top || rect.bottom>innerHeight-20)
      $('tree').scrollTop+=rect.top-innerHeight*.46;
  }
  function layout() {
    const cols=3;
    if (cols===columns || !viewport.clientWidth) return;
    columns=cols;
    const width=cols*300, height=300*Math.ceil(nodes.length/cols);
    circuit.setAttribute('viewBox',`0 0 ${width} ${height}`);
    const points=nodes.map((node,i)=>{
      const row=Math.floor(i/cols), col=row%2?cols-1-i%cols:i%cols;
      const x=150+300*col, y=104+300*row;
      node.style.left=x/width*100+'%';
      node.style.top=y/height*100+'%';
      return {x,y};
    });
    circuit.innerHTML=points.slice(1).map(({x,y},i)=>{
      const p=points[i], vertical=x===p.x, dir=Math.sign(x-p.x);
      const bend=x>width/2?1:-1;
      const path=vertical?`M${x} ${p.y} C${x+bend*182} ${p.y} ${x+bend*182} ${y} ${x} ${y}`:
        `M${p.x} ${p.y} C${p.x+dir*173} ${p.y} ${x-dir*173} ${y} ${x} ${y}`;
      const angle=vertical?90:dir===1?-12:192;
      return `<g><path class="halo" d="${path}"/><path class="rail" d="${path}"/>
        <path class="spark" pathLength="100" d="${path}" style="--i:${i}"/>
        <path class="tip" transform="translate(${vertical?x+bend*136.5:(p.x+x)/2} ${(p.y+y)/2}) rotate(${vertical?angle:dir===1?0:180})" d="M-5-6l8 6-8 6"/></g>`;
    }).join('');
  }
  new ResizeObserver(layout).observe(viewport);
  function center() {
    const node=nodes[selected];
    viewport.scrollTo({left:node.offsetLeft-viewport.clientWidth/2,top:node.offsetTop-viewport.clientHeight/2,
      behavior:motion()?'smooth':'instant'});
  }
  function scale(n) {
    zoom=Math.max(1,Math.min(2.5,n));
    world.style.setProperty('--zoom',zoom);
    $('smaller').disabled=zoom===1;
    $('bigger').disabled=zoom===2.5;
    center();
  }
  $('bigger').onclick=()=>scale(zoom+.5);
  $('smaller').onclick=()=>scale(zoom-.5);
  $('fit').onclick=()=>scale(1);
  let drag;
  viewport.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse' && !e.button)
      drag={x:e.clientX,y:e.clientY,left:viewport.scrollLeft,top:viewport.scrollTop};
  });
  viewport.addEventListener('pointermove',e=>{
    if (!drag || !e.buttons) return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if (Math.hypot(dx,dy)>5 && (world.offsetWidth>viewport.clientWidth || world.offsetHeight>viewport.clientHeight)) {
      viewport.setPointerCapture(e.pointerId);
      viewport.scrollTo(drag.left-dx,drag.top-dy);
    }
  });
  viewport.onpointerup=viewport.onpointercancel=()=>{drag=null;};
  function show(i) {
    selected=story[i].chapter;
    step=i;
    nodes.forEach((node,j)=>{
      if(j===selected) node.setAttribute('aria-current','step');
      else node.removeAttribute('aria-current');
    });
    $('tour-title').textContent=pad(selected+1)+' / '+pad(names.length)+'   ·   '+chapterTitles[selected];
    $('summary').textContent=summaries()[selected];
    $('backward').disabled=selected===0;
    $('forward').disabled=selected===names.length-1;
    $('inspect').setAttribute('aria-label','View steps from '+story[step].topic);
    $('world').classList.toggle('ethernet',state.link==='wired');
    $('world').classList.toggle('no-tool',state.tool==='off');
    const captions=[...labels];
    if(state.tool==='off') captions[7]='Lookup skipped';
    if(state.link==='wired') captions[2]='Copper Ethernet';
    if(state.delivery==='wait') captions[8]='Reply to pixels';
    nodes.forEach((node,j)=>{
      node.querySelector('.sub').textContent=captions[j];
      node.setAttribute('aria-label','Explore '+names[j]+', '+captions[j]);
    });
    layout();
    scale(zoom);
    if(location.hash || selected) history.replaceState(null,'','#map/'+story[i].id);
  }
  function pause() {
    clearTimeout(timer);
    timer=null;
    $('watch').innerHTML=svg('M6 4v16l13-8Z')+'Play route';
  }
  function play() {
    if(timer) return pause();
    if(selected===names.length-1) show(0);
    $('watch').innerHTML=svg('M8 5v14m8-14v14')+'Pause';
    function advance() {
      show(first[selected+1]);
      if(selected===names.length-1) pause();
      else timer=setTimeout(advance,5300);
    }
    timer=setTimeout(advance,5300);
  }
  function move(delta) {
    pause();
    if(first[selected+delta]!==undefined) show(first[selected+delta]);
  }
  $('watch').onclick=play;
  $('backward').onclick=()=>move(-1);
  $('forward').onclick=()=>move(1);
  $('inspect').onclick=()=>open(step);
  nodes.forEach((node,i)=>node.onclick=()=>open(i===selected?step:first[i]));
  $('zoom-back').onclick=onMap;
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
  pause();
  return {show,outline,move,pause,index:()=>step};
}
