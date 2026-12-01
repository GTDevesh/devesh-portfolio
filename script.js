(() => {
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    }));
  }

  const filters = document.getElementById('filters');
  const cards = [...document.querySelectorAll('.project-card')];
  if (filters) {
    filters.addEventListener('click', event => {
      const button = event.target.closest('button[data-filter]');
      if (!button) return;
      filters.querySelectorAll('.filter').forEach(item => item.classList.toggle('active', item === button));
      const category = button.dataset.filter;
      cards.forEach(card => {
        const visible = category === 'all' || card.dataset.category === category;
        card.classList.toggle('is-hidden', !visible);
      });
    });
  }

  // Small pointer parallax on the illustrated hero portrait.
  const portrait = document.querySelector('.hero-portrait');
  const hero = document.querySelector('.hero');
  if (portrait && hero && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hero.addEventListener('pointermove', event => {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      portrait.style.transform = `translateX(calc(-50% + ${x * 16}px)) translateY(${y * 10}px)`;
    });
    hero.addEventListener('pointerleave', () => {
      portrait.style.transform = 'translateX(-50%) translateY(0)';
    });
  }

  // Reveal sections gently as they enter view.
  const revealTargets = document.querySelectorAll('.project-card, .about-copy, .service-list > div');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(target => observer.observe(target));
  }
})();
