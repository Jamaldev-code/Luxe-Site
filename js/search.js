// === SEARCH ===

let searchTimeout;

function initSearch() {
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');
  if (!input || !results) return;

  input.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    const q = input.value.trim();
    if (!q) { results.classList.remove('active'); return; }

    searchTimeout = setTimeout(() => {
      const found = filterProducts({ search: q }).slice(0, 6);
      if (!found.length) {
        results.innerHTML = '<div style="padding:1rem;font-size:0.78rem;color:rgba(255,255,255,0.4);">No results found</div>';
      } else {
        results.innerHTML = found.map(p => `
          <div class="search-result-item" onclick="window.location.href='product.html?id=${p.id}'">
            <div class="sri-img"><span>${p.emoji}</span></div>
            <div class="sri-name">${p.name}</div>
            <div class="sri-price">${formatPrice(p.price)}</div>
          </div>
        `).join('');
      }
      results.classList.add('active');
    }, 220);
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-search')) {
      results.classList.remove('active');
    }
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') triggerSearch();
  });
}

function triggerSearch() {
  const input = document.getElementById('searchInput');
  const q = input ? input.value.trim() : '';
  if (q) window.location.href = `catalog.html?search=${encodeURIComponent(q)}`;
}

document.addEventListener('DOMContentLoaded', initSearch);
window.triggerSearch = triggerSearch;
