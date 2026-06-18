// === LUXÉ — PRODUCT DATA ===

const PRODUCTS = [
  { id: 1, name: 'Royal Oak Skeleton', brand: 'Chronos Atelier', category: 'watches', price: 18500, originalPrice: null, badge: 'Featured', emoji: '⌚', rating: 4.9, reviews: 42, isNew: false, description: 'A masterpiece of mechanical watchmaking with hand-engraved skeleton movement visible through sapphire crystal. Water-resistant to 50m, Swiss automatic movement with 72-hour power reserve.' },
  { id: 2, name: 'Solitaire Diamond Ring', brand: 'Maison Éclat', category: 'jewelry', price: 12400, originalPrice: null, badge: 'New', emoji: '💍', rating: 5.0, reviews: 18, isNew: true, description: '2.1ct round brilliant cut diamond, certified D/VS1. Set in 18k white gold with pavé band. IGI certified. Comes with signature velvet presentation box.' },
  { id: 3, name: 'Tote in Grain Leather', brand: 'Atelier Bertrand', category: 'leather', price: 3200, originalPrice: 4100, badge: 'Sale', emoji: '👜', rating: 4.7, reviews: 61, isNew: false, description: 'Full-grain calfskin tote, hand-stitched with waxed linen thread. Features solid brass hardware and suede interior. Dimensions: 40 × 28 × 14cm.' },
  { id: 4, name: 'Aviator Sunglasses', brand: 'Optical House', category: 'accessories', price: 890, originalPrice: null, badge: null, emoji: '🕶️', rating: 4.6, reviews: 95, isNew: false, description: 'Hand-crafted acetate frames with mineral glass lenses offering 100% UV protection. Polarised. Weight: 28g. Includes branded leather case and cleaning cloth.' },
  { id: 5, name: 'Chronograph Sport', brand: 'Chronos Atelier', category: 'watches', price: 9700, originalPrice: null, badge: 'New', emoji: '⌚', rating: 4.8, reviews: 29, isNew: true, description: 'Titanium case chronograph with ceramic bezel. Swiss ETA movement, date display, tachymeter scale. 100m water resistance. Comes with two interchangeable straps.' },
  { id: 6, name: 'Pearl Drop Earrings', brand: 'Maison Éclat', category: 'jewelry', price: 2850, originalPrice: null, badge: null, emoji: '💎', rating: 4.9, reviews: 33, isNew: false, description: 'South Sea pearl drops, 11-13mm, naturally white with silver overtone. Set in 18k yellow gold with diamond accent. Certificate of authenticity included.' },
  { id: 7, name: 'Bifold Wallet in Croc', brand: 'Atelier Bertrand', category: 'leather', price: 680, originalPrice: 850, badge: 'Sale', emoji: '👛', rating: 4.5, reviews: 78, isNew: false, description: 'Genuine crocodile leather bifold with 6 card slots and two note compartments. Palladium-plated edge finish. Made in France. Gift boxed.' },
  { id: 8, name: 'Silk Pocket Square', brand: 'Maison Toulouse', category: 'accessories', price: 245, originalPrice: null, badge: null, emoji: '🎀', rating: 4.4, reviews: 52, isNew: false, description: 'Hand-rolled 100% silk pocket square with hand-painted botanical motif. Each piece is unique. 33×33cm. Dry clean only.' },
  { id: 9, name: 'Dress Watch Quartz', brand: 'Chronos Atelier', category: 'watches', price: 4200, originalPrice: null, badge: null, emoji: '⌚', rating: 4.7, reviews: 47, isNew: false, description: 'Ultra-thin quartz movement in polished rose gold case. Alligator leather strap, deployant buckle. Dial set with 60 diamonds on the bezel.' },
  { id: 10, name: 'Tennis Bracelet', brand: 'Maison Éclat', category: 'jewelry', price: 7800, originalPrice: null, badge: 'New', emoji: '✨', rating: 4.9, reviews: 22, isNew: true, description: '18ct white gold tennis bracelet set with 4.0ct total weight round brilliant diamonds. Box clasp with safety catch. Length: 18cm.' },
  { id: 11, name: 'Document Briefcase', brand: 'Atelier Bertrand', category: 'leather', price: 2100, originalPrice: null, badge: null, emoji: '💼', rating: 4.6, reviews: 39, isNew: false, description: 'Smooth calf leather briefcase with protective padded laptop sleeve (up to 15"). Three interior sections, brass combination lock. Made in Italy.' },
  { id: 12, name: 'Cashmere Scarf', brand: 'Maison Toulouse', category: 'accessories', price: 420, originalPrice: 520, badge: 'Sale', emoji: '🧣', rating: 4.5, reviews: 88, isNew: false, description: 'Pure Scottish cashmere in a classic herringbone weave. 200×70cm. Dry clean. Available in six colorways including midnight navy and camel.' },
  { id: 13, name: 'Tourbillon Watch', brand: 'Chronos Atelier', category: 'watches', price: 48000, originalPrice: null, badge: 'Limited', emoji: '⌚', rating: 5.0, reviews: 11, isNew: false, description: 'Handmade flying tourbillon with in-house movement. 18k rose gold case, engraved caseback. Limited to 50 pieces worldwide. Certificate included.' },
  { id: 14, name: 'Signet Ring Gold', brand: 'Maison Éclat', category: 'jewelry', price: 3600, originalPrice: null, badge: 'New', emoji: '💍', rating: 4.8, reviews: 16, isNew: true, description: '18k yellow gold signet ring with hand-engraved monogram option. Heavy-weight construction. Rhodium-free finish. Made to order, allow 4 weeks.' },
  { id: 15, name: 'Card Holder Ostrich', brand: 'Atelier Bertrand', category: 'leather', price: 580, originalPrice: null, badge: 'New', emoji: '👛', rating: 4.7, reviews: 24, isNew: true, description: 'Genuine ostrich leather card holder with 4 slots and centre compartment. 10×7cm. Available in black, cognac, and midnight blue.' },
  { id: 16, name: 'Sterling Cufflinks', brand: 'Maison Éclat', category: 'accessories', price: 320, originalPrice: null, badge: null, emoji: '💎', rating: 4.6, reviews: 43, isNew: false, description: 'Sterling silver cufflinks with onyx inlay. Circular T-bar fastening. 16mm diameter. Presented in a bespoke wooden box with polishing cloth.' },
];

window.LUXE_PRODUCTS = PRODUCTS;

function getProductById(id) {
  return PRODUCTS.find(p => p.id === parseInt(id));
}

function filterProducts({ category, sale, search, isNew } = {}) {
  return PRODUCTS.filter(p => {
    if (category && p.category !== category) return false;
    if (sale && !p.originalPrice) return false;
    if (isNew && !p.isNew) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.brand.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q)) return false;
    }
    return true;
  });
}

function formatPrice(n) {
  return '$' + n.toLocaleString('en-US');
}

function createProductCard(product, theme = 'dark') {
  const originalPriceHTML = product.originalPrice
    ? `<span class="product-price-original">${formatPrice(product.originalPrice)}</span>`
    : '';

  const badgeHTML = product.badge
    ? `<div class="product-badge ${product.isNew ? 'new-badge' : product.badge === 'Sale' ? 'sale-badge' : ''}">${product.badge}</div>`
    : '';

  const card = document.createElement('div');
  card.className = 'product-card reveal';
  card.innerHTML = `
    <div class="product-image">
      ${badgeHTML}
      <div class="product-image-inner">${product.emoji}</div>
      <div class="product-actions">
        <button class="product-action-btn" title="Add to Wishlist" onclick="toggleWishlist(event, ${product.id})">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        <button class="product-action-btn" title="Quick View" onclick="quickView(event, ${product.id})">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
        </button>
        <button class="product-action-btn" title="Add to Cart" onclick="addToCart(event, ${product.id})">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        </button>
      </div>
    </div>
    <div class="product-info">
      <p class="product-brand">${product.brand}</p>
      <h3 class="product-name">${product.name}</h3>
      <div class="product-price-row">
        <span class="product-price">${formatPrice(product.price)}</span>
        ${originalPriceHTML}
      </div>
    </div>
  `;
  card.addEventListener('click', (e) => {
    if (!e.target.closest('.product-action-btn')) {
      window.location.href = `product.html?id=${product.id}`;
    }
  });
  return card;
}

window.getProductById = getProductById;
window.filterProducts = filterProducts;
window.formatPrice = formatPrice;
window.createProductCard = createProductCard;
