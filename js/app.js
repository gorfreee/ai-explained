(() => {
  const $ = id => document.getElementById(id);
  const all = selector => [...document.querySelectorAll(selector)];
  const pad = x => String(x).padStart(2,'0');
  const html = (id, value) => { $(id).innerHTML = value; };
  const text = (id, value) => { $(id).textContent = value; };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 801px) and (min-height: 600px)');
  const state = {...labs.defaults,city:'Tokyo',unit:'C',tool:'on',link:'wifi',ip:'v4',protocol:'h2',connection:'cold',
    access:'ok',budget:'full',delivery:'stream'};
  let view='read', current = -1, level = 0, animate = !reduced.matches, running = null, played = false;
  const route = $('route');
  const header = document.querySelector('header');
  const footer = document.querySelector('footer');
  const dialog = document.querySelector('dialog');
  const firstIn = ch => story.find(s=>s.chapter===ch);
  html('route',chapters.map((name,i)=>`<a href="#${firstIn(i).id}">${svg(chapterIcons[i])}${name}</a>`).join(''));
  const links = [...route.children];
  html('journey',story.map(({id,topic,title,copy},i) => {
    const tag = i ? 'h2' : 'h1';
    const [line,accent] = title.split('|');
    return `<section class="step" id="${id}" tabindex="-1" aria-labelledby="title-${id}">
      <div class="copy">
        <div class="eyebrow"><span>${pad(i+1)}</span>${topic}</div>
        <${tag} id="title-${id}">${line} <em>${accent}</em></${tag}>
        <p class="description">${copy[0]}</p>
        ${experiments[id] || ''}
      </div>
      <div class="stage"><div class="scene">${visual(id)}</div></div>
    </section>`;
  }).join(''));
  const steps = all('.step');
  const scenes = all('.scene');
  const descriptions = all('.description');
  const levels = [...$('levels').children];
  const indexFor = hash => story.findIndex(s=>hash==='#'+s.id);
  const active = () => Math.max(0,current);

  function setMotion(value) {
    animate = value;
    document.documentElement.classList.toggle('still', !value);
    $('motion').setAttribute('aria-pressed', value);
    $('motion').title = value ? 'Pause motion' : 'Enable motion';
    if (!value && running) finish();
    if (!value) explorer.pause();
    schedule();
  }
  $('motion').onclick = () => setMotion(!animate);
  reduced.addEventListener('change',e=>setMotion(!e.matches));
  levels.forEach((button,i)=>button.onclick=()=>{
    level = i;
    const index = active();
    const relative = steps[index].getBoundingClientRect().top;
    levels.forEach((b,j)=>b.setAttribute('aria-pressed', i===j));
    refreshCopy();
    if (view==='map') return explorer.show(explorer.index());
    if (view==='read') window.scrollBy({top:steps[index].getBoundingClientRect().top-relative,behavior:'instant'});
    text('status',button.textContent+' explanation. '+descriptions[index].textContent);
    schedule();
  });

  function openPanel(kind) {
    const map = kind === 'map';
    const index = view==='map'?explorer.index():active();
    explorer.pause();
    text('dialog-title',map ? 'All steps' : 'Sources & scope');
    const references = keys => keys.map(k=>`<a target="_blank" rel="noopener noreferrer" href="${sources[k][1]}">${sources[k][0]}</a>`).join('');
    let output = '';
    if (!map) output = `<p>One possible cloud chat session, starting in Chrome on a desktop. The sequence, equipment and prompts are illustrative. No live assistant or weather provider receives your message.</p>
      <p>Standards describe protocols. Vendor guides show specific implementations. The scores, timings, addresses and weather are examples. The byte counts, merges and softmax calculations run locally.</p>
      <h3>This step · ${story[index].topic}</h3>${references(story[index].refs)}`;
    chapters.forEach((name,i)=>{
      output += map ? '<details '+(story[index].chapter===i?'open':'')+'><summary>'+svg(chapterIcons[i])+name+'</summary>' : '<h3>'+name+'</h3>';
      const group = story.filter(s=>s.chapter===i);
      output += map ? group.map(s=>{
        const j=story.indexOf(s);
        return `<a href="#${s.id}" ${index===j?'aria-current="step"':''}><span>${pad(j+1)}</span>${document.querySelector('#tree a[href="#'+s.id+'"]').lastChild.textContent}</a>`;
      }).join('')+'</details>' : references([...new Set(group.flatMap(s=>s.refs))]);
    });
    html('contents',output);
    dialog.showModal();
    dialog.scrollTop = 0;
    if (map) dialog.querySelector('[aria-current]').scrollIntoView({block:'center',behavior:'instant'});
  }
  $('sources').onclick = ()=>openPanel('sources');
  $('all-steps').onclick = ()=>openPanel('map');
  $('review').onclick = $('overview-link').onclick = ()=>changeView('map',active());
  $('explore').onclick = ()=>{ if(view!=='map') changeView('map',active()); };
  $('read').onclick = ()=>changeView('read',view==='map'?explorer.index():active());
  dialog.querySelector('button').onclick = ()=>dialog.close();
  dialog.onclick = e=>{if(e.target===dialog)dialog.close();};

  function changeView(next,index,record=true) {
    explorer.pause();
    const isMap=next==='map', focus=next==='focus';
    if(record && next!==view) {
      history.replaceState(null,'',view==='map'?'#map/'+story[explorer.index()].id:location.href);
      history.pushState(null,'','#'+(next==='read'?'':next+'/')+story[index].id);
    }
    view=next;
    document.body.dataset.view=view;
    $('map').hidden=!isMap;
    $('journey').hidden=isMap;
    $('outline').hidden=!focus;
    footer.hidden=isMap;
    $('route').hidden=isMap;
    $('explore').setAttribute('aria-pressed',next!=='read');
    $('read').setAttribute('aria-pressed',next==='read');
    $('explore').title=focus?'Return to journey map':'Explore journey';
    document.querySelector('.skip').href=isMap?'#map-title':'#journey';
    if(isMap) {
      explorer.show(index);
      $('map-title').focus({preventScroll:true});
      return;
    }
    current=-1;
    jump(index,true);
  }
  function loadView() {
    const [mode,id]=location.hash.slice(1).split('/');
    const i=indexFor('#'+(id || mode));
    const next=mode==='focus'?'focus':mode==='map'||i<0?'map':'read';
    changeView(next,Math.max(0,i),false);
  }
  history.scrollRestoration='manual';
  addEventListener('hashchange',loadView);
  function jump(index,instant=false) {
    if (!steps[index]) return;
    if (dialog.open) dialog.close();
    if(view==='map') return changeView('focus',index);
    const el = steps[index];
    if(view==='focus') {
      steps.forEach((s,i)=>s.classList.toggle('active',i===index));
      explorer.outline(index);
    }
    const delta = view==='focus'?-window.scrollY:el.getBoundingClientRect().top-header.offsetHeight;
    const far = Math.abs(delta)>innerHeight*1.65;
    el.focus({preventScroll:true});
    window.scrollBy({top:delta,behavior:!instant && animate && !far ? 'smooth':'instant'});
    history.replaceState(null,'','#'+(view==='focus'?'focus/':'')+el.id);
    schedule();
  }
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (a.hash==='#map') {
      e.preventDefault();
      changeView('map',0);
      return;
    }
    if (a.matches('.skip')) {
      e.preventDefault();
      $(a.hash.slice(1)).focus({preventScroll:true});
      return;
    }
    const index = indexFor(a.hash);
    if (index!==-1) { e.preventDefault(); jump(index); }
  });
  document.addEventListener('keydown',e=>{
    if (dialog.open || e.altKey || e.metaKey || e.ctrlKey || e.target.matches('input,select,textarea')) return;
    if(e.key==='Escape' && view==='focus') changeView('map',active());
    if (['ArrowLeft','ArrowRight'].includes(e.key)) {
      e.preventDefault();
      if(view==='map') return explorer.move(e.key==='ArrowRight'?1:-1);
      jump(active()+(e.key==='ArrowRight'?1:-1));
    }
  });
  $('prev').onclick = ()=>jump(active()-1);
  $('next').onclick = ()=>jump(active()+1);
  $('scroll').onclick = ()=>jump((active()+1)%story.length);

  // The actual document remains scrollable. Only scenes near the viewport are pinned.
  let pending = false;
  function schedule() {
    if (pending) return;
    pending=true;
    requestAnimationFrame(track);
  }
  function track() {
    pending=false;
    if(view==='map') return;
    const top=header.offsetHeight;
    const height=innerHeight-top-footer.offsetHeight;
    const center=top+height/2;
    const rects=steps.map(s=>s.getBoundingClientRect());
    let index=0;
    rects.forEach((r,i)=>{
      if(view==='focus' && !steps[i].classList.contains('active')) return;
      if (r.top<=center) index=i;
      if (r.bottom < -height || r.top > innerHeight+height) return;
      const offset = center-r.top-r.height/2;
      const progress = Math.max(-1,Math.min(1,offset/r.height));
      const pin = view==='read' && desktop.matches && r.height<=height+8 && animate;
      const opacity = pin ? Math.min(1, Math.max(0,(.58-Math.abs(progress))*3.85)) : 1;
      const scene=scenes[i];
      scene.style.opacity=opacity;
      scene.style.transform=pin ? `translate3d(0,${offset*.92}px,0) scale(${1+progress*.27})` : '';

    });
    if (current!==index) {
      current=index;
      refreshLabs();
      const ch=story[index].chapter;
      steps.forEach((s,i)=>s.classList.toggle('active',i===index));
      links.forEach((a,i)=>{
        if (ch===i) a.setAttribute('aria-current','step');
        else a.removeAttribute('aria-current');
        a.classList.toggle('past',i<ch);
      });
      const link=links[ch];
      const left = link.getBoundingClientRect().left;
      if (left<0 || left+link.offsetWidth>innerWidth) route.scrollBy({left:left+(link.offsetWidth-innerWidth)/2,behavior:animate?'smooth':'instant'});
      $('prev').disabled=!index;
      $('next').disabled=index===story.length-1;
      html('counter','<b>'+pad(index+1)+'</b> / '+story.length);
      text('cue',index===story.length-1?'Back to start':'Scroll to explore');
      if (view==='read' && (index!==0 || location.hash)) history.replaceState(null,'','#'+story[index].id);
    }
    const position = index+Math.max(0,Math.min(1,(top-rects[index].top)/rects[index].height));
    footer.style.setProperty('--progress',index===story.length-1?1:position/(story.length-1));
    if(story[index].id==='stream' && !played && $('answer').getBoundingClientRect().top < innerHeight*.82) {
      animate ? play() : finish();
    }
  }
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  new ResizeObserver(schedule).observe($('journey'));

  // A single carrier with opposite phases, so each button has a visible effect.
  const bits=[1,0,1,1];
  function drawLab(id) {
    if (!labs.views[id]) return;
    const lab=$(id).querySelector('.lab');
    const markup=labs.views[id](state,bits);
    if (lab.rendered===markup) return;
    lab.innerHTML=markup;
    lab.rendered=markup;
  }
  // Draw only the active scene and its neighbors in the scrolling reader.
  function refreshLabs() {
    const index=active();
    for (const step of story.slice(Math.max(0,index-1),index+2)) drawLab(step.id);
  }
  function renderBits() {
    [...$('bits').children].forEach((b,i)=>{
      b.textContent=bits[i];
      b.setAttribute('aria-label','Bit '+(i+1)+', value '+bits[i]+'. Flip bit');
      b.setAttribute('aria-pressed',bits[i]===1);
    });
    $('phase').setAttribute('d',phasePath(bits));
    text('received','Decoded at receiver · '+bits.join(' '));
  }
  [...$('bits').children].forEach((b,i)=>b.onclick=()=>{
    bits[i]=1-bits[i];
    renderBits();
    drawLab('receiver');
  });
  renderBits();
  // Reserve each diagram's intrinsic height before scrolling to deep links.
  Object.keys(labs.views).forEach(drawLab);
  const events=['The controller writes the report into RAM.','An interrupt alerts a CPU core.','Driver code reads the button bit from RAM.'];
  let event=0;
  $('trace-cpu').onclick=()=>{
    event=(event+1)%events.length;
    $('bus').dataset.event=event;
    text('bus-message',(event+1)+' / 3 · '+events[event]);
    text('trace-cpu',event===2?'Replay transfer':'Next signal');
  };
  // Network branch experiments
  const timers = new Map();
  function sequence(key,fn,ms) {
    clearTimeout(timers.get(key));
    timers.set(key,setTimeout(fn,ms));
  }
  $('press').onclick=()=>{
    $('pulse').classList.remove('play');
    void $('pulse').getBoundingClientRect();
    $('pulse').classList.add('play');
    text('report','Button 1 = down · HID bit 1');
    sequence('input',()=>text('report','Button 1 = up · HID bit 0 · delivered to Chrome'),850);
  };
  $('dispatch').onclick=()=>{
    $('chrome').classList.remove('run');
    void $('chrome').offsetHeight;
    $('chrome').classList.add('run');
    text('dispatch','Click handled · replay');
  };
  function refreshCopy() {
    descriptions.forEach((el,j)=>{
      const s=story[j];
      el.textContent=(state.link==='wired' && s.wired?s.wired:s.copy)[level];
    });
    document.querySelector('#antenna .eyebrow').lastChild.textContent=state.link==='wired'?'Ethernet cable':'Laptop antenna';
    $('title-antenna').innerHTML=state.link==='wired'?'Electrical signals <em>in copper</em>':'Modulating a <em>radio signal</em>';
    $('title-receiver').innerHTML=state.link==='wired'?'Recovering bits <em>from copper</em>':'Recovering bits <em>from radio</em>';
    $('title-wifi').innerHTML=state.link==='wired'?'Forwarding an <em>Ethernet frame</em>':'Checking a <em>Wi-Fi frame</em>';
    document.querySelector('#wifi .eyebrow').lastChild.textContent=state.link==='wired'?'Ethernet switch':'Wi-Fi · 802.11';
  }
  function network() {
    refreshCopy();
    const warm=state.connection==='warm';
    html('dns-route',diagram([['Chrome',0],['DNS',2],[warm?'Live stream':'IP address',3]],warm,false));
    html('ip-route',diagram([['Computer',0],['Gateway',1],['ISP',2]],false,false));
    html('resolution',warm ? rows([['Connection pool','Open HTTPS connection'],['DNS','No fresh query required'],['Next','Send on an existing stream-capable connection']]) :
      rows([['Hostname','chat.example'],['Resolver','Cache miss · follow DNS referrals'],['Example result','203.0.113.8']]));
    const wired=state.link==='wired';
    $('antenna').classList.toggle('wired',wired);
    $('cable-demo').hidden=!wired;
    $('radio-demo').hidden=wired;
    for (const [id,label] of [['antenna',wired?'Ethernet cable':'Laptop antenna'],['wifi',wired?'Ethernet switch':'Wi-Fi · 802.11']]) {
      document.querySelector('#tree a[href="#'+id+'"]').lastChild.textContent=label;
    }
    $('wifi').classList.toggle('wired',state.link==='wired');
    text('radio',state.link==='wifi'?'802.11 · Radio to access point':'Ethernet · A cable replaces the radio hop');
    html('mapping',state.ip==='v4'?rows([['Your computer','192.168.1.7 : 51300'],['Router after NAT','198.51.100.4 : 62010'],['Destination','203.0.113.8 : 443']]):
      rows([['Your computer','2001:db8:1::7'],['Routed source · unchanged','2001:db8:1::7'],['Destination','2001:db8:2::8']]));
    html('stack',flow(state.protocol==='h2'?['HTTP/2','TLS','TCP','IP']:['HTTP/3','QUIC + TLS','UDP','IP']));
    text('transport',warm?'Reusing a connection skips a new handshake. Showing the selected protocol stack.':state.protocol==='h2'?'TCP connects, then TLS protects the HTTP stream.':'QUIC integrates the secure handshake and provides reliable streams over UDP.');
    const failed=state.access==='expired', limited=state.access==='limited';
    html('checks',rows([['Session',failed?'Expired':'Signed in'],['Chat access',failed?'Skipped':'Allowed'],['Result',failed?'401 · Sign in again':limited?'429 · Try later':'Accepted · Forward to app']]));
  }
  const ranges = missing=>html('ranges',[1,2,3,4].map(n=>`<span style="--i:${n}" class="${missing&&n===2?'lost':''}">${missing&&n===2?'×':pad(n)}</span>`).join(''));
  ranges(false);
  text('recovery','All four ranges received in order.');
  $('loss').onclick=()=>{
    ranges(true);
    text('recovery','Range 02 missing. Later bytes are waiting…');
    sequence('loss',()=>{ranges(false);text('recovery','Range 02 retransmitted. Ordered delivery resumes.');},1800);
  };
  let offline=false;
  $('reroute').onclick=()=>{
    offline=!offline;
    text('servers',offline?'A offline · B handling 5 · C handling 3 · choose C':'A handling 2 · B handling 5 · C handling 3 · choose A');
    text('reroute',offline?'Restore server A':'Take a server offline');
  };
  text('servers','A handling 2 · B handling 5 · C handling 3 · choose A');

  // Experiments use only predefined text and numeric values.
  $('merge').oninput=()=>{
    const limit=Number($('merge').value);
    const message=journey.question(state.city);
    const tokens=journey.tokenize(message,limit);
    text('merge-value',limit+' / '+journey.ruleCount);
    html('pieces',tokens.map(t=>`<span><b>${t.label}</b>${t.id}</span>`).join(''));
    text('count',tokens.length+' tokens · '+journey.encode(message).length+' bytes');
    schedule();
  };
  $('jobs').oninput=()=>{
    const n=Number($('jobs').value);
    text('jobs-value',n);
    html('batch',Array.from({length:12},(_,i)=>`<span style="--i:${i}" class="${i===n?'mine':i<n?'taken':''}">${i===n?'Yours':i<n?'Busy':'Free'}</span>`).join(''));
    text('wait','Your request starts in round '+(1+Math.floor(n/3))+'.');
  };
  $('jobs').oninput();
  $('vectors').onclick=()=>{
    const expanded=$('gpu').classList.toggle('expanded');
    $('embedding').hidden=!expanded;
    $('vectors').setAttribute('aria-expanded',expanded);
    text('vectors',expanded?'Show processor':'Show token vectors');
    schedule();
  };
  function bars(names,weights) {
    return names.map((label,i)=>{
      const pct=(weights[i]??0)*100;
      return `<div class="bar"><span>${label}</span><i><b style="width:${pct}%"></b></i>${i>=weights.length?'masked':pct.toFixed(1)+'%'}</div>`;
    }).join('');
  }
  function attention() {
    const labels=['What’s','the','weather','in',state.city];
    const logits=[[1],[1,.2],[1.5,0,2],[0,0,2,1],[.2,0,2.1,1,1.8]];
    function select(i) {
      [...$('words').children].forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
      html('weights',bars(labels,journey.softmax(logits[i])));
    }
    $('words').replaceChildren(...labels.map((label,i)=>{
      const button=document.createElement('button');
      button.textContent=label;
      button.onclick=()=>select(i);
      return button;
    }));
    select(2);
  }
  let candidates, probabilities;
  $('temp').oninput=()=>{
    candidates=state.tool==='on'?['[call]','I','Let']:['I','Sorry','The'];
    probabilities=journey.softmax([2.5,1.4,.6],Number($('temp').value));
    text('temp-value',Number($('temp').value).toFixed(1));
    html('scores',bars(candidates,probabilities));
    text('picked','Try sampling several times.');
  };
  let draws=0;
  $('sample').onclick=()=>{
    let r=Math.random();
    const i=probabilities.findIndex(p=>(r-=p)<=0);
    text('picked','Draw '+(++draws)+' · '+candidates[i<0?2:i]);
  };
  const response = ()=>journey.reply({...state,unit:state.budget==='short'?'C':state.unit});
  function updatePath() {
    const message=journey.question(state.city);
    all('.question').forEach(el=>el.textContent=message);
    const body=JSON.stringify({chat:'demo',message});
    text('body',body);
    text('bytes',journey.encode(body).length+' bytes');
    const pref='Use '+(state.unit==='C'?'Celsius':'Fahrenheit')+', please.';
    const enabled=state.tool==='on', short=state.budget==='short';
    html('prompt',rows([['System','Never invent a weather report.'],['Developer','Use Celsius unless asked otherwise.'],['Earlier user',short?'Omitted from input':pref],['Tools',enabled?'weather(city)':'None'],['User',message]]));
    html('history',rows([['Older preference',short?'Omitted · '+pref:pref],['Current question',message],['Units for the answer',short?'Default · Celsius':state.unit==='C'?'Celsius':'Fahrenheit']]));
    $('merge').oninput();
    $('temp').oninput();
    attention();
    html('embedding',matrix(journey.tokenize(message)));
    const {reading,sky}=journey.lookup(state.city,short?'C':state.unit);
    html('tool-route',diagram(enabled ? [['Model',5],['App',3],['Weather',6]] : [['Model',5],['No tool',6],['Reply',7]],!enabled,enabled));
    html('lookup',enabled?rows([['Model requests','weather("'+state.city+'")'],['App checks','Allowed city · approved tool'],['Tool returns',reading+' · '+sky]]):
      rows([['Tool list','Empty'],['Lookup','Skipped'],['Evidence','No current reading available']]));
    html('turn',rows([['User',message],['Tool result',enabled?reading+' · '+sky:'No report'],['Assistant',response()]]));
    text('final',response()+' (Simulation)');
    refreshLabs();
    resetPlayback();
  }
  $('change').onclick=()=>{
    const cities=['Tokyo','Madrid','London'];
    state.city=cities[(cities.indexOf(state.city)+1)%cities.length];
    updatePath();
    text('status',journey.question(state.city));
  };
  function refreshOptions() {
    all('[data-key]').forEach(button=>button.setAttribute('aria-pressed',state[button.dataset.key]===button.dataset.value));
  }
  all('[data-key]').forEach(b=>b.onclick=()=>{
    const {key,value}=b.dataset;
    state[key]=value;
    refreshOptions();
    refreshLabs();
    if (key==='delivery') { resetPlayback(); play(); }
    else if (['unit','tool','budget'].includes(key)) updatePath();
    else if (['link','ip','connection','access','protocol'].includes(key)) network();
    schedule();
  });

  function resetPlayback() {
    cancelAnimationFrame(running);
    running=null;
    played=false;
    $('progress').value=0;
    text('answer','Ready for the first bytes.');
    text('timing','Simulated duration · 4 seconds');
    text('play','Play reply');
  }
  function finish() {
    cancelAnimationFrame(running);
    running=null;
    played=true;
    $('progress').value=1;
    text('answer',response());
    text('timing',state.delivery==='stream'?'First text at 0.4 s · finished at 4 s':'All text appears at 4 s');
    text('play','Replay');
  }
  function play() {
    if (!animate) return finish();
    if(running) {
      cancelAnimationFrame(running);
      running=null;
      text('play','Restart');
      return;
    }
    const start=performance.now(), answer=response();
    played=true;
    text('play','Stop');
    let previous=-1;
    function frame(now) {
      const elapsed=now-start;
      if(elapsed>=4000) return finish();
      const chunk=Math.floor(elapsed/400);
      if (previous!==chunk) {
        text('answer',state.delivery==='stream' && chunk ? answer.slice(0,Math.ceil(answer.length*chunk/10)):'Waiting for text…');
        text('timing',(chunk*.4).toFixed(1)+' s of 4 s');
        previous=chunk;
      }
      $('progress').value=elapsed/4000;
      running=requestAnimationFrame(frame);
    }
    frame(start);
  }
  $('play').onclick=play;
  $('finish').onclick=finish;
  refreshOptions();
  updatePath();
  const explorer=createExplorer({state,advanced:()=>level===1,reply:response,motion:()=>animate,
    open:index=>changeView('focus',index),onMap:()=>changeView('map',active())});
  network();
  setMotion(animate);
  loadView();
  document.fonts.ready.then(schedule);
})();
