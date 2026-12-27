// Shared inputs connect adjacent demonstrations, including direct links.
const labs = (() => {
  const repeat = (n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const binary = n=>n.toString(2).padStart(8,'0');
  const hex = n=>n.toString(16).padStart(2,'0').toUpperCase();
  const tag = (x,y,t,hot=false)=>`<text x="${x}" y="${y}" class="${hot?'bright':''}">${t}</text>`;
  const graph = (alt,h,body)=>`<svg role="img" aria-label="${alt}" class="lab-graph" viewBox="0 0 480 ${h}">${body}</svg>`;
  const box = (x,y,w,h,hot=false)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" class="${hot?'selected':'panel'}"/>`;
  const bits = str=>'<div class="bit-row">'+[...str].map((b,i)=>`<b style="--i:${i}" class="${b==='1'?'on':''}">${b}</b>`).join('')+'</div>';
  const strip = (cells,index=-1)=>'<div class="lab-strip">'+cells.map((c,i)=>`<span class="${i===index?'on':''}">${c}</span>`).join('')+'</div>';
  const result = t=>`<div class="lab-result">${t}</div>`;
  const input = s=>s.char==='city'?s.city[0]:s.char;
  const bytes = s=>journey.encode(input(s));
  const controls = {
    logic:['button',['Released','Pressed']],
    binary:['char',['W','’','City initial'],['W','’','city']],
    dram:['charge',['Stored','Leaking','Refreshed']],
    layers:['wrap',['Request','Transport','IP','Frame']],
    coding:['errors',['No errors','One error','Two errors']],
    receiver:['link',['Wi-Fi','Ethernet'],['wifi','wired']],
    optics:['pulse',['1011','0100']],
    forwarding:['target',['Service','Other network']],
    backbone:['route',['Regional','Overseas']],
    backend:['model',['Small model','Large model']],
    retrieval:['search',['No search','Search files']],
    storage:['precision',['16 bits','8 bits','4 bits']],
    parallel:['workers',['1 unit','4 units','16 units']],
    position:['pos',['First','Second','Third']],
    multiply:['x',['x = 1','x = 2','x = 3']],
    blocks:['layer',['Attention','Network','Next layer']],
    distributed:['split',['By matrix','By layer']],
    kvstore:['extra',['+1 token','+2 tokens','+3 tokens']],
    generate:['generated',['1 token','2 tokens','3 tokens','4 tokens']],
    reasoning:['effort',['Direct','Extra computation']],
    execution:['tool',['With tool','Without tool'],['on','off']],
    detokenize:['part',['First byte','Two bytes','Three bytes']],
    display:['color',['White','Green','Amber']]
  };
  const defaults = Object.fromEntries(Object.values(controls).map(([k,v,values])=>[k,values?.[0]??'0']));
  Object.assign(defaults,{button:'1',wrap:'3',errors:'1',workers:'1',part:'2',generated:'2',color:'1'});
  const views = {
    logic(s) {
      const down=+s.button;
      return instrument('Left button · bit zero',bits('0000010'+down)+
        graph('Isolating the last bit with AND',138,
          signal('M52 32H192M52 102H192M300 67H427')+
          '<path class="selected" d="M192 12h52a55 55 0 0 1 0 110h-52Z"/>'+
          tag(240,74,'AND',true)+tag(53,21,down)+tag(53,91,1)+tag(420,55,down,true))+
        result('Report AND 00000001 = '+down), 'The middle button stays pressed here. The mask ignores it and isolates the left button.');
    },
    binary(s) {
      const c=input(s), q=journey.question(s.city), i=s.char==='city'?q.indexOf(s.city):q.indexOf(c);
      return instrument('UTF-8 · '+journey.encode(q).length+' bytes',
        `<div class="excerpt">${q.slice(0,i)}<mark>${c}</mark>${q.slice(i+1)}</div>`+
        result('U+'+hex(c.codePointAt(0)).padStart(4,'0')+' → '+bytes(s).join(' · '))+
        bytes(s).map(b=>bits(binary(b))).join(''), 'Each row is one byte. The numbers above the bits are decimal byte values.');
    },
    dram(s) {
      const b=bytes(s)[0], str=binary(b);
      return instrument('First byte of '+input(s)+' · '+b,
        graph('Charge in eight memory cells for '+str,216,
          '<path d="M14 28H466"/>'+repeat(8,i=>{
            const x=30+i*60, one=str[i]==='1', h=one?(s.charge==='1'?47:83):6;
            return `<path d="M${x} 28v22m-10 0h20m-20 6h20m-10 0v19"/>`+
            box(x-20,75,40,100,one)+`<rect class="fill-cell" x="${x-13}" y="${168-h}" width="26" height="${h}" rx="3"/>`+tag(x,207,str[i],one);
          }))+result(['Charge written','Less charge · same bits','Charge restored'][s.charge]),
        'Fill level represents charge. The highlighted cells encode ones in this illustration.');
    },
    layers(s) {
      const h3=s.protocol==='h3';
      const layers=['HTTP request',h3?'UDP + protected QUIC':'TCP + TLS data','IP packet',s.link==='wired'?'Ethernet frame':'Wi-Fi frame'];
      let inside='<b>Protected data</b>';
      for(let i=1;i<=+s.wrap;i++) inside=`<div class="wrapper">${layers[i]}${inside}</div>`;
      return instrument('One link · '+(h3?'HTTP/3':'HTTP/2'),
        +s.wrap?inside:'<div class="excerpt">'+journey.question(s.city)+'</div>',
        ['Plaintext at the browser before encryption.','Transport carries encrypted application data.','The IP header includes the destination address.','The outer frame is replaced at the next routed hop.'][s.wrap]);
    },
    coding(s) {
      const group=['111','101','001'][s.errors];
      return instrument('Error correction · sample bit',
        graph('Three copies of one, majority vote gives '+(+s.errors===2?0:1),218,
          repeat(3,i=>{
            const y=40+68*i;
            return signal(`M67 108H100L168 ${y}H313L381 108H408`)+
              box(172,y-24,54,48)+tag(199,y+7,1)+box(254,y-24,54,48,group[i]==='0')+tag(281,y+7,group[i]);
          })+box(8,79,60,58,true)+tag(38,115,1,true)+box(408,79,64,58,true)+tag(440,115,+s.errors===2?0:1,true))+
        result(+s.errors===2?'Two flips change the majority to 0.':'The majority still reads 1.'),'Left to right · source bit, copies sent, copies received, majority vote.');
    },
    receiver(s,pattern) {
      if(s.link==='wired') return instrument('Voltage difference',rows([['Wire A','+0.8 V + 0.2 V noise'],['Wire B','−0.8 V + 0.2 V noise'],['Difference','1.0 − (−0.6) = 1.6 V']]),'Equal interference cancels in this idealized example.');
      return instrument('Receiver · sample from antenna',
        graph('Received phases and sampled signs',206,
          '<path d="M0 68H480"/><path class="wave-data" d="'+phasePath(pattern)+'"/>'+
          pattern.map((b,i)=>`<path stroke-dasharray="4 5" d="M${120*i+15} ${b?20:116}V152h45"/>`+tag(120*i+60,185,b?'1':'0',true)).join(''))+
          result('Recovered bits · '+pattern.join(' ')),'The first peak points up for 1 and down for 0. Flip a bit at the <a href="#antenna">antenna</a> to change the received signal.');
    },
    optics(s) {
      const str=+s.pulse?'0100':'1011';
      return instrument('Optical power · sample pattern',bits(str)+graph('High and low light levels along an optical link',194,
        '<path d="M5 50H475M5 114H475" stroke-width="9"/>'+
        repeat(4,i=>{
          const x=120*i+5, on=str[i]==='1';
          return `<rect x="${x}" y="67" width="110" height="30" rx="15" class="flash" style="opacity:${on?1:.1}"/>`+tag(x+55,162,on?'High':'Low',on);
        })+signal('M5 82H475'))+result('Receiver output · '+str),'A bright interval represents 1 in this example. The diagram shows successive intervals of the signal.');
    },
    forwarding(s) {
      const port=+s.target;
      return instrument('Example forwarding table',
        graph('Selected output port '+(port+1),172,
          repeat(2,i=>{
            const y=44+84*i, path='M105 86H210L310 '+y+'H361';
            return (i===port?signal(path):`<path d="${path}" opacity=".24"/>`)+box(360,y-29,112,58,i===port)+tag(416,y+7,'Port '+(i+1),i===port);
          })+box(6,57,120,58)+tag(66,93,'Packet'))+
        rows([['Destination',port?'192.0.2.9':'203.0.113.8'],['203.0.113.0/24','Port 1'],['Default','Port 2']]),'The specific route takes priority over the default route.');
    },
    backbone(s) {
      const ocean=+s.route;
      return instrument('Example route · independent of city',graph('Regional and submarine fibre routes',238,
        '<path fill="#142c38" d="M2 91h476v139H2Z"/><path fill="#25382b" d="M2 65h158l48 128h136l60-128h74v167H2Z"/>'+
        (ocean?signal('M40 65H160L208 193H344L404 65H440'):signal('M40 65H150'))+
        tag(45,34,'ISP',true)+tag(145,34,'Peer',!ocean)+tag(416,34,'Peer',!!ocean)+tag(280,128,'Ocean')+
        (ocean?repeat(3,i=>`<circle class="flash" cx="${230+46*i}" cy="193" r="6"/>`):'')),
        ocean?'Optical amplifiers boost the signal along the submarine link.':'The two networks exchange traffic locally. No ocean crossing is needed.');
    },
    backend(s) {
      return instrument('Accepted request · model selection',diagram([['Adapter',1],['RAM',4],['CPU',5]],false,false)+
        rows([['Chat ID','demo'],['Message',journey.question(s.city)],['Model pool',+s.model?'Large · workers B and C':'Small · worker A']]),'Example allocation only. Both pools use the same scripted weather answer.');
    },
    retrieval(s) {
      return instrument('Document search · optional',diagram([['Question',0],['Files',4],['Context',5]],!+s.search,false)+
        rows([['Location',s.city],['Climate note',+s.search?'Included · seasonal patterns':'Skipped'],['Current reading','Still unknown']]),'A seasonal average cannot establish today’s temperature.');
    },
    storage(s) {
      const n=[16,8,4][s.precision];
      return instrument('Example model · 8 billion weights',
        graph('Weight storage at '+n+' bits per weight',177,
          repeat(16,i=>box(6+i*29.5,31,24,90,i<n))+tag(240,164,n+' GB of weights',true))+
        result('8 billion × '+n+' bits ÷ 8 = '+n+' GB'),
        'Raw decimal size only. Lower precision can change model quality and may require extra scale information.');
    },
    parallel(s) {
      const workers=[1,4,16][s.workers];
      return instrument('16 independent blocks',
        graph('Blocks running together in the first round',252,repeat(16,i=>{
          const x=88+i%4*78,y=5+Math.floor(i/4)*62;
          return box(x,y,70,54,i<workers)+tag(x+35,y+34,1+Math.floor(i/workers),i<workers);
        }))+result(16/workers+' rounds · '+workers+' active at once'),
        'Each number is the round in which that block runs. This ideal example ignores data transfers and scheduling overhead.');
    },
    position(s) {
      const i=+s.pos, x=Math.sin(i), y=Math.cos(i);
      return instrument('Same token at three positions',strip(['the','the','the'],i)+
        rows([['Starting pair','[ 0.20, 0.40 ]'],['Position '+i,'[ '+x.toFixed(2)+', '+y.toFixed(2)+' ]'],['Sum','[ '+(.2+x).toFixed(2)+', '+(.4+y).toFixed(2)+' ]']]),'Only two coordinates are shown. Positions start at zero.');
    },
    multiply(s) {
      const a=+s.x+1;
      return instrument('Input × weights = output',
        graph('Two input values times a two by two matrix',179,
          [[a,2],[2,1],[1,3],[2*a+2,a+6]].map((v,i)=>v.map((n,j)=>{
            const x=[6,185,185,365][i]+j*56,y=[56,25,87,56][i];
            return box(x,y,50,52,i===3)+tag(x+25,y+33,n,i===3);
          }).join('')).join('')+tag(149,90,'×')+tag(329,90,'='))+
        result(a+' × 2 + 2 × 1 = '+(2*a+2))+
        result(a+' × 1 + 2 × 3 = '+(a+6)),'Each line uses one column of the middle matrix. The weights stay fixed.');
    },
    blocks(s) {
      return instrument('One block and its output',
        graph('Attention and feed-forward network with residual connections',278,
          repeat(3,i=>{
            const y=8+93*i;
            return (i<2?signal('M240 '+(y+64)+'v29')+`<path d="M108 ${y+9}h-36v68h160"/>`+tag(240,y+85,'+',true):'')+
              box(108,y,264,61,+s.layer===i)+tag(240,y+37,['Attention','Feed-forward','Next block'][i],+s.layer===i);
          })),['Attention mixes information across positions.','The same network transforms each position separately.','The updated vectors continue to the next layer.'][s.layer]+' Side paths add the input back in. Normalization is omitted here.');
    },
    distributed(s) {
      const pipeline=+s.split;
      return instrument('Two GPU workers',graph('Two ways to distribute model computation',215,
        (pipeline?signal('M197 105H283'):signal('M98 142V186H380V142')+tag(240,176,'Sum',true))+
        repeat(2,i=>{
          const x=5+278*i;
          return box(x,22,191,120,true)+tag(x+96,63,'GPU '+(i+1),true)+tag(x+96,108,pipeline?['Layers 1–4','Layers 5–8'][i]:['Part A · 6','Part B · 2'][i]);
        }))+result(pipeline?'Layer 4 output → layer 5 input':'Partial outputs · 6 + 2 = 8'),
        pipeline?'The workers run successive parts of an eight-layer example.':'Both workers calculate part of the same output value.');
    },
    kvstore(s) {
      const n=+s.extra+1;
      return instrument('Cache · four input tokens',graph('Reusable cache entries and the new token',177,
        ['K','V'].map((name,row)=>tag(18,51+row*75,name)+repeat(7,i=>{
          const x=44+i*62,y=11+row*75;
          return box(x,y,53,64,i===3+n)+(i<4+n?tag(x+26,y+40,i+1,i===3+n):'');
        })).join(''))+result((n+3)+' earlier positions reused · 1 added'),'Each column holds a key and a value for one position in this head. The newest entry is highlighted.');
    },
    generate(s) {
      const tokens=journey.tokenize(s.tool==='on'?'call':'I can'), n=+s.generated+1;
      return instrument('Scripted opening · '+(s.tool==='on'?'tool request':'reply'),
        strip(tokens.slice(0,4).map((t,i)=>i<n?t.label:'…'),n-1)+
        graph('New token feeds back into the next prediction',156,signal('M80 55H400V129H80V55')+
        box(10,26,145,60)+tag(82,64,'Context')+box(180,26,120,60)+tag(240,64,'Model')+box(325,26,145,60,true)+tag(397,64,'ID '+tokens[n-1].id,true)+tag(240,119,'← append',true)),
        'One character per token in this example. A dot marks a space.');
    },
    reasoning(s) {
      return instrument('Illustrative computation time',
        graph('Relative delay before visible output',172,
          tag(83,40,'Request')+tag(388,40,'Visible text')+
          box(16,71,448,42)+box(16,71,+s.effort?253:54,42,true)+
          tag(+s.effort?143:43,149,+s.effort?'More processing':'Start',true)),
        'Green shows processing before the first visible text. Extra processing does not supply a weather reading.');
    },
    execution(s) {
      const on=s.tool==='on';
      const weather=journey.lookup(s.city,s.budget==='short'?'C':s.unit);
      return instrument('Weather service · simulation',diagram([['Runtime',3],['Weather',6],['Result',4]],!on,false)+
        rows([['Call ID',on?'demo-01':'None'],['Argument',on?s.city:'No request'],['Observation',on?weather.reading+' · '+weather.sky:'Unavailable']]),
        on?'The runtime matches the observation to demo-01.':'Tool access is off. No external lookup occurs.');
    },
    detokenize(s) {
      const count=+s.part+1, word=s.tool==='on'?'It':'I can';
      const pieces=journey.tokenize('’',0).slice(0,count);
      const decoder=new TextDecoder();
      const out=pieces.map(t=>decoder.decode(Uint8Array.from(t.bytes),{stream:true})).join('');
      return instrument('Byte-level tokens · reply excerpt',strip(pieces.map(t=>'ID '+t.id))+
        result('Hex · '+pieces.map(t=>hex(t.bytes[0])).join(' '))+
        '<div class="excerpt">'+word+'<mark>'+out+'</mark></div>',
        out?'The apostrophe is complete. The decoder can release it.':'The decoder is holding an incomplete character. More bytes are needed.');
    },
    display(s) {
      const rgb=[[255,255,255],[0,255,0],[255,168,0]][s.color];
      const glyph=['11111','00100','00100','00100','00100','00100','11111'];
      return instrument('First letter of the reply · I',
        graph('Magnified RGB subpixels forming the letter I',253,
          glyph.map((row,y)=>repeat(5,x=>repeat(3,j=>
            `<rect x="${4+43*x+j*13}" y="${5+35*y}" width="10" height="30" rx="3" fill="${['#ff4545','#49ff59','#4b83ff'][j]}" opacity="${row[x]==='1'?.08+.92*rgb[j]/255:.065}"/>`))).join('')+
          '<path d="M235 125h65l-10-10m10 10-10 10"/>'+
          `<text x="390" y="185" style="font:bold 167px serif;fill:rgb(${rgb})">I</text>`)+
        result('R '+rgb[0]+'   G '+rgb[1]+'   B '+rgb[2]),'Individual emitters on the left, perceived colour on the right. The grid is an illustrative glyph.');
    }
  };
  return {views,controls,defaults};
})();
