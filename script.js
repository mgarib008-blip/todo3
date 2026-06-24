/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

/* ===== MOBILE MENU ===== */
const navToggle = document.getElementById('nav-toggle');
const navLinks  = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

function closeMenu() {
  navLinks.classList.remove('open');
}

/* ===== SCROLL REVEAL ===== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach((el, i) => {
  revealObserver.observe(el);
});

/* stagger children inside grids */
document.querySelectorAll('.services-grid, .stats-grid, .benefits-grid').forEach(grid => {
  const children = grid.querySelectorAll('.service-card, .stat-card, .benefit-card');
  children.forEach((card, i) => {
    card.dataset.delay = i * 80;
  });
});

/* ===== CAROUSEL ===== */
(function () {
  const track    = document.getElementById('carousel-track');
  const dotsWrap = document.getElementById('carousel-dots');
  const btnPrev  = document.getElementById('btn-prev');
  const btnNext  = document.getElementById('btn-next');

  if (!track) return;

  /* wrap each .review-card's content in .review-card-inner */
  track.querySelectorAll('.review-card').forEach(card => {
    const inner = document.createElement('div');
    inner.className = 'review-card-inner';
    while (card.firstChild) inner.appendChild(card.firstChild);
    card.appendChild(inner);
  });

  const cards      = Array.from(track.querySelectorAll('.review-card'));
  const total      = cards.length;
  let current      = 0;
  let perView      = window.innerWidth < 900 ? 1 : 2;
  let maxIndex     = total - perView;
  let autoTimer    = null;

  /* build dots */
  const dotCount = Math.ceil(total / perView);
  for (let i = 0; i < dotCount; i++) {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => goTo(i * perView));
    dotsWrap.appendChild(d);
  }

  function getDots() { return Array.from(dotsWrap.querySelectorAll('.dot')); }

  function goTo(index) {
    current = Math.max(0, Math.min(index, maxIndex));
    const pct = (current / total) * 100;
    track.style.transform = `translateX(${pct}%)`;
    getDots().forEach((d, i) => {
      d.classList.toggle('active', i === Math.floor(current / perView));
    });
  }

  function next() { goTo(current >= maxIndex ? 0 : current + perView); }
  function prev() { goTo(current <= 0 ? maxIndex : current - perView); }

  btnNext.addEventListener('click', () => { resetAuto(); next(); });
  btnPrev.addEventListener('click', () => { resetAuto(); prev(); });

  function startAuto() { autoTimer = setInterval(next, 4500); }
  function resetAuto()  { clearInterval(autoTimer); startAuto(); }

  /* responsive */
  window.addEventListener('resize', () => {
    const newPer = window.innerWidth < 900 ? 1 : 2;
    if (newPer !== perView) {
      perView = newPer;
      maxIndex = total - perView;
      current = 0;
      goTo(0);
    }
  });

  startAuto();
})();

/* ===== SMOOTH SCROLL for anchor links ===== */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
