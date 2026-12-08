(() => {
  const languageSwitch = document.querySelector('[data-language-switch]');
  function syncLanguageLink() {
    if (!languageSwitch) return;
    const target = new URL(languageSwitch.href);
    target.hash = location.hash;
    languageSwitch.href = target.href;
  }
  if (languageSwitch) {
    for (const event of ['hashchange', 'popstate']) {
      window.addEventListener(event, syncLanguageLink);
    }
    syncLanguageLink();
  }
  const menu = document.querySelector('[data-menu-toggle]');
  const links = document.querySelector('[data-nav-links]');
  if (menu && links) {
    menu.addEventListener('click', () => {
      const isOpen = menu.getAttribute('aria-expanded') === 'true';
      menu.setAttribute('aria-expanded', String(!isOpen));
      links.classList.toggle('is-open', !isOpen);
    });
    links.addEventListener('click', e => {
      if (e.target.closest('a')) {
        links.classList.remove('is-open');
        menu.setAttribute('aria-expanded', 'false');
      }
    });
  }
  const filters = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('[data-project-type]')];
  filters.forEach(btn => btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filters.forEach(other => other.setAttribute('aria-pressed', String(other === btn)));
    cards.forEach(card => { card.hidden = filter !== 'all' && !card.dataset.projectType.split(' ').includes(filter); });
  }));
  const workspace = document.querySelector('.workspace');
  if (workspace) {
    const toolbar = workspace.querySelector('[data-workspace-toolbar]');
    const tabs = toolbar.querySelector('.workspace-tabs');
    const picker = toolbar.querySelector('select');
    const chapterLinks = [...workspace.querySelectorAll('.workspace-nav a')];
    const chapters = new Map(chapterLinks.map(link => {
      const id = link.hash.slice(1);
      const label = link.lastChild.textContent.trim();
      picker.add(new Option(label, id));
      return [id, { label, link, section: document.getElementById(id) }];
    }));
    const openTabs = new Map();
    function openTab(id) {
      if (openTabs.has(id)) return;
      const tab = document.createElement('a');
      tab.href = '#' + id;
      tab.textContent = chapters.get(id).label;
      tabs.append(tab);
      openTabs.set(id, tab);
    }
    function renderChapter(moveFocus = false) {
      const fragment = location.hash.slice(1);
      const id = chapters.has(fragment) ? fragment : fragment ? 'read-all' : 'home';
      openTab(id);
      picker.value = id;
      for (const [chapter, { link, section }] of chapters) {
        if (section) section.hidden = id !== 'read-all' && chapter !== id;
        for (const navLink of [link, openTabs.get(chapter)]) {
          if (!navLink) continue;
          if (chapter === id) navLink.setAttribute('aria-current', 'page');
          else navLink.removeAttribute('aria-current');
        }
      }
      if (moveFocus) {
        const section = chapters.get(id).section ?? chapters.get('home').section;
        section.setAttribute('tabindex', '-1');
        section.focus({ preventScroll: true });
        toolbar.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    }
    function goToChapter(id) {
      if (location.hash !== '#' + id) {
        history.pushState(null, '', '#' + id);
        syncLanguageLink();
      }
      renderChapter(true);
    }
    openTab('home');
    workspace.classList.add('workspace-ready');
    toolbar.hidden = false;
    workspace.querySelector('[data-read-all]').hidden = false;
    picker.addEventListener('change', () => goToChapter(picker.value));
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const id = link.hash.slice(1);
      if (!chapters.has(id)) return;
      event.preventDefault();
      goToChapter(id);
    });
    window.addEventListener('popstate', () => renderChapter(true));
    window.addEventListener('hashchange', () => renderChapter());
    renderChapter();
    if (chapters.has(location.hash.slice(1))) {
      requestAnimationFrame(() => toolbar.scrollIntoView({ block: 'start', behavior: 'instant' }));
    }
  }
  const jumpButton = document.querySelector('[data-quick-jump]');
  const jumpDialog = document.querySelector('[data-jump-dialog]');
  if (jumpButton && jumpDialog && typeof jumpDialog.showModal === 'function') {
    const query = jumpDialog.querySelector('input');
    const results = jumpDialog.querySelector('.jump-results');
    const empty = jumpDialog.querySelector('.jump-empty');
    const chapters = [...document.querySelectorAll('.chapter-index a')];
    const projectLinks = [...document.querySelectorAll('.project-card .project-link')];
    const destinations = [
      ...chapters.map(link => ({ href: link.getAttribute('href'), label: link.lastChild.textContent.trim() })),
      ...projectLinks.map(link => ({
        href: link.getAttribute('href'), label: link.closest('article').querySelector('h3').textContent.trim(),
      })),
    ];
    const items = destinations.map(({ href, label }) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = href;
      link.textContent = label;
      item.append(link);
      results.append(item);
      return item;
    });
    function filterDestinations() {
      const needle = query.value.trim().toLowerCase();
      for (const item of items) item.hidden = !item.textContent.toLowerCase().includes(needle);
      empty.hidden = items.some(item => !item.hidden);
    }
    function openJump() {
      if (jumpDialog.open) return;
      query.value = '';
      filterDestinations();
      jumpDialog.showModal();
      query.focus();
    }
    jumpButton.hidden = false;
    jumpButton.addEventListener('click', openJump);
    query.addEventListener('input', filterDestinations);
    query.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        jumpDialog.close();
        return;
      }
      if (event.key === 'ArrowDown') results.querySelector('li:not([hidden]) a')?.focus();
      if (event.key === 'Enter') results.querySelector('li:not([hidden]) a')?.click();
    });
    results.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      jumpDialog.close();
      const fragment = link.getAttribute('href');
      if (!fragment.startsWith('#')) return;
      const section = document.getElementById(fragment.slice(1));
      section?.setAttribute('tabindex', '-1');
      section?.focus({ preventScroll: true });
    });
    document.addEventListener('keydown', event => {
      if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openJump();
      }
    });
  }
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = String(new Date().getFullYear()));
})();
