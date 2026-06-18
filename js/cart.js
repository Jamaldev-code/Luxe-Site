// === CART MANAGEMENT ===

function getCart() {
  try { return JSON.parse(localStorage.getItem('luxe_cart') || '[]'); }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem('luxe_cart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const cart = getCart();
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cartBadge');
  if (badge) badge.textContent = total;
}

function addToCart(e, productId) {
  if (e) e.stopPropagation();
  const product = getProductById(productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart(cart);
  showToast(`${product.name} added to cart`);
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(i => i.id !== productId);
  saveCart(cart);
}

function updateQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart(cart);
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce((sum, item) => {
    const p = getProductById(item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function getCartItems() {
  return getCart().map(item => ({
    ...item,
    product: getProductById(item.id)
  })).filter(i => i.product);
}

// Wishlist
function getWishlist() {
  try { return JSON.parse(localStorage.getItem('luxe_wishlist') || '[]'); }
  catch { return []; }
}
function saveWishlist(list) { localStorage.setItem('luxe_wishlist', JSON.stringify(list)); }

function toggleWishlist(e, productId) {
  if (e) e.stopPropagation();
  const list = getWishlist();
  const idx = list.indexOf(productId);
  if (idx === -1) {
    list.push(productId);
    showToast('Added to your wishlist');
  } else {
    list.splice(idx, 1);
    showToast('Removed from wishlist');
  }
  saveWishlist(list);
}

// Toast
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// Quick View (placeholder)
function quickView(e, productId) {
  if (e) e.stopPropagation();
  window.location.href = `product.html?id=${productId}`;
}

// Init on load
document.addEventListener('DOMContentLoaded', updateCartBadge);

window.getCart = getCart;
window.saveCart = saveCart;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQty = updateQty;
window.getCartTotal = getCartTotal;
window.getCartItems = getCartItems;
window.toggleWishlist = toggleWishlist;
window.getWishlist = getWishlist;
window.showToast = showToast;
window.quickView = quickView;
