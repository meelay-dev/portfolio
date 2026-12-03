(() => {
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
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = String(new Date().getFullYear()));
})();
