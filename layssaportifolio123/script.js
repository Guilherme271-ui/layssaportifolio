(() => {
  const menu = document.querySelector('.mobile-menu');
  const menuToggle = document.querySelector('.hamburger');
  const menuClose = document.querySelector('.mobile-menu-close');

  const closeMenu = () => {
    menu.classList.remove('active');
    menu.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = !menu.classList.contains('active');
    menu.classList.toggle('active', isOpen);
    menu.setAttribute('aria-hidden', String(!isOpen));
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('menu-open', isOpen);
  });
  menuClose.addEventListener('click', closeMenu);
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });

  const portfolio = document.querySelector('#portfolio-track');
  document.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      document.querySelectorAll('.work-card').forEach(card => {
        card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
      });
      portfolio.scrollTo({ left: 0, behavior: 'smooth' });
    });
  });

  const cardWidth = () => {
    const card = portfolio.querySelector('.work-card:not(.hidden)');
    return card ? card.getBoundingClientRect().width + 17 : 300;
  };
  document.querySelector('#scrollLeft').addEventListener('click', () => {
    portfolio.scrollBy({ left: -cardWidth(), behavior: 'smooth' });
  });
  document.querySelector('#scrollRight').addEventListener('click', () => {
    portfolio.scrollBy({ left: cardWidth(), behavior: 'smooth' });
  });

  const modal = document.querySelector('#reel-modal');
  const modalFrame = document.querySelector('#modal-iframe');
  const modalTitle = document.querySelector('#modal-title');
  const modalLink = document.querySelector('#modal-link');
  document.querySelectorAll('.work-trigger').forEach(button => {
    button.addEventListener('click', () => {
      const reel = button.dataset.reel;
      const instagramUrl = `https://www.instagram.com/reel/${reel}/`;
      modalTitle.textContent = button.dataset.title || 'Reel da Layssa';
      modalLink.href = instagramUrl;
      modalFrame.src = `${instagramUrl}embed/`;
      modal.showModal();
    });
  });
  document.querySelector('.modal-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close();
  });
  modal.addEventListener('close', () => {
    modalFrame.src = 'about:blank';
  });
})();
