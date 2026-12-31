// Progressive enhancement: hashes remain ordinary links and preserve browser history.
(() => {
  const root = document.documentElement;
  const panels = [...document.querySelectorAll('.panel')];
  const mainLinks = [...document.querySelectorAll('.main-nav a')];
  const sideLinks = [...document.querySelectorAll('.side-nav a')];
  const sidebar = document.getElementById('sidebar');
  const layout = document.querySelector('.layout');
  const picker = document.getElementById('section-picker');
  const pickerLabel = document.getElementById('picker-label');
  const mobilePicker = document.querySelector('.mobile-picker');
  const depth = document.querySelector('.depth');
  const depthButtons = [...depth.querySelectorAll('button')];
  const sideNavs = [...document.querySelectorAll('.side-nav')];

  function setDepth(value) {
    root.dataset.depth = value;
    depthButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.depth === value)));
    try { sessionStorage.setItem('knowledge-depth', value); } catch {}
  }
  let savedDepth = 'basic';
  try { if (sessionStorage.getItem('knowledge-depth') === 'advanced') savedDepth = 'advanced'; } catch {}
  setDepth(savedDepth);
  depthButtons.forEach(button => button.addEventListener('click', () => setDepth(button.dataset.depth)));

  function findTarget() {
    try { return document.getElementById(decodeURIComponent(location.hash.slice(1))); }
    catch { return null; }
  }
  function mark(link, current) {
    if (current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  let first = true;
  let searchFocus = null;
  function show() {
    const target = findTarget();
    const previouslyFocused = document.activeElement?.closest('.panel');
    const panel = target?.closest('.panel') || panels[0];
    const group = panel.dataset.group;
    const nav = sideNavs.find(item => item.dataset.group === group);
    const hasNav = Boolean(nav);
    panels.forEach(item => { item.hidden = item !== panel; });
    mainLinks.forEach(link => mark(link, link.dataset.group === group));
    sidebar.hidden = !hasNav;
    layout.classList.toggle('no-sidebar', !hasNav);
    sideNavs.forEach(item => { item.hidden = item !== nav; });
    sideLinks.forEach(link => mark(link, link.hash === '#' + panel.id));
    mobilePicker.hidden = !hasNav;
    if (hasNav) {
      pickerLabel.textContent = group === 'concepts' ? 'Topic' : group === 'journeys' ? 'Journey' : 'Document';
      picker.replaceChildren(...[...nav.querySelectorAll('a')].map(link => {
        const option = document.createElement('option');
        option.value = link.hash;
        option.textContent = link.textContent;
        return option;
      }));
      picker.value = '#' + panel.id;
    }
    depth.hidden = group !== 'concepts' && !panel.querySelector('.advanced');
    document.title = panel.querySelector('h2').textContent + ' — AI Explained';
    if (searchFocus === target?.id || (!first && previouslyFocused && previouslyFocused !== panel)) {
      const destination = searchFocus === target?.id ? (target === panel ? panel.querySelector('h2') : target) : target?.closest('.concept') || panel.querySelector('h2');
      destination.tabIndex = -1;
      destination.focus({ preventScroll: true });
    }
    searchFocus = null;
    // Native fragment scrolling may run before the target panel is unhidden.
    if (target && target !== panel && panel.contains(target)) {
      requestAnimationFrame(() => target.scrollIntoView({block: 'start'}));
    } else if (!first || location.hash) {
      window.scrollTo(0, 0);
    }
    first = false;
  }
  document.addEventListener('knowledge-search:open', event => {
    const { id, advanced } = event.detail;
    if (!document.getElementById(id)) return;
    if (advanced) setDepth('advanced');
    searchFocus = id;
    if (location.hash === '#' + id) show();
    else location.hash = '#' + id;
  });
  picker.addEventListener('change', () => { location.hash = picker.value; });
  // Keep the skip link from becoming a routing fragment.
  document.querySelector('.skip').addEventListener('click', event => {
    event.preventDefault();
    document.getElementById('content').focus();
  });
  root.classList.add('js');
  show();
  addEventListener('hashchange', show);
})();
