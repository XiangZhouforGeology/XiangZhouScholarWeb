function setupNavigation() {
  const menu = document.querySelector('#menu');
  const nav = document.querySelector('#site-nav');
  const links = [...nav.querySelectorAll('a')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  const header = document.querySelector('.site-header');
  const backHome = document.querySelector('.back-home');
  const footerHome = document.querySelector('.footer-main .button');
  const mobile = window.matchMedia('(max-width: 820px)');
  let updatePending = false;

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }

  function syncMenu() {
    menu.hidden = !mobile.matches;
    setMenu(false);
  }

  function updateNavigation() {
    updatePending = false;
    const offset = header.offsetHeight + 45;
    let active = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= offset) active = index;
    });
    links.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    backHome.hidden = window.scrollY < 500 || footerHome.getBoundingClientRect().top < window.innerHeight;
  }

  function queueUpdate() {
    if (updatePending) return;
    updatePending = true;
    window.requestAnimationFrame(updateNavigation);
  }

  nav.classList.add('js-nav');
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
  mobile.addEventListener('change', syncMenu);
  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || menu.getAttribute('aria-expanded') !== 'true') return;
    const section = document.getElementById(link.hash.slice(1));
    setMenu(false);
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
  });
  header.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || menu.getAttribute('aria-expanded') !== 'true') return;
    setMenu(false);
    menu.focus();
  });
  const language = document.querySelector('.language');
  language.addEventListener('click', () => {
    const target = new URL(language.getAttribute('href'), location.href);
    const selectedSection = nav.querySelector('[aria-current]');
    target.hash = location.hash || (selectedSection.hash === '#home' ? '' : selectedSection.hash);
    language.href = target.href;
  });
  window.addEventListener('scroll', queueUpdate, { passive: true });
  window.addEventListener('resize', queueUpdate);
  syncMenu();
  updateNavigation();
}

function setupResearch() {
  const tabs = document.querySelector('[data-tabs]');
  const buttons = [...tabs.querySelectorAll('button')];
  const panels = buttons.map(button => document.getElementById(`panel-${button.dataset.research}`));

  function showTab(index, focus = false) {
    buttons.forEach((button, current) => {
      const selected = index === current;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      panels[current].hidden = !selected;
    });
    if (focus) buttons[index].focus();
  }

  tabs.setAttribute('role', 'tablist');
  buttons.forEach((button, index) => {
    const panel = panels[index];
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', button.id);
    panel.tabIndex = 0;
    button.addEventListener('click', () => showTab(index));
    button.addEventListener('keydown', event => {
      const indexes = {
        ArrowLeft: (index - 1 + buttons.length) % buttons.length,
        ArrowRight: (index + 1) % buttons.length,
        Home: 0,
        End: buttons.length - 1,
      };
      if (!Object.hasOwn(indexes, event.key)) return;
      event.preventDefault();
      showTab(indexes[event.key], true);
    });
  });
  showTab(0);
  tabs.hidden = false;
  setupGeology(panels);
}

function setupPublications() {
  const controls = document.querySelector('.publication-controls');
  const search = document.querySelector('#publication-search');
  const chips = [...controls.querySelectorAll('[data-filter]')];
  const items = [...document.querySelectorAll('.publication')];
  const empty = document.querySelector('.empty-works');
  const result = document.querySelector('.result-count');
  const normalize = text => text.normalize('NFKC').toLocaleLowerCase();
  const indexedItems = items.map(item => ({ item, text: normalize(item.dataset.search), topics: item.dataset.topics.split(' ') }));
  let topic = 'all';

  function filter() {
    const terms = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    let count = 0;
    indexedItems.forEach(({ item, text, topics }) => {
      const visible = (topic === 'all' || topics.includes(topic)) && terms.every(term => text.includes(term));
      item.hidden = !visible;
      if (visible) count += 1;
    });
    const { countSingular, countPlural } = document.body.dataset;
    result.textContent = count === 1 ? countSingular : countPlural.replace('0', String(count));
    empty.hidden = count > 0;
  }

  function selectTopic(next) {
    topic = next;
    chips.forEach(chip => chip.setAttribute('aria-pressed', String(chip.dataset.filter === topic)));
    filter();
  }

  function reveal(item) {
    if (!item?.hidden) return;
    search.value = '';
    selectTopic('all');
    item.scrollIntoView({ block: 'start' });
  }

  chips.forEach(chip => chip.addEventListener('click', () => selectTopic(chip.dataset.filter)));
  search.addEventListener('input', filter);
  document.querySelectorAll('.related-title').forEach(link => link.addEventListener('click', () => {
    reveal(document.getElementById(link.hash.slice(1)));
  }));
  window.addEventListener('hashchange', () => {
    if (location.hash.startsWith('#work-')) reveal(document.getElementById(location.hash.slice(1)));
  });
  controls.hidden = false;
  filter();
}

function setupCopyButtons() {
  const status = document.querySelector('#copy-status');
  const dialog = document.querySelector('#copy-dialog');
  const valueBox = document.querySelector('#copy-value');

  document.querySelectorAll('[data-copy]').forEach(button => {
    const initialLabel = button.textContent;
    let restore;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
      } catch {
        valueBox.value = button.dataset.copy;
        dialog.showModal();
        valueBox.focus();
        valueBox.select();
        return;
      }
      clearTimeout(restore);
      button.textContent = document.body.dataset.copied;
      status.textContent = `${initialLabel} · ${button.textContent}`;
      restore = setTimeout(() => {
        button.textContent = initialLabel;
        status.textContent = '';
      }, 2000);
    });
    button.hidden = false;
  });
}

function setupFootage() {
  const dialog = document.querySelector('#footage-dialog');
  if (typeof dialog.showModal !== 'function') return;

  const player = dialog.querySelector('video');
  const title = dialog.querySelector('h2');
  let opener;

  document.querySelectorAll('[data-footage]').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-controls', dialog.id);
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      title.textContent = link.dataset.footage;
      player.poster = link.querySelector('img').src;
      player.muted = true;
      dialog.showModal();
      player.src = link.href;
      player.play().catch(() => {});
    });
  });

  dialog.addEventListener('close', () => {
    player.pause();
    player.removeAttribute('src');
    player.removeAttribute('poster');
    player.load();
    opener?.focus({ preventScroll: true });
  });
}

function setupNews() {
  const filters = document.querySelector('.news-filters');
  const buttons = [...filters.querySelectorAll('button')];
  const stories = [...document.querySelectorAll('[data-news-year]')];
  const status = document.querySelector('#news-status');

  buttons.forEach(button => button.addEventListener('click', () => {
    const selected = button.dataset.year;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let count = 0;
    stories.forEach(story => {
      const year = story.dataset.newsYear;
      story.hidden = selected !== 'all' && (selected === 'archive' ? year >= '2023' : year !== selected);
      if (!story.hidden) count += 1;
    });
    status.textContent = `${status.dataset.caption} · ${button.textContent} (${count})`;
  }));
  filters.hidden = false;
}

setupNavigation();
setupResearch();
setupPublications();
setupCopyButtons();
setupFootage();
setupNews();
