/*
  UNIKA — BE YOU storefront demo
  ---------------------------------------------------------
  EASY EDITING:
  1. Update product names, prices, ratings and colours in PRODUCTS.
  2. Change store colours and spacing in :root in styles.css.
  3. Text and section headings live in index.html.
  This is a front-end demo. Cart, wishlist and newsletter work in
  this browser session only; connect a backend for real orders.
*/

'use strict';

const PRODUCTS = [
  { id: 'linen-trousers', name: 'Linen Drawstring Trousers', category: 'men', type: 'pants', color: '#f8f7f2', accent: '#c7beb0', price: 1599, originalPrice: 2299, rating: '4.5', reviews: 390, discount: 30, isNew: true, section: 'trending' },
  { id: 'biker-jacket', name: 'Faux Leather Biker Jacket', category: 'men', type: 'jacket', color: '#272625', accent: '#c5a05e', price: 3999, originalPrice: 5999, rating: '4.8', reviews: 459, discount: 33, isNew: false, section: 'trending' },
  { id: 'corduroy-overshirt', name: 'Corduroy Overshirt', category: 'men', type: 'shirt', color: '#477553', accent: '#b8c1a8', price: 1999, originalPrice: 2799, rating: '4.1', reviews: 369, discount: 29, isNew: false, section: 'trending' },
  { id: 'waffle-henley', name: 'Waffle Henley', category: 'men', type: 'shirt', color: '#f7f6f2', accent: '#c7c0b5', price: 1199, originalPrice: 1699, rating: '4.3', reviews: 343, discount: 29, isNew: false, section: 'trending' },
  { id: 'pullover-hoodie', name: 'Essential Pullover Hoodie', category: 'men', type: 'hoodie', color: '#292929', accent: '#c8b99f', price: 1799, originalPrice: 2599, rating: '4.4', reviews: 383, discount: 31, isNew: true, section: 'new' },
  { id: 'poplin-shirt', name: 'Striped Poplin Shirt', category: 'men', type: 'shirt', color: '#3d5a86', accent: '#d7e0ed', price: 1299, originalPrice: 1899, rating: '4.4', reviews: 222, discount: 32, isNew: true, section: 'new' },
  { id: 'zari-kurta', name: 'Zari Border Kurta Set', category: 'women', type: 'kurta', color: '#b43d43', accent: '#d9b46a', price: 3499, originalPrice: 5499, rating: '4.8', reviews: 441, discount: 36, isNew: true, section: 'new' },
  { id: 'pleated-trousers', name: 'Pleated Wide Trousers', category: 'women', type: 'pants', color: '#282727', accent: '#bba06f', price: 1799, originalPrice: 2599, rating: '4.7', reviews: 152, discount: 31, isNew: true, section: 'new' },
  { id: 'carpenter-jeans', name: 'Relaxed Carpenter Jeans', category: 'men', type: 'pants', color: '#292929', accent: '#c6a05d', price: 2199, originalPrice: 2999, rating: '4.2', reviews: 493, discount: 27, isNew: false, section: 'best' },
  { id: 'oxford-shirt', name: 'Oxford Button-Down', category: 'men', type: 'shirt', color: '#3f5e8d', accent: '#d8e1ee', price: 1499, originalPrice: 2199, rating: '4.8', reviews: 496, discount: 32, isNew: true, section: 'best' },
  { id: 'pinafore-dress', name: 'Pinafore Cord Dress', category: 'kids', type: 'dress', color: '#b13b45', accent: '#d7b66c', price: 1199, originalPrice: 1699, rating: '4.7', reviews: 478, discount: 29, isNew: false, section: 'best' },
  { id: 'white-henley', name: 'Waffle Henley', category: 'men', type: 'shirt', color: '#f5f4ef', accent: '#c7c0b5', price: 1199, originalPrice: 1699, rating: '4.3', reviews: 343, discount: 29, isNew: false, section: 'best' }
];

const state = {
  cart: [],
  wishlist: [],
  activeFilter: 'all',
  searchQuery: '',
  currentProduct: null,
  selectedSize: 'M',
  drawerMode: 'cart',
  toastTimer: null
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const formatPrice = value => `₹${Number(value).toLocaleString('en-IN')}`;

function svgElement(content, viewBox = '0 0 420 520', className = '') {
  return `<svg class="${className}" viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${content}</svg>`;
}

// Original vector garment illustrations are generated here, so no external image files are needed.
function productArtwork(product, background = '#e9dfd0') {
  const garment = product.color || '#292929';
  const accent = product.accent || '#b99555';
  const common = `<rect width="420" height="520" fill="${background}"/><path d="M55 520V210a155 155 0 0 1 310 0v310" fill="#f5f0e8" opacity=".9"/><ellipse cx="210" cy="468" rx="145" ry="17" fill="#a69c90" opacity=".24"/><path d="M210 65v39m-23 5q23-29 46 0" fill="none" stroke="#9c7a40" stroke-width="4" stroke-linecap="round"/>`;
  let shape = '';
  const details = [];

  switch (product.type) {
    case 'pants':
      shape = `<path d="M145 126h130l20 310h-76l-14-204-13 204h-76z" fill="${garment}" stroke="#a69b8d" stroke-width="2"/><path d="M145 126h130v20H145z" fill="${garment}" stroke="#a69b8d" stroke-width="2"/><path d="M210 146v287M179 164v246M241 164v246" stroke="${accent}" stroke-width="2" opacity=".75"/>`;
      break;
    case 'jacket':
      shape = `<path d="M157 124 112 147 88 360l39 9 32-148v212h102V221l32 148 39-9-24-213-45-23-53 50z" fill="${garment}" stroke="#1e1b19" stroke-width="3"/><path d="m157 124 53 50 53-50-34 67h-38z" fill="#f0ece4"/><path d="M210 174v259" stroke="#77716b" stroke-width="2"/>`;
      details.push(`<circle cx="210" cy="270" r="6" fill="${accent}"/><circle cx="210" cy="320" r="6" fill="${accent}"/>`);
      break;
    case 'shirt':
      shape = `<path d="M161 128 113 151 89 354l41 9 30-142v212h100V221l30 142 41-9-24-203-48-23-49 41z" fill="${garment}" stroke="#9f9588" stroke-width="2"/><path d="m161 128 49 41 49-41-31 62h-36z" fill="${accent}" opacity=".8"/><path d="M210 170v263" stroke="#827a70" stroke-width="2"/>`;
      for (let y = 228; y <= 378; y += 42) details.push(`<circle cx="210" cy="${y}" r="5" fill="${accent}"/>`);
      if (product.id === 'poplin-shirt') details.push(`<path d="M150 250h120M150 292h120M150 334h120M150 376h120" stroke="#e6e8e9" stroke-width="8" opacity=".9"/>`);
      break;
    case 'hoodie':
      shape = `<path d="M165 125q45-40 90 0l42 23 34 208-41 10-30-136v193H160V230l-30 136-41-10 34-208z" fill="${garment}" stroke="#1f1d1b" stroke-width="3"/><path d="M165 125q45 49 90 0" fill="none" stroke="${accent}" stroke-width="7"/><path d="M160 356h100l10 50H150z" fill="none" stroke="${accent}" stroke-width="3" opacity=".6"/>`;
      break;
    case 'kurta':
      shape = `<path d="M166 133 128 151l-25 53 33 14 20-31-5 241h118l-5-241 20 31 33-14-25-53-38-18-44 22z" fill="${garment}" stroke="#96363a" stroke-width="2"/><path d="M210 155v273" stroke="${accent}" stroke-width="4"/><path d="M152 428h116" stroke="${accent}" stroke-width="8"/>`;
      details.push(`<path d="M163 140q47 47 94 0" fill="none" stroke="${accent}" stroke-width="3"/>`);
      break;
    case 'dress':
    default:
      shape = `<path d="M172 124q38 24 76 0l19 17-11 45-24 11 65 219q-87 30-174 0l65-219-24-11-11-45z" fill="${garment}" stroke="#9c8c7d" stroke-width="2"/><path d="M172 124q38 24 76 0" fill="none" stroke="${accent}" stroke-width="4"/><path d="M210 197v209" stroke="${accent}" stroke-width="2" opacity=".5"/>`;
      break;
  }
  return svgElement(common + shape + details.join(''), '0 0 420 520');
}

function heroArtwork() {
  const bg = `<circle cx="300" cy="165" r="112" fill="#e4d1ad"/><path d="M115 500V225a143 143 0 0 1 286 0v275" fill="#dfd1b8"/><path d="M160 500V260a98 98 0 0 1 196 0v240" fill="#f8f4ed"/><ellipse cx="260" cy="488" rx="200" ry="12" fill="#aaa195" opacity=".25"/>`;
  const blackDress = `<path d="M265 126q30 18 60 0l13 44-13 9-4 34 58 174q-73 17-146 0l58-174-4-34-13-9z" fill="#171412"/><path d="M265 126q30 18 60 0" fill="none" stroke="#171412" stroke-width="4"/><path d="M265 213q30 12 60 0" fill="none" stroke="#b99555" stroke-width="3"/><path d="M295 218v155" stroke="#716357" stroke-width="1.5" opacity=".5"/>`;
  const coat = `<path d="m385 270 35 15 17 120-15 4-20-82v115H330V327l-20 82-15-4 17-120 35-15 24 18z" fill="#cbb58f"/><path d="m355 270 19 18 19-18-13 31h-12z" fill="#f0e7d8"/><path d="M374 302v140" stroke="#ad9365" stroke-width="2"/><circle cx="374" cy="355" r="3" fill="#947c4d"/>`;
  const redDress = `<path d="M80 306q13 9 26 0l8 31 7 87q-23 7-46 0l7-87z" fill="#b12e35"/><path d="M80 306q13 9 26 0" fill="none" stroke="#d8b36c" stroke-width="2"/>`;
  return svgElement(`<rect width="560" height="500" fill="none"/>${bg}<path d="M295 48v32m-20 10q20-23 40 0" fill="none" stroke="#967744" stroke-width="3"/>${blackDress}${coat}${redDress}`, '0 0 560 500');
}

function categoryArtwork(type, color) {
  const data = { id: `category-${type}`, type, color, accent: '#c2a06a' };
  return productArtwork(data, '#e3d5bf');
}

function saleArtwork() {
  const clothes = [
    { x: 70, color: '#171412', type: 'dress' },
    { x: 178, color: '#bd9c5c', type: 'jacket' },
    { x: 286, color: '#e7d9c2', type: 'dress' },
    { x: 394, color: '#b52e37', type: 'shirt' },
    { x: 502, color: '#3e5c88', type: 'dress' }
  ];
  let garments = '';
  clothes.forEach((item, index) => {
    const shape = item.type === 'jacket'
      ? `<path d="M${item.x-30} 95l-26 14-14 90 17 4 15-61v82h56v-82l15 61 17-4-14-90-26-14-21 18z" fill="${item.color}"/>`
      : item.type === 'shirt'
      ? `<path d="M${item.x-25} 95l-25 13-12 89 17 4 12-60v83h66v-83l12 60 17-4-12-89-25-13-25 18z" fill="${item.color}"/>`
      : `<path d="M${item.x-18} 95q18 13 36 0l10 25-9 14 36 92q-37 13-74 0l36-92-9-14z" fill="${item.color}"/>`;
    garments += `<path d="M${item.x} 62v28m-15 0q15-19 30 0" fill="none" stroke="#967744" stroke-width="2"/>${shape}<path d="M${item.x} 310v-90" stroke="#967744" stroke-width="1.5"/>`;
  });
  return svgElement(`<rect width="620" height="390" fill="#e9dfcf"/><path d="M40 62h540" stroke="#171412" stroke-width="5" stroke-linecap="round"/><path d="M40 320h540" stroke="#967744" stroke-width="3"/>${garments}<text x="545" y="292" fill="#171412" font-family="Georgia,serif" font-size="51" text-anchor="end">40%</text>`, '0 0 620 390');
}

function editorialArtwork(type) {
  const isEthnic = type === 'ethnic';
  const base = isEthnic ? '#b23a42' : '#405f8d';
  const product = { type: isEthnic ? 'kurta' : 'pants', color: base, accent: '#c5a15d' };
  const art = productArtwork(product, isEthnic ? '#49342c' : '#292622');
  return art.replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ');
}

function renderArtwork() {
  $('#heroArtwork').innerHTML = heroArtwork();
  $('#categoryWomen').innerHTML = categoryArtwork('dress', '#292929');
  $('#categoryMen').innerHTML = categoryArtwork('jacket', '#8b6248');
  $('#categoryKids').innerHTML = categoryArtwork('dress', '#e5a0b5');
  $('#saleArtwork').innerHTML = saleArtwork();
  $('#ethnicArtwork').innerHTML = editorialArtwork('ethnic');
  $('#denimArtwork').innerHTML = editorialArtwork('denim');
}

function productCard(product) {
  const isWished = state.wishlist.includes(product.id);
  return `
    <article class="product-card" data-product-id="${product.id}" data-category="${product.category}" data-new="${product.isNew}" data-sale="${product.discount > 0}">
      <div class="product-visual" data-open-product="${product.id}" tabindex="0" role="button" aria-label="View ${product.name}">
        ${productArtwork(product)}
        <div class="product-badges">
          <span class="discount-badge">-${product.discount}%</span>
          ${product.isNew ? '<span class="new-badge">New</span>' : ''}
        </div>
        <button class="wishlist-toggle ${isWished ? 'is-active' : ''}" type="button" data-wishlist="${product.id}" aria-label="${isWished ? 'Remove from' : 'Add to'} wishlist" aria-pressed="${isWished}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 5.3-8.8 11-8.8 11S3.2 14.1 3.2 8.8A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.7Z"/></svg>
        </button>
        <button class="quick-add" type="button" data-quick-add="${product.id}">Quick add</button>
      </div>
      <div class="product-info">
        <h3 class="product-title" data-open-product="${product.id}">${product.name}</h3>
        <div class="product-price-line"><span class="product-price">${formatPrice(product.price)}</span><span class="original-price">${formatPrice(product.originalPrice)}</span><span class="off-text">${product.discount}% off</span></div>
        <div class="rating-line"><span class="rating-score">${product.rating} ★</span><span>(${product.reviews})</span></div>
      </div>
    </article>`;
}

function renderProducts() {
  const bySection = (section) => PRODUCTS.filter(product => product.section === section).map(productCard).join('');
  $('#trendingGrid').innerHTML = bySection('trending');
  $('#newArrivalsGrid').innerHTML = bySection('new');
  $('#bestSellersGrid').innerHTML = bySection('best');
  applyProductFilters();
}

function applyProductFilters() {
  const query = state.searchQuery.trim().toLowerCase();
  const empty = $('#emptyResults');
  const heading = $('.product-section#trending .section-heading h2');

  // Search results are collected into one grid so a match is never hidden
  // lower down in another collection section.
  if (query) {
    const matches = PRODUCTS.filter(product =>
      `${product.name} ${product.category} ${product.type}`.toLowerCase().includes(query)
    );
    $('#trendingGrid').innerHTML = matches.map(productCard).join('');
    $('#new-arrivals').hidden = true;
    $('#best-sellers').hidden = true;
    if (empty) empty.hidden = matches.length !== 0;
    if (heading) heading.textContent = 'Search results';
  } else {
    $('#new-arrivals').hidden = false;
    $('#best-sellers').hidden = false;
    $('#trendingGrid').innerHTML = PRODUCTS.filter(product => product.section === 'trending').map(productCard).join('');
    $('#newArrivalsGrid').innerHTML = PRODUCTS.filter(product => product.section === 'new').map(productCard).join('');
    $('#bestSellersGrid').innerHTML = PRODUCTS.filter(product => product.section === 'best').map(productCard).join('');

    let visibleCount = 0;
    $$('.product-card').forEach(card => {
      const product = PRODUCTS.find(item => item.id === card.dataset.productId);
      if (!product) return;
      const matchesFilter = state.activeFilter === 'all'
        || (state.activeFilter === 'new' && product.isNew)
        || (state.activeFilter === 'sale' && product.discount > 0)
        || product.category === state.activeFilter;
      card.hidden = !matchesFilter;
      if (matchesFilter) visibleCount++;
    });
    if (empty) empty.hidden = visibleCount !== 0;
    if (heading) heading.textContent = state.activeFilter === 'all' ? 'Trending' : filterHeading(state.activeFilter);
  }

  $$('.main-nav [data-filter]').forEach(link => link.classList.toggle('active', link.dataset.filter === state.activeFilter));
}

function filterHeading(filter) {
  return ({ women: 'Shop Women', men: 'Shop Men', kids: 'Shop Kids', sale: 'Sale favourites', new: 'New in' })[filter] || 'Trending';
}

function setFilter(filter, shouldScroll = true) {
  state.activeFilter = filter || 'all';
  state.searchQuery = '';
  $('#searchInput').value = '';
  applyProductFilters();
  closeMobileNav();
  if (shouldScroll) $('#trending').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2500);
}

function updateHeaderCounts() {
  $('#cartCount').textContent = state.cart.reduce((total, item) => total + item.quantity, 0);
  $('#cartCount').classList.toggle('visible', state.cart.length > 0);
  $('#wishlistCount').textContent = state.wishlist.length;
  $('#wishlistCount').classList.toggle('visible', state.wishlist.length > 0);
}

function toggleWishlist(productId) {
  const index = state.wishlist.indexOf(productId);
  if (index >= 0) {
    state.wishlist.splice(index, 1);
    showToast('Removed from your wishlist');
  } else {
    state.wishlist.push(productId);
    showToast('Added to your wishlist');
  }
  updateHeaderCounts();
  $$('.wishlist-toggle').forEach(button => {
    const active = state.wishlist.includes(button.dataset.wishlist);
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
    button.setAttribute('aria-label', `${active ? 'Remove from' : 'Add to'} wishlist`);
  });
  if (state.drawerMode === 'wishlist' && $('#sideDrawer').classList.contains('is-open')) renderDrawer();
}

function addToCart(productId, size = 'M') {
  const product = PRODUCTS.find(item => item.id === productId);
  if (!product) return;
  const existing = state.cart.find(item => item.id === productId && item.size === size);
  if (existing) existing.quantity += 1;
  else state.cart.push({ id: productId, size, quantity: 1 });
  updateHeaderCounts();
  showToast(`${product.name} added to your bag`);
}

function cartSubtotal() {
  return state.cart.reduce((total, item) => {
    const product = PRODUCTS.find(entry => entry.id === item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function openDrawer(mode = 'cart') {
  state.drawerMode = mode;
  $('#drawerTitle').textContent = mode === 'cart' ? 'Your bag' : 'Your wishlist';
  $('#sideDrawer').classList.add('is-open');
  $('#sideDrawer').setAttribute('aria-hidden', 'false');
  $('#drawerBackdrop').classList.add('is-visible');
  document.body.classList.add('no-scroll');
  renderDrawer();
}

function closeDrawer() {
  $('#sideDrawer').classList.remove('is-open');
  $('#sideDrawer').setAttribute('aria-hidden', 'true');
  $('#drawerBackdrop').classList.remove('is-visible');
  document.body.classList.remove('no-scroll');
}

function renderDrawer() {
  const content = $('#drawerContent');
  const footer = $('#drawerFooter');
  if (state.drawerMode === 'wishlist') {
    const products = state.wishlist.map(id => PRODUCTS.find(product => product.id === id)).filter(Boolean);
    if (!products.length) {
      content.innerHTML = '<div class="drawer-empty">Your wishlist is waiting for a little love.<br />Tap the heart on a product to save it here.</div>';
    } else {
      content.innerHTML = products.map(product => `
        <div class="drawer-item">
          <div class="drawer-item-art">${productArtwork(product)}</div>
          <div><h3>${product.name}</h3><p>${formatPrice(product.price)}</p><button class="remove-item" type="button" data-remove-wishlist="${product.id}">Remove</button></div>
          <button class="icon-button" type="button" data-wishlist-add="${product.id}" aria-label="Add ${product.name} to bag">＋</button>
        </div>`).join('');
    }
    footer.innerHTML = products.length ? '<button class="button button-dark" type="button" data-drawer-close>Continue shopping</button>' : '';
    return;
  }

  if (!state.cart.length) {
    content.innerHTML = '<div class="drawer-empty">Your bag is currently empty.<br />Discover something you love.</div>';
    footer.innerHTML = '<button class="button button-dark" type="button" data-drawer-close>Continue shopping</button>';
    return;
  }

  content.innerHTML = state.cart.map(item => {
    const product = PRODUCTS.find(entry => entry.id === item.id);
    if (!product) return '';
    return `
      <div class="drawer-item">
        <div class="drawer-item-art">${productArtwork(product)}</div>
        <div><h3>${product.name}</h3><p>Size: ${item.size} · ${formatPrice(product.price)}</p><div class="quantity-control"><button type="button" data-quantity="minus" data-id="${item.id}" data-size="${item.size}" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button type="button" data-quantity="plus" data-id="${item.id}" data-size="${item.size}" aria-label="Increase quantity">+</button></div></div>
        <button class="remove-item" type="button" data-remove-cart="${item.id}" data-size="${item.size}">Remove</button>
      </div>`;
  }).join('');
  footer.innerHTML = `<div class="drawer-total"><span>Subtotal</span><strong>${formatPrice(cartSubtotal())}</strong></div><button class="button button-dark" type="button" id="checkoutButton">Proceed to checkout</button><p class="drawer-footnote">Shipping and taxes calculated at checkout.</p>`;
}

function changeQuantity(productId, size, direction) {
  const item = state.cart.find(entry => entry.id === productId && entry.size === size);
  if (!item) return;
  item.quantity += direction === 'plus' ? 1 : -1;
  if (item.quantity <= 0) state.cart = state.cart.filter(entry => entry !== item);
  updateHeaderCounts();
  renderDrawer();
}

function removeCartItem(productId, size) {
  state.cart = state.cart.filter(item => !(item.id === productId && item.size === size));
  updateHeaderCounts();
  renderDrawer();
}

function openProduct(productId) {
  const product = PRODUCTS.find(item => item.id === productId);
  if (!product) return;
  state.currentProduct = product;
  state.selectedSize = 'M';
  $('#modalArtwork').innerHTML = productArtwork(product);
  $('#modalCategory').textContent = product.category.toUpperCase();
  $('#modalProductTitle').textContent = product.name;
  $('#modalPrice').textContent = `${formatPrice(product.price)}  ·  ${product.discount}% off`;
  $('#selectedSizeLabel').textContent = state.selectedSize;
  $$('.size-option').forEach(button => button.classList.toggle('selected', button.textContent === 'M'));
  $('#modalBackdrop').classList.add('is-visible');
  document.body.classList.add('no-scroll');
}

function closeProductModal() {
  $('#modalBackdrop').classList.remove('is-visible');
  document.body.classList.remove('no-scroll');
  state.currentProduct = null;
}

function closeMobileNav() {
  $('#mainNav').classList.remove('is-open');
  $('#menuToggle').setAttribute('aria-expanded', 'false');
  $('#mobileNavBackdrop').classList.remove('is-visible');
}

function toggleMobileNav() {
  const open = !$('#mainNav').classList.contains('is-open');
  $('#mainNav').classList.toggle('is-open', open);
  $('#menuToggle').setAttribute('aria-expanded', String(open));
  $('#mobileNavBackdrop').classList.toggle('is-visible', open);
}

function handleSearch(event) {
  event.preventDefault();
  state.searchQuery = $('#searchInput').value.trim();
  state.activeFilter = 'all';
  applyProductFilters();
  closeMobileNav();
  $('#trending').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function bindEvents() {
  document.addEventListener('click', event => {
    const filterLink = event.target.closest('[data-filter]');
    if (filterLink) {
      event.preventDefault();
      setFilter(filterLink.dataset.filter);
      return;
    }

    const clearFilter = event.target.closest('[data-clear-filter]');
    if (clearFilter) { setFilter('all'); return; }

    const wishlistButton = event.target.closest('[data-wishlist]');
    if (wishlistButton) { event.stopPropagation(); toggleWishlist(wishlistButton.dataset.wishlist); return; }

    const quickAdd = event.target.closest('[data-quick-add]');
    if (quickAdd) { event.stopPropagation(); addToCart(quickAdd.dataset.quickAdd); return; }

    const productTrigger = event.target.closest('[data-open-product]');
    if (productTrigger) { openProduct(productTrigger.dataset.openProduct); return; }

    const removeWishlist = event.target.closest('[data-remove-wishlist]');
    if (removeWishlist) { toggleWishlist(removeWishlist.dataset.removeWishlist); return; }

    const addWishlistToBag = event.target.closest('[data-wishlist-add]');
    if (addWishlistToBag) {
      addToCart(addWishlistToBag.dataset.wishlistAdd);
      showToast('Item added to your bag');
      return;
    }

    const quantityButton = event.target.closest('[data-quantity]');
    if (quantityButton) { changeQuantity(quantityButton.dataset.id, quantityButton.dataset.size, quantityButton.dataset.quantity); return; }

    const removeCart = event.target.closest('[data-remove-cart]');
    if (removeCart) { removeCartItem(removeCart.dataset.removeCart, removeCart.dataset.size); return; }

    if (event.target.closest('[data-drawer-close]')) { closeDrawer(); return; }

    if (event.target.closest('#checkoutButton')) {
      showToast('Demo checkout: connect a payment gateway to accept orders.');
      return;
    }

    const footerInfo = event.target.closest('[data-footer-info]');
    if (footerInfo) { event.preventDefault(); showToast(`${footerInfo.dataset.footerInfo} page can be connected here.`); return; }
  });

  $$('.product-visual[data-open-product]').forEach(element => {
    element.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault(); openProduct(element.dataset.openProduct);
      }
    });
  });

  $('#searchForm').addEventListener('submit', handleSearch);
  $('#searchInput').addEventListener('input', () => {
    if (!$('#searchInput').value.trim()) {
      state.searchQuery = '';
      applyProductFilters();
    }
  });
  $('#cartButton').addEventListener('click', () => openDrawer('cart'));
  $('#wishlistButton').addEventListener('click', () => openDrawer('wishlist'));
  $('#closeDrawer').addEventListener('click', closeDrawer);
  $('#drawerBackdrop').addEventListener('click', closeDrawer);
  $('#menuToggle').addEventListener('click', toggleMobileNav);
  $('#mobileNavBackdrop').addEventListener('click', closeMobileNav);
  $('#closeModal').addEventListener('click', closeProductModal);
  $('#modalBackdrop').addEventListener('click', event => { if (event.target === $('#modalBackdrop')) closeProductModal(); });
  $('#sizeOptions').addEventListener('click', event => {
    const button = event.target.closest('.size-option');
    if (!button) return;
    state.selectedSize = button.textContent;
    $$('.size-option').forEach(option => option.classList.toggle('selected', option === button));
    $('#selectedSizeLabel').textContent = state.selectedSize;
  });
  $('#modalAddButton').addEventListener('click', () => {
    if (!state.currentProduct) return;
    addToCart(state.currentProduct.id, state.selectedSize);
    closeProductModal();
  });
  $('#accountButton').addEventListener('click', () => showToast('Account sign-in can be connected to your customer login system.'));
  $('#newsletterForm').addEventListener('submit', event => {
    event.preventDefault();
    const email = $('#newsletterEmail').value.trim();
    if (!email) return;
    $('#newsletterMessage').textContent = 'Thank you! You are on the UNIKA list.';
    $('#newsletterEmail').value = '';
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeDrawer(); closeProductModal(); closeMobileNav();
    }
  });
}

function init() {
  renderArtwork();
  renderProducts();
  bindEvents();
  updateHeaderCounts();
}

document.addEventListener('DOMContentLoaded', init);
