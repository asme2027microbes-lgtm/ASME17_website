// ASME 2027: header, hero and travel update; retains existing navigation and programme tabs.
(() => {
  const scriptURL = document.currentScript.src;
  const asset = name => new URL(name, scriptURL).href;
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = asset('asme2027-update.css');
  document.head.append(css);

  const brand = document.querySelector('.site-header .brand');
  const seal = brand?.querySelector('.brand-seal');
  const nav = document.querySelector('.nav-wrap');
  if (brand && seal && nav) {
    const tsme = document.createElement('img');
    tsme.src = asset('tsme-logo.png');
    tsme.alt = 'Taiwan Society for Microbial Ecology (TSME)';
    tsme.className = 'tsme-header-logo';
    brand.prepend(tsme);
    seal.alt = 'National Cheng Kung University (NCKU)';
    seal.classList.add('ncku-header-logo');
    nav.append(seal);
  }
  const hero = document.getElementById('home');
  if (hero) hero.classList.add('asme-illustrated-hero');

  const venue = document.querySelector('#venue > .container');
  if (venue && !document.getElementById('international-flights')) {
    const block = document.createElement('div');
    block.id = 'international-flights';
    block.className = 'international-flights';
    const h = document.createElement('h3');
    h.className = 'sub-head';
    h.textContent = 'International Flight Routes to Taiwan';
    const note = document.createElement('p');
    note.className = 'flight-note';
    note.textContent = '2026 route maps for reference only. Flight schedules and routes for October 2027 may change; please confirm with airlines before booking.';
    const grid = document.createElement('div');
    grid.className = 'grid grid-2 flight-grid';
    for (const [title, file, alt] of [
      ['Japan ↔ Taiwan', 'japan-taiwan-flights.webp', '2026 nonstop flight route map between Japan and Taiwan'],
      ['South Korea ↔ Taiwan', 'korea-taiwan-flights.webp', '2026 nonstop flight route map between South Korea and Taiwan']
    ]) {
      const card = document.createElement('article');
      card.className = 'card flight-card';
      const heading = document.createElement('h3');
      heading.textContent = title;
      const a = document.createElement('a');
      a.href = asset(file); a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', 'View full-size map: ' + title);
      const img = document.createElement('img');
      img.src = asset(file); img.alt = alt; img.loading = 'lazy';
      a.append(img);
      const caption = document.createElement('p');
      caption.className = 'note';
      caption.textContent = 'Click the map to view at full size.';
      card.append(heading, a, caption); grid.append(card);
    }
    block.append(h, note, grid); venue.append(block);
  }

  // Original mobile navigation
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', String(links.classList.toggle('open')));
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  // Original programme day tabs
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.day-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.day)?.classList.add('active');
    });
  });

  // Original current-section highlighting
  if (links && 'IntersectionObserver' in window) {
    const navAnchors = [...links.querySelectorAll('a')];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('section[id]').forEach(s => observer.observe(s));
  }
})();
