// === CATALOG PAGE ===

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  parseURLFilters();
  applyFilters();
  initRevealObserver();
});

function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('mobileMenu');
  if (!toggle || !menu) return;
  toggle.addEventListener('click', () => menu.classList.toggle('open'));
}

function parseURLFilters() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  const sale = params.get('sale');
  const search = params.get('search');
  const isNew = params.get('new');

  if (cat) {
    const radio = document.querySelector(`input[name="cat"][value="${cat}"]`);
    if (radio) radio.checked = true;
  }
  if (sale) document.getElementById('filterSale').checked = true;
  if (isNew) document.getElementById('filterNew').checked = true;
  if (search) document.getElementById('searchInput').value = search;
}

function applyFilters() {
  const cat = document.querySelector('input[name="cat"]:checked')?.value || '';
  const sale = document.getElementById('filterSale')?.checked || false;
  const isNew = document.getElementById('filterNew')?.checked || false;
  const sortBy = document.getElementById('sortBy')?.value || 'default';
  const priceMin = parseInt(document.getElementById('priceMin')?.value || 0);
  const priceMax = parseInt(document.getElementById('priceMax')?.value || 50000);
  const searchQ = document.getElementById('searchInput')?.value || '';

  document.getElementById('priceMinLabel').textContent = '$' + priceMin.toLocaleString();
  document.getElementById('priceMaxLabel').textContent = '$' + priceMax.toLocaleString();

  let products = filterProducts({ category: cat || undefined, sale, isNew, search: searchQ });
  products = products.filter(p => p.price >= priceMin && p.price <= priceMax);

  switch (sortBy) {
    case 'price-asc': products.sort((a, b) => a.price - b.price); break;
    case 'price-desc': products.sort((a, b) => b.price - a.price); break;
    case 'name': products.sort((a, b) => a.name.localeCompare(b.name)); break;
    case 'rating': products.sort((a, b) => b.rating - a.rating); break;
  }

  const titles = { watches: 'Timepieces', jewelry: 'Jewelry', leather: 'Leather Goods', accessories: 'Accessories' };
  const titleEl = document.getElementById('pageTitle');
  const countEl = document.getElementById('pageCount');
  const breadcrumb = document.getElementById('breadcrumb');

  if (titleEl) titleEl.textContent = cat ? titles[cat] : 'Our Collections';
  if (countEl) countEl.textContent = `${products.length} product${products.length !== 1 ? 's' : ''} found`;
  if (breadcrumb) breadcrumb.textContent = cat ? `Collections › ${titles[cat] || cat}` : 'All Collections';

  const grid = document.getElementById('catalogGrid');
  const noResults = document.getElementById('noResults');
  if (!grid) return;
  grid.innerHTML = '';

  if (!products.length) {
    if (noResults) noResults.style.display = 'block';
    return;
  }
  if (noResults) noResults.style.display = 'none';

  products.forEach((p, i) => {
    const card = createProductCard(p, 'light');
    card.classList.add(`reveal-delay-${(i % 3) + 1}`);
    grid.appendChild(card);
  });

  setTimeout(initRevealObserver, 50);
}

function clearFilters() {
  document.querySelectorAll('input[name="cat"]')[0].checked = true;
  document.getElementById('filterSale').checked = false;
  document.getElementById('filterNew').checked = false;
  document.getElementById('priceMin').value = 0;
  document.getElementById('priceMax').value = 50000;
  document.getElementById('sortBy').value = 'default';
  if (document.getElementById('searchInput')) document.getElementById('searchInput').value = '';
  history.replaceState(null, '', 'catalog.html');
  applyFilters();
}

function initRevealObserver() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }});
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
}

window.applyFilters = applyFilters;
window.clearFilters = clearFilters;
