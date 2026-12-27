// Vector landmarks share a projection and a light source. All labels live in HTML.
const atlasArt = (() => {
  const repeat = (count, draw) => Array.from({length:count}, (_,i)=>draw(i)).join('');
  const defs = `<svg class="inks" aria-hidden="true"><defs>
    ${Object.entries({
      alloy:['#a4b2bb','#4b555f','#222933'], edge:['#64707a','#252c35','#13191e'],
      screen:['#253238','#10191c','#070c11'], neon:['#edffad','#c4ff47','#8dce11'],
      glass:['#8db03d','#354921','#1a2c15'], rim:['#96a4ad','#434d58','#8c9da7']
    }).map(([id,colors])=>`<linearGradient id="${id}" x2="0.8" y2="1">${colors.map((c,i)=>`<stop offset="${i/2}" stop-color="${c}"/>`).join('')}</linearGradient>`).join('')}
    <radialGradient id="orb" cx=".35" cy=".2" r=".8"><stop stop-color="#637481"/><stop offset=".6" stop-color="#253340"/><stop offset=".91" stop-color="#09141e"/><stop offset="1" stop-color="#344b55"/></radialGradient>
    <pattern id="vents" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#303941" stroke="none"/><circle cx="2" cy="2" r="1.1" stroke="none" fill="#060b10"/></pattern>
    <pattern id="keys" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="8" height="8" rx="1" fill="#0b1014" stroke="#66747c" stroke-width=".6"/></pattern>
  </defs></svg>`;
  const led = (x,y,r=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#d0ff53" stroke="none" class="led"/>`;
  const slab = (x,y,w,h,t,top='alloy')=>`<g transform="translate(${x} ${y})">
    <path d="M${-w} 0v${t}l${w} ${h}v${-t}" fill="url(#edge)"/>
    <path d="M${w} 0v${t}l${-w} ${h}v${-t}" fill="#12171e"/>
    <path d="M0 ${-h}L${w} 0 0 ${h} ${-w} 0Z" fill="url(#${top})" stroke="#a3aeb9"/></g>`;
  const laptop = `<g transform="translate(39 86) skewY(24)">
    <path d="M0 0l-9-77q-1-6 5-6h111q5 0 6 6l8 77" fill="url(#rim)" stroke="#d7e1ea"/>
    <g transform="translate(-6 -81) skewX(6)"><rect width="117" height="82" rx="4" fill="#07090a"/>
    <rect x="4" y="5" width="109" height="72" rx="2" fill="url(#screen)"/>
    ${repeat(3,i=>led(11+6*i,12,1.3))}
    <rect x="13" y="26" width="90" height="23" rx="6" fill="#303941"/>
    <path d="M20 34h54m-54 7h30" stroke="#c3cfd5" stroke-width="2.8"/>
    <circle cx="90" cy="37" r="8" fill="url(#neon)" stroke="none"/>
    <path d="M90 41v-8m-4 4 4-4 4 4" stroke="#172402" stroke-width="1.8"/>
    <path d="M89 42l5 19 4-6 7-2Z" fill="white" stroke="black" stroke-width="1.4"/></g></g>
    <g transform="translate(39 86) skewY(24)">
      <path d="M0 0l-34 46v5h125l33-47-3-4" fill="url(#edge)"/>
      <g transform="matrix(1 0 -.74 1 0 0)"><rect width="123" height="46" rx="2" fill="url(#alloy)"/>
      <g transform="translate(6 3) scale(1 .61)"><rect width="110" height="40" fill="url(#keys)"/></g>
      <rect x="45" y="30" width="33" height="13" rx="2" fill="#444d56"/></g></g>
    <g transform="translate(166 152) rotate(34)"><rect width="22" height="33" rx="11" fill="url(#edge)"/><path d="M11 0v14M1 14h20"/>${led(11,7)}</g>`;
  const router = slab(108,115,91,40,17,'edge')+`
    <g transform="translate(24 121) skewY(24)">${repeat(6,i=>led(i*9,4,2.1))}</g>
    <g transform="translate(114 157) skewY(-24)"><rect width="78" height="11" stroke="none" fill="url(#vents)"/></g>
    ${[39,71,150,180].map((x,i)=>`<g transform="translate(${x} ${i===1||i===2?90:105}) rotate(${(i-1.5)*5})"><rect x="-4" y="-75" width="8" height="76" rx="4" fill="url(#edge)"/><rect x="-5" y="-14" width="10" height="14" rx="3" fill="#232e39"/></g>`).join('')}
    <g stroke="#caff49" stroke-width="5" class="lit">${repeat(3,i=>`<path class="broadcast" style="--i:${i}" d="M${97-11*i} ${68-12*i}q${11+i*11} ${-10-10*i} ${22+22*i} 0"/>`)}</g>${led(108,80,4)}`;
  const globe = `<circle cx="110" cy="95" r="77" fill="url(#orb)" stroke="#9eadb8"/>
    <g transform="rotate(18 110 95)" stroke="#94b7c8" opacity=".55">
    ${repeat(3,i=>`<ellipse cx="110" cy="95" rx="${17+24*i}" ry="77"/>`)}
    ${repeat(7,i=>`<ellipse cx="110" cy="${32+i*21}" rx="${Math.sqrt(77**2-((i-3)*21)**2)}" ry="9"/>`)}
    </g><g stroke="#cfff55" stroke-width="1.6" class="lit">
    <path d="M44 120Q7 7 110 57Q188 -14 170 130Q91 4 44 120Q110 201 170 130"/>
    <path d="M110 57Q142 143 44 120M110 57Q90 121 170 130"/>
    </g>${[[44,120],[110,57],[170,130],[114,104],[78,79]].map(([x,y])=>led(x,y,4)).join('')}`;
  const rack = (x,y)=>`<g transform="translate(${x} ${y})">
    ${slab(0,0,39,18,109)}
    <g transform="translate(-35 7) skewY(25)">${repeat(8,i=>`<g transform="translate(0 ${i*12})">
    <rect width="31" height="10" fill="url(#screen)" rx="1"/><path d="M4 4h12m-12 3h12" stroke="#60717d"/>${led(25,5,1.6)}</g>`)}</g>
    <g transform="translate(5 26) skewY(-25)"><rect width="28" height="90" fill="url(#vents)" stroke="#2d333b"/></g></g>`;
  const servers = rack(149,26)+rack(101,43)+rack(53,60);
  const stack = repeat(3,i=>`<g class="layer" style="--i:${i}" transform="translate(0 ${-35*i})">
    ${slab(110,128,88,41,9,i===2?'glass':'edge')}
    <g transform="matrix(1 .46 -1 .46 110 95)" stroke="${i===2?'#daff85':'#99b6ca'}" stroke-width="4">
    <path d="M10 15h13m10 0h29M10 28h48M10 41h35M10 54h48"/></g>
    <path d="M24 129l86 40 86-40" stroke="#ceff55" stroke-width="2" class="lit"/></g>`);
  const chip = `<g transform="translate(110 101)">
    ${repeat(4,i=>`<g transform="scale(${i%2?1:-1} ${i<2?1:-1})">
      ${repeat(10,j=>`<path d="M${j*8+5} ${43-j*4}l21 11v7" stroke="#889aa7" stroke-width="3"/>`)}</g>`)}</g>
    ${slab(110,105,87,43,14,'edge')}${slab(110,97,84,42,5,'neon')}${slab(110,89,85,42,7,'screen')}
    ${slab(110,78,62,31,9,'alloy')}
    <g transform="matrix(1 .5 -1 .5 110 78)"><rect x="-23" y="-23" width="46" height="46" rx="3" fill="#222e32" stroke="#d5ff78"/>
    ${repeat(4,i=>repeat(4,j=>`<rect x="${-19+i*10}" y="${-19+j*10}" width="8" height="8" fill="url(#neon)" opacity="${.55+((i+j)%3)*.2}"/>`))}</g>`;
  const weather = `<g transform="translate(120 71)" stroke="#d6ff64" stroke-width="5" class="lit">
    ${repeat(12,i=>`<path transform="rotate(${i*30})" d="M0 -46v-13"/>`)}
    <circle r="33" fill="url(#neon)"/></g>
    <path d="M56 133a26 26 0 0 1 0-52 39 39 0 0 1 76-5 30 30 0 1 1 7 57Z" stroke="#d5e0e8" fill="url(#alloy)"/>
    <g transform="translate(92 110) skewY(13)"><rect width="95" height="51" rx="9" fill="#0c1415" stroke="#93ad9e" stroke-width="2"/>
    <path d="M27 15 15 26l12 10m40-21 12 11-12 10M52 10 41 41" stroke="#cdff49" stroke-width="5"/></g>`;
  const reply = `<g transform="translate(38 57) skewY(-14)">
    <rect x="5" y="6" width="148" height="99" rx="18" fill="url(#alloy)"/>
    <path d="M18 0h111q18 0 18 18v63q0 18-18 18H56l-30 26V99h-8Q0 99 0 81V18Q0 0 18 0Z" fill="url(#screen)" stroke="#b6c8ce" stroke-width="1.6"/>
    <path d="M21 25h102m-102 21h82M21 67h54" stroke="#b6c5cc" stroke-width="6"/>
    <path d="M87 59v16" stroke="#cdff49" stroke-width="5" class="lit"/>
    <circle cx="136" cy="100" r="28" fill="url(#neon)" stroke="#eeffc4"/>
    <path d="M123 101l9 9 18-20" stroke="#172206" stroke-width="6"/></g>`;
  const browser = `<g transform="translate(24 42) skewY(-10)">
    <rect x="6" y="7" width="166" height="117" rx="12" fill="url(#edge)"/>
    <rect width="166" height="117" rx="12" fill="url(#screen)" stroke="#d7e1ea" stroke-width="2"/>
    ${repeat(3,i=>led(14+9*i,13,2.4))}
    <path d="M0 26h166M16 49h91M16 67h68M16 85h38" stroke="#9eafbf" stroke-width="4"/>
    <path d="M110 87V72a19 19 0 0 1 38 0v15" stroke="#cddbe3" stroke-width="8" fill="none"/>
    <rect x="97" y="82" width="64" height="51" rx="8" fill="url(#neon)"/>
    <path d="M129 103v11" stroke="#222e10" stroke-width="7"/></g>`;
  const art=[laptop,browser,router,globe,servers,stack,chip,weather,reply];
  const draw=i=>`<svg class="landmark" viewBox="0 0 220 202" aria-hidden="true">${art[i]}</svg>`;
  return {defs,draw};
})();
