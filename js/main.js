// === MAIN JS ===

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  renderFeaturedProducts();
  renderNewArrivals();
  initRevealObserver();
});

// Sticky navbar on scroll
function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

// Mobile menu
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('mobileMenu');
  if (!toggle || !menu) return;
  toggle.addEventListener('click', () => {
    menu.classList.toggle('open');
  });
}

// Render featured products on homepage
function renderFeaturedProducts() {
  const grid = document.getElementById('featuredProducts');
  if (!grid) return;
  const featured = window.LUXE_PRODUCTS.filter((_, i) => i < 8);
  featured.forEach((p, i) => {
    const card = createProductCard(p, 'dark');
    card.classList.add(`reveal-delay-${(i % 4) + 1}`);
    grid.appendChild(card);
  });
}

// Render new arrivals
function renderNewArrivals() {
  const row = document.getElementById('newArrivals');
  if (!row) return;
  const arrivals = window.LUXE_PRODUCTS.filter(p => p.isNew).slice(0, 5);
  arrivals.forEach((p, i) => {
    const card = createProductCard(p, 'light');
    card.classList.add(`reveal-delay-${i + 1}`);
    row.appendChild(card);
  });
}

// Scroll reveal observer
function initRevealObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  // Observe all reveal elements (with delay for dynamically added ones)
  function observeAll() {
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }
  observeAll();
  setTimeout(observeAll, 500);
}

// Newsletter
function handleNewsletter(e) {
  e.preventDefault();
  showToast('Welcome to the Inner Circle! Check your inbox.');
  e.target.reset();
}
window.handleNewsletter = handleNewsletter;
