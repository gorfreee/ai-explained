(() => {
  const $ = id => document.getElementById(id);
  const all = selector => [...document.querySelectorAll(selector)];
  const state = {city:'Tokyo', view:'router', unit:'C', tool:'on', phase:'next', mode:'stream'};
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let motion = !reduced.matches;
  let frame, played = false;
  const text = (id, value) => { $(id).textContent = value; };

  function setMotion(value) {
    motion = value;
    document.documentElement.classList.toggle('still', !motion);
    document.documentElement.classList.toggle('enabled', motion);
    $('motion').setAttribute('aria-pressed', motion);
    $('motion').title = motion ? 'Pause motion' : 'Enable motion';
    $('motion').querySelector('span').textContent = motion ? 'Motion on' : 'Motion off';
    if (!motion && frame) finish();
  }
  setMotion(motion);
  reduced.addEventListener('change', e => setMotion(!e.matches));
  $('motion').onclick = () => setMotion(!motion);

  for (const button of all('[data-open]')) {
    button.onclick = () => $(button.dataset.open).showModal();
  }
  for (const dialog of all('dialog')) {
    dialog.querySelector('button').onclick = () => dialog.close();
    dialog.onclick = e => {
      if (e.target === dialog || e.target.closest('a')) dialog.close();
    };
  }

  function network() {
    const router = state.view === 'router';
    text('network-label', router ? 'Router · in transit' : 'Service · after decryption');
    text('payload', router ? 'Encrypted content' : journey.question(state.city));
    text('network-note', router ? 'Visible here: destination IP address, packet size and timing.' : 'The service can read the message to process your request.');
  }

  $('jobs').oninput = () => {
    const ahead = Number($('jobs').value);
    const rounds = Math.floor(ahead / 3);
    text('ahead', ahead);
    $('queue').innerHTML = Array.from({length:12}, (_, i) =>
      `<span class="${i < ahead ? 'busy' : i === ahead ? 'mine' : ''}">${i === ahead ? 'You' : ''}</span>`).join('');
    text('wait', rounds === 0 ? 'You’re in the first group. No waiting.' :
      `You’re in group ${rounds+1}. You wait ${rounds} ${rounds === 1 ? 'round' : 'rounds'} before work starts.`);
  };
  $('jobs').oninput();

  $('merge').max = journey.ruleCount;
  $('merge').value = journey.ruleCount;
  $('merge').oninput = () => {
    const limit = Number($('merge').value);
    const pieces = journey.tokenize(journey.question(state.city), limit);
    text('merges', limit + ' / ' + journey.ruleCount);
    $('pieces').innerHTML = pieces.map(({label,id}) =>
      `<span><b>${label}</b>${id}</span>`).join('');
    text('count', pieces.length + ' tokens · ' + journey.encode(journey.question(state.city)).length + ' bytes');
    text('reset-merge', limit ? 'Start with bytes' : 'Apply all merges');
  };
  $('reset-merge').onclick = () => {
    $('merge').value = Number($('merge').value) ? 0 : journey.ruleCount;
    $('merge').oninput();
  };

  function bars(names, probabilities) {
    return names.map((name,i) => {
      const percent = (probabilities[i] ?? 0) * 100;
      return `<div class="bar"><code>${name}</code><span><i style="width:${percent}%"></i></span>${i >= probabilities.length ? 'masked' : percent.toFixed(1)+'%'}</div>`;
    }).join('');
  }

  let openings, probabilities;
  $('temp').oninput = () => {
    const temp = Number($('temp').value);
    const enabled = state.tool === 'on';
    openings = enabled ? ['[call]', 'I', 'Let'] : ['I', 'Sorry', 'The'];
    probabilities = journey.softmax([2.5, 1.4, 0.6], temp);
    $('scores').innerHTML = bars(openings, probabilities);
    text('temperature',temp.toFixed(1));
    text('draw','');
    text('model-note', (enabled ? '[call] stands for a tool request. ' : 'No tool is offered. ') +
      'Higher settings spread the odds. Sampling here doesn’t change the scripted journey.');
  };
  $('sample').onclick = () => {
    let r = Math.random();
    const i = probabilities.findIndex(p => (r -= p) <= 0);
    text('draw', 'Picked ' + openings[i < 0 ? openings.length-1 : i]);
  };
  function attention() {
    const labels = ['What’s','the','weather','in',state.city];
    const scores = [[1],[1,1],[1.5,0,2],[0,0,2,1],[0.2,0,2.1,1,1.8]];
    const select = i => {
      [...$('positions').children].forEach((el,j) => el.setAttribute('aria-pressed', i === j));
      $('weights').innerHTML = bars(labels, journey.softmax(scores[i]));
    };
    $('positions').replaceChildren(...labels.map((label,i) => {
      const button = document.createElement('button');
      button.textContent = label;
      button.onclick = () => select(i);
      return button;
    }));
    select(2);
  }

  function updatePath() {
    const {city, unit, tool} = state;
    const message = journey.question(city);
    const body = {conversation:'demo', message};
    all('.question').forEach(el => el.textContent = message);
    text('body',JSON.stringify(body));
    text('bytes',journey.encode(JSON.stringify(body)).length+' bytes');
    network();
    text('pref', 'Use ' + (unit === 'C' ? 'Celsius' : 'Fahrenheit') + ', please.');
    $('schema').hidden = tool === 'off';
    $('merge').oninput();
    $('temp').oninput();
    attention();
    const {reading, sky} = journey.lookup(city, unit);
    const steps = tool === 'on' ? [
      ['Model requests a call',`weather("${city}")`],
      ['App runs an approved lookup',`${city} · ${reading} · ${sky}`],
      ['Result joins the context','The model can now cite the report.']
    ] : [
      ['Model receives the question', message],
      ['No lookup available','There is no current report in the context.'],
      ['Reply from existing context','The assistant should acknowledge the gap.']
    ];
    $('lookup').innerHTML = steps.map(([title,copy]) => `<div><small>${title}</small>${copy}</div>`).join('');
    resetReply();
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = null;
    $('finish').hidden = true;
  }
  function resetReply() {
    stop();
    played = false;
    text('answer','Ready to reply.');
    text('accessible','Ready to reply.');
    text('timing','Example duration · 4 seconds');
    text('play','Play reply');
    $('progress').value = 0;
  }
  function finish() {
    stop();
    played = true;
    const answer = journey.reply(state);
    text('answer',answer);
    text('accessible',answer);
    $('progress').value = 1;
    text('timing',state.mode === 'stream' ? 'First text at 0.4 s · complete at 4 s' : 'All text at 4 s · complete at 4 s');
    text('play','Replay reply');
  }
  function play() {
    if (frame) {
      stop();
      text('play','Restart reply');
      $('finish').hidden = false;
      text('accessible','Playback stopped.');
      return;
    }
    resetReply();
    played = true;
    const start = performance.now();
    const answer = journey.reply(state);
    $('finish').hidden = false;
    text('play','Stop playback');
    let previousChunk = -1;
    const tick = now => {
      const elapsed = now - start;
      if (elapsed >= 4000) return finish();
      const chunk = Math.floor(elapsed / 400);
      $('progress').value = elapsed / 4000;
      if (chunk !== previousChunk) {
        text('answer', state.mode === 'stream' && chunk ? answer.slice(0, Math.ceil(answer.length * chunk / 10)) : 'Waiting for text…');
        previousChunk = chunk;
      }
      const timing = (elapsed/1000).toFixed(1)+' s of 4 s';
      if ($('timing').textContent !== timing) text('timing', timing);
      frame = requestAnimationFrame(tick);
    };
    tick(start);
  }
  $('play').onclick = play;
  $('finish').onclick = finish;

  for (const key of Object.keys(state)) {
    const buttons = all('[data-'+key+']');
    for (const button of buttons) button.onclick = () => {
      state[key] = button.dataset[key];
      buttons.forEach(el => el.setAttribute('aria-pressed', el.dataset[key] === state[key]));
      if (key === 'view') network();
      else if (key === 'phase') {
        $('next').hidden = state.phase !== 'next';
        $('attention').hidden = !$('next').hidden;
      } else if (key === 'mode') {
        resetReply();
        play();
      } else updatePath();
    };
  }
  updatePath();

  const feedback = [
    'Training can teach the model how to describe weather, but it can’t supply a fresh observation. Try again.',
    'Exactly. The tool supplied the reading. The model used that result to write the reply.',
    'The tokenizer only changes how the text is represented. Try again.'
  ];
  all('#quiz button').forEach((el,i,buttons) => el.onclick = () => {
    buttons.forEach(button => button.setAttribute('aria-pressed', el === button));
    text('feedback',feedback[i]);
  });

  const chapters = all('.chapter');
  const route = document.querySelector('.route');
  const header = document.querySelector('header');
  const links = all('.route a');
  let current = -2, scheduled = false;
  function track() {
    scheduled = false;
    const y = Math.max(innerHeight * 0.48, route.getBoundingClientRect().height + header.offsetHeight + 8);
    const index = chapters.reduce((latest,el,i) => el.getBoundingClientRect().top <= y ? i : latest,-1);
    if (index !== current) {
      current = index;
      links.forEach((link,i) => {
        if (index === i) link.setAttribute('aria-current','step');
        else link.removeAttribute('aria-current');
        link.classList.toggle('past',i < index);
      });
      route.classList.toggle('active', index >= 0);
    }
    if (index === 7 && !played && $('answer').getBoundingClientRect().top < innerHeight * .85) {
      motion ? play() : finish();
    }
  }
  function schedule() {
    if (!scheduled) requestAnimationFrame(track);
    scheduled = true;
  }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  track();
})();
