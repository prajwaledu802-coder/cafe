/**
 * ═══════════════════════════════════════════
 * BREVA CAFÉ — script.js
 * Fully modular, interactive café dashboard
 * ═══════════════════════════════════════════
 */

/* ─────────────────────────────────────────
   DATA — Menu Items
───────────────────────────────────────── */
const MENU_ITEMS = [
  // Coffee
  { id: 1,  name: 'Espresso Doppio',       desc: 'Double shot of our signature dark roast blend.',       price: 180, category: 'coffee',   emoji: '☕', badge: 'popular' },
  { id: 2,  name: 'Creamy Cappuccino',      desc: 'Velvety microfoam, perfectly balanced espresso.',      price: 220, category: 'coffee',   emoji: '🍵', badge: 'popular' },
  { id: 3,  name: 'Caramel Macchiato',      desc: 'Vanilla, espresso, steamed milk & caramel drizzle.',  price: 260, category: 'coffee',   emoji: '🧋', badge: null },
  { id: 4,  name: 'Cold Brew Float',        desc: 'Slow-steeped cold brew with vanilla ice cream.',       price: 300, category: 'coffee',   emoji: '🥛', badge: 'new' },
  { id: 5,  name: 'Matcha Latte',           desc: 'Ceremonial grade matcha with oat milk.',               price: 280, category: 'coffee',   emoji: '🍃', badge: 'new' },
  // Food
  { id: 6,  name: 'Smashed Burger',         desc: 'Double smash patty, secret sauce, brioche bun.',      price: 440, category: 'food',     emoji: '🍔', badge: 'popular' },
  { id: 7,  name: 'Truffle Margherita',     desc: 'San Marzano tomato, burrata, truffle oil drizzle.',   price: 520, category: 'food',     emoji: '🍕', badge: null },
  { id: 8,  name: 'Club Sandwich',          desc: 'Triple-decker with grilled chicken & avocado.',        price: 380, category: 'food',     emoji: '🥪', badge: null },
  { id: 9,  name: 'Avocado Toast',          desc: 'Sourdough, smashed avo, poached egg, chilli flakes.', price: 340, category: 'food',     emoji: '🥑', badge: 'popular' },
  { id: 10, name: 'Pasta Arrabbiata',       desc: 'Penne in spicy tomato sauce, fresh basil & parm.',    price: 360, category: 'food',     emoji: '🍝', badge: null },
  // Desserts
  { id: 11, name: 'Belgian Waffle Stack',   desc: 'Crispy waffles, fresh berries, maple whipped cream.', price: 320, category: 'desserts', emoji: '🧇', badge: 'popular' },
  { id: 12, name: 'Tiramisu',               desc: 'Classic Italian, espresso soaked ladyfingers.',        price: 280, category: 'desserts', emoji: '🎂', badge: null },
  { id: 13, name: 'Molten Lava Cake',       desc: 'Warm dark chocolate cake with vanilla gelato.',        price: 300, category: 'desserts', emoji: '🍫', badge: 'new' },
  { id: 14, name: 'NY Cheesecake',          desc: 'Dense, creamy New York-style with berry compote.',     price: 260, category: 'desserts', emoji: '🍰', badge: null },
  // Drinks
  { id: 15, name: 'Berry Blast Smoothie',   desc: 'Mixed berries, banana, Greek yoghurt, chia seeds.',   price: 260, category: 'drinks',   emoji: '🍓', badge: null },
  { id: 16, name: 'Mango Lassi',            desc: 'Alphonso mango, chilled yoghurt, cardamom pinch.',    price: 200, category: 'drinks',   emoji: '🥭', badge: 'popular' },
  { id: 17, name: 'Watermelon Cooler',      desc: 'Fresh watermelon juice, mint, lime, pink Himalayan.', price: 220, category: 'drinks',   emoji: '🍉', badge: null },
  { id: 18, name: 'Iced Passion Tea',       desc: 'Hibiscus blend, passionfruit, lychee, chilled.',       price: 240, category: 'drinks',   emoji: '🧃', badge: 'new' },
];

/* ─────────────────────────────────────────
   STATE
───────────────────────────────────────── */
let cart = [];
let favorites = JSON.parse(localStorage.getItem('breva_favorites') || '[]');
let currentCategory = 'all';

/* ─────────────────────────────────────────
   LOADER
───────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('hidden');
    initApp();
  }, 2200);
});

function initApp() {
  initNavbar();
  renderMenuWithDelay();
  initCart();
  initCheckout();
  initRevealObserver();
  initCounters();
  initCategoryFilter();
  initAdminSearch();
  initThemeToggle();
  initRipple();
  renderMyOrders();
  renderAdminOrders();
  updateAdminStats();
}

/* ─────────────────────────────────────────
   NAVBAR
───────────────────────────────────────── */
function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    highlightActiveNav();
  }, { passive: true });

  // Hamburger
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close mobile nav on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }); }
    });
  });
}

function highlightActiveNav() {
  const sections = ['hero','menu','orders','admin','contact'];
  const scrollY  = window.scrollY + 120;

  sections.forEach(id => {
    const section = document.getElementById(id);
    if (!section) return;
    const top    = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const link   = document.querySelector(`.nav-link[data-section="${id}"]`);
    if (link) link.classList.toggle('active', scrollY >= top && scrollY < bottom);
  });
}

/* ─────────────────────────────────────────
   THEME TOGGLE
───────────────────────────────────────── */
function initThemeToggle() {
  const btn  = document.getElementById('themeToggle');
  const icon = btn.querySelector('.theme-icon');
  const dark = localStorage.getItem('breva_theme') === 'dark';
  if (dark) { document.body.classList.add('dark'); icon.textContent = '☀️'; }

  btn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    icon.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('breva_theme', isDark ? 'dark' : 'light');
  });
}

/* ─────────────────────────────────────────
   RIPPLE EFFECT
───────────────────────────────────────── */
function initRipple() {
  document.addEventListener('click', e => {
    const btn = e.target.closest('.ripple');
    if (!btn) return;
    const wave  = document.createElement('span');
    const rect  = btn.getBoundingClientRect();
    const size  = Math.max(rect.width, rect.height);
    wave.classList.add('ripple-wave');
    wave.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px`;
    btn.appendChild(wave);
    wave.addEventListener('animationend', () => wave.remove());
  });
}

/* ─────────────────────────────────────────
   HERO COUNTER ANIMATION
───────────────────────────────────────── */
function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = +el.dataset.target;
      let current  = 0;
      const step   = target / 60;
      const timer  = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current).toLocaleString();
        if (current >= target) clearInterval(timer);
      }, 20);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

/* ─────────────────────────────────────────
   SCROLL REVEAL
───────────────────────────────────────── */
function initRevealObserver() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${i * 0.07}s`;
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ─────────────────────────────────────────
   MENU RENDERING
───────────────────────────────────────── */
function renderMenuWithDelay() {
  const skeletonGrid = document.getElementById('skeletonGrid');
  const menuGrid     = document.getElementById('menuGrid');

  setTimeout(() => {
    skeletonGrid.style.display = 'none';
    menuGrid.style.display     = 'grid';
    renderMenu('all');
  }, 1400);
}

function renderMenu(category) {
  const menuGrid = document.getElementById('menuGrid');
  const items    = category === 'all' ? MENU_ITEMS : MENU_ITEMS.filter(i => i.category === category);
  menuGrid.innerHTML = '';

  items.forEach((item, index) => {
    const card = createMenuCard(item, index);
    menuGrid.appendChild(card);
  });
}

function createMenuCard(item, index) {
  const isFav = favorites.includes(item.id);
  const qty   = getCartQty(item.id);

  const card  = document.createElement('div');
  card.className = 'menu-card';
  card.style.animationDelay = `${index * 0.07}s`;
  card.dataset.id = item.id;

  const badgeHtml = item.badge
    ? `<div class="card-badge ${item.badge}">${item.badge === 'popular' ? '🔥 Popular' : item.badge === 'new' ? '✨ New' : item.badge}</div>`
    : '';

  card.innerHTML = `
    <div class="card-img-wrap">
      <div class="card-emoji">${item.emoji}</div>
      ${badgeHtml}
      <button class="card-fav-btn ${isFav ? 'active' : ''}" data-id="${item.id}" title="Favourite">${isFav ? '❤️' : '🤍'}</button>
    </div>
    <div class="card-body">
      <h3 class="card-name">${item.name}</h3>
      <p class="card-desc">${item.desc}</p>
      <div class="card-footer">
        <div class="card-price">₹${item.price}<span></span></div>
        <div class="card-controls">
          <button class="add-btn ripple ${qty > 0 ? 'added' : ''}" data-id="${item.id}" ${qty > 0 ? 'style="display:none"' : ''}>
            <span>+</span> Add
          </button>
          <div class="qty-stepper ${qty > 0 ? 'show' : ''}" data-id="${item.id}">
            <button class="qty-btn minus" data-id="${item.id}">−</button>
            <span class="qty-count" data-id="${item.id}">${qty}</span>
            <button class="qty-btn plus" data-id="${item.id}">+</button>
          </div>
        </div>
      </div>
    </div>
  `;

  // Fav button
  card.querySelector('.card-fav-btn').addEventListener('click', e => {
    e.stopPropagation();
    toggleFavorite(item.id, e.currentTarget);
  });

  // Add button
  const addBtn = card.querySelector('.add-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      addToCart(item);
      addBtn.style.display = 'none';
      card.querySelector(`.qty-stepper[data-id="${item.id}"]`).classList.add('show');
      card.querySelector(`.qty-count[data-id="${item.id}"]`).textContent = getCartQty(item.id);
      showToast(`${item.emoji} ${item.name} added to cart!`, 'success');
    });
  }

  // Stepper
  card.querySelector('.qty-btn.minus').addEventListener('click', () => {
    updateCartQty(item.id, -1);
    const newQty = getCartQty(item.id);
    card.querySelector(`.qty-count[data-id="${item.id}"]`).textContent = newQty;
    if (newQty === 0) {
      card.querySelector(`.qty-stepper[data-id="${item.id}"]`).classList.remove('show');
      card.querySelector(`.add-btn[data-id="${item.id}"], .add-btn`).style.display = 'flex';
    }
  });
  card.querySelector('.qty-btn.plus').addEventListener('click', () => {
    addToCart(item);
    card.querySelector(`.qty-count[data-id="${item.id}"]`).textContent = getCartQty(item.id);
  });

  return card;
}

function toggleFavorite(id, btn) {
  const idx = favorites.indexOf(id);
  if (idx === -1) {
    favorites.push(id);
    btn.textContent = '❤️';
    btn.classList.add('active');
    showToast('Added to favourites!', 'info');
  } else {
    favorites.splice(idx, 1);
    btn.textContent = '🤍';
    btn.classList.remove('active');
  }
  localStorage.setItem('breva_favorites', JSON.stringify(favorites));
}

/* ─────────────────────────────────────────
   CATEGORY FILTER
───────────────────────────────────────── */
function initCategoryFilter() {
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.cat;
      const menuGrid  = document.getElementById('menuGrid');
      menuGrid.style.opacity = '0';
      menuGrid.style.transform = 'translateY(10px)';
      setTimeout(() => {
        renderMenu(currentCategory);
        menuGrid.style.transition = 'opacity 0.4s, transform 0.4s';
        menuGrid.style.opacity = '1';
        menuGrid.style.transform = 'translateY(0)';
      }, 250);
    });
  });
}

/* ─────────────────────────────────────────
   CART — Core Logic
───────────────────────────────────────── */
function getCartQty(id) {
  const item = cart.find(i => i.id === id);
  return item ? item.qty : 0;
}

function addToCart(menuItem) {
  const existing = cart.find(i => i.id === menuItem.id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...menuItem, qty: 1 });
  }
  updateCartUI();
}

function updateCartQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartUI();
  refreshMenuCardQty(id);
}

function refreshMenuCardQty(id) {
  const card = document.querySelector(`.menu-card[data-id="${id}"]`);
  if (!card) return;
  const stepper = card.querySelector(`.qty-stepper[data-id="${id}"]`);
  const addBtn  = card.querySelector('.add-btn');
  if (stepper) stepper.classList.remove('show');
  if (addBtn)  addBtn.style.display = 'flex';
}

function getCartTotals() {
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const gst      = Math.round(subtotal * 0.05);
  const total    = subtotal + gst;
  return { subtotal, gst, total };
}

function updateCartUI() {
  const badge    = document.getElementById('cartBadge');
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  badge.textContent = totalQty;
  badge.classList.toggle('show', totalQty > 0);

  renderCartItems();
  updateCartTotals();
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  const empty     = document.getElementById('cartEmpty');
  const footer    = document.getElementById('cartFooter');

  container.innerHTML = '';

  if (cart.length === 0) {
    container.appendChild(empty);
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';

  cart.forEach(item => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.dataset.id = item.id;
    el.innerHTML = `
      <div class="ci-emoji">${item.emoji}</div>
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-price">₹${(item.price * item.qty).toLocaleString()}</div>
      </div>
      <div class="ci-controls">
        <button class="qty-btn minus" data-id="${item.id}">−</button>
        <span class="qty-count">${item.qty}</span>
        <button class="qty-btn plus" data-id="${item.id}">+</button>
        <button class="qty-btn" data-remove="${item.id}" style="background:#FEE2E2;color:#EF4444">✕</button>
      </div>
    `;

    el.querySelector('.minus').addEventListener('click', () => {
      updateCartQty(item.id, -1);
      if (getCartQty(item.id) === 0) refreshMenuCardQty(item.id);
    });
    el.querySelector('.plus').addEventListener('click', () => {
      updateCartQty(item.id, 1);
      const card = document.querySelector(`.menu-card[data-id="${item.id}"]`);
      if (card) {
        const qc = card.querySelector(`.qty-count[data-id="${item.id}"]`);
        if (qc) qc.textContent = getCartQty(item.id);
      }
    });
    el.querySelector('[data-remove]').addEventListener('click', () => {
      el.classList.add('removing');
      setTimeout(() => removeFromCart(item.id), 300);
    });

    container.appendChild(el);
  });
}

function updateCartTotals() {
  const { subtotal, gst, total } = getCartTotals();
  document.getElementById('cartSubtotal').textContent = `₹${subtotal.toLocaleString()}`;
  document.getElementById('cartGst').textContent      = `₹${gst.toLocaleString()}`;
  document.getElementById('cartTotal').textContent    = `₹${total.toLocaleString()}`;
}

/* ─────────────────────────────────────────
   CART PANEL — Open/Close
───────────────────────────────────────── */
function initCart() {
  const cartBtn     = document.getElementById('cartBtn');
  const cartPanel   = document.getElementById('cartPanel');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartClose   = document.getElementById('cartClose');
  const checkoutBtn = document.getElementById('checkoutBtn');

  const openCart  = () => { cartPanel.classList.add('open'); cartOverlay.classList.add('show'); document.body.style.overflow = 'hidden'; };
  const closeCart = () => { cartPanel.classList.remove('open'); cartOverlay.classList.remove('show'); document.body.style.overflow = ''; };

  cartBtn.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  checkoutBtn.addEventListener('click', () => {
    closeCart();
    openCheckoutModal();
  });
}

/* ─────────────────────────────────────────
   CHECKOUT MODAL
───────────────────────────────────────── */
function openCheckoutModal() {
  if (cart.length === 0) { showToast('Your cart is empty!', 'error'); return; }
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.add('show');
  document.body.style.overflow = 'hidden';
  populateOrderSummary();
}

function populateOrderSummary() {
  const summaryEl = document.getElementById('modalOrderSummary');
  const { total } = getCartTotals();
  summaryEl.innerHTML = cart.map(i => `
    <div class="summary-item">
      <span>${i.emoji} ${i.name} × ${i.qty}</span>
      <span>₹${(i.price * i.qty).toLocaleString()}</span>
    </div>
  `).join('');
  document.getElementById('modalTotal').textContent = `₹${total.toLocaleString()}`;
}

function initCheckout() {
  document.getElementById('modalClose').addEventListener('click', closeCheckoutModal);
  document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modalOverlay')) closeCheckoutModal();
  });
  document.getElementById('placeOrderBtn').addEventListener('click', handlePlaceOrder);
  document.getElementById('successClose').addEventListener('click', () => {
    document.getElementById('successOverlay').classList.remove('show');
    document.body.style.overflow = '';
    renderMyOrders();
    renderAdminOrders();
    updateAdminStats();
  });
}

function closeCheckoutModal() {
  document.getElementById('modalOverlay').classList.remove('show');
  document.body.style.overflow = '';
}

async function handlePlaceOrder() {
  const name    = document.getElementById('custName').value.trim();
  const phone   = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();

  if (!name || !phone || !address) {
    showToast('Please fill in all fields!', 'error');
    shakeModal();
    return;
  }
  if (!/^[\+\d\s\-\(\)]{8,15}$/.test(phone)) {
    showToast('Please enter a valid phone number!', 'error');
    return;
  }

  // Simulate loading
  const btn     = document.getElementById('placeOrderBtn');
  const btnText = document.getElementById('placeOrderText');
  const spinner = document.getElementById('btnSpinner');
  btn.disabled  = true;
  btnText.style.display  = 'none';
  spinner.style.display  = 'block';

  await delay(1600);

  // Save order
  const order = saveOrder({ name, phone, address });

  // Reset loading
  btn.disabled = false;
  btnText.style.display  = 'inline';
  spinner.style.display  = 'none';

  // Close checkout, show success
  closeCheckoutModal();
  showSuccessModal(order.id);

  // Clear cart
  cart = [];
  updateCartUI();
  resetMenuCardQtys();
  clearCheckoutForm();
}

function saveOrder({ name, phone, address }) {
  const { total } = getCartTotals();
  const order = {
    id:      'BRV-' + Date.now().toString(36).toUpperCase(),
    name,
    phone,
    address,
    items:   cart.map(i => ({ id: i.id, name: i.name, emoji: i.emoji, price: i.price, qty: i.qty })),
    total,
    status:  'pending',
    date:    new Date().toISOString(),
  };

  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem('breva_orders', JSON.stringify(orders));
  return order;
}

function getOrders() {
  return JSON.parse(localStorage.getItem('breva_orders') || '[]');
}

function resetMenuCardQtys() {
  document.querySelectorAll('.qty-stepper').forEach(s => s.classList.remove('show'));
  document.querySelectorAll('.add-btn').forEach(b => { b.style.display = 'flex'; b.classList.remove('added'); });
  document.querySelectorAll('.qty-count').forEach(c => c.textContent = '0');
}

function clearCheckoutForm() {
  ['custName','custPhone','custAddress'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
}

function shakeModal() {
  const modal = document.getElementById('checkoutModal');
  modal.style.animation = 'none';
  modal.style.transform = 'scale(1)';
  modal.animate([
    { transform: 'translateX(0)' },
    { transform: 'translateX(-10px)' },
    { transform: 'translateX(10px)' },
    { transform: 'translateX(-6px)' },
    { transform: 'translateX(6px)' },
    { transform: 'translateX(0)' },
  ], { duration: 400, easing: 'ease' });
}

/* ─────────────────────────────────────────
   SUCCESS MODAL & CONFETTI
───────────────────────────────────────── */
function showSuccessModal(orderId) {
  document.getElementById('successOrderId').textContent = orderId;
  document.getElementById('successOverlay').classList.add('show');
  document.body.style.overflow = 'hidden';
  showConfetti();
  showToast('🎉 Order placed successfully!', 'success');
}

function showConfetti() {
  const container = document.getElementById('confettiCanvas');
  container.innerHTML = '';
  const colors = ['#2563EB','#3B82F6','#93C5FD','#DBEAFE','#F59E0B','#10B981','#EF4444'];

  for (let i = 0; i < 40; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    const dx = (Math.random() - 0.5) * 300;
    const dy = Math.random() * 200 + 100;
    piece.style.cssText = `
      left: ${Math.random() * 100}%;
      top:  0;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      width: ${Math.random() * 8 + 6}px;
      height: ${Math.random() * 8 + 6}px;
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      --dx: ${dx}px;
      --dy: ${dy}px;
      animation-delay: ${Math.random() * 0.6}s;
      animation-duration: ${Math.random() * 0.6 + 1.2}s;
    `;
    container.appendChild(piece);
  }
}

/* ─────────────────────────────────────────
   MY ORDERS SECTION
───────────────────────────────────────── */
function renderMyOrders() {
  const list   = document.getElementById('myOrdersList');
  const orders = getOrders();
  list.innerHTML = '';

  if (orders.length === 0) {
    list.innerHTML = `<div class="empty-state reveal visible"><span class="es-icon">📋</span><p>No orders yet. Start by browsing the menu!</p></div>`;
    return;
  }

  orders.forEach((order, i) => {
    const card = document.createElement('div');
    card.className = 'order-card reveal';
    card.style.animationDelay = `${i * 0.08}s`;
    const itemStr = order.items.map(it => `${it.emoji} ${it.name} ×${it.qty}`).join(', ');
    const dateStr = new Date(order.date).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

    card.innerHTML = `
      <div class="oc-icon">🧾</div>
      <div class="oc-info">
        <div class="oc-id">${order.id}</div>
        <div class="oc-items">${itemStr}</div>
        <div class="oc-date">${dateStr}</div>
      </div>
      <div class="oc-total">₹${order.total.toLocaleString()}</div>
      <div class="status-badge status-${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</div>
    `;
    list.appendChild(card);
  });

  setTimeout(() => {
    list.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }, 50);
}

/* ─────────────────────────────────────────
   ADMIN DASHBOARD
───────────────────────────────────────── */
function renderAdminOrders(filter = 'all', search = '') {
  const list   = document.getElementById('adminOrdersList');
  let orders   = getOrders();

  if (filter !== 'all') orders = orders.filter(o => o.status === filter);
  if (search) {
    const q = search.toLowerCase();
    orders = orders.filter(o =>
      o.name.toLowerCase().includes(q) ||
      o.id.toLowerCase().includes(q) ||
      o.items.some(i => i.name.toLowerCase().includes(q))
    );
  }

  list.innerHTML = '';

  if (orders.length === 0) {
    list.innerHTML = `<div class="empty-state"><span class="es-icon">📊</span><p>No orders found.</p></div>`;
    return;
  }

  orders.forEach((order, i) => {
    const card = document.createElement('div');
    card.className = `admin-order-card ${order.status}`;
    card.style.animationDelay = `${i * 0.07}s`;
    const itemStr = order.items.map(it => `${it.emoji} ${it.name} ×${it.qty} (₹${it.price * it.qty})`).join(' &nbsp;·&nbsp; ');
    const dateStr = new Date(order.date).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

    card.innerHTML = `
      <div class="aoc-header">
        <div>
          <div class="aoc-customer">👤 ${order.name}</div>
          <div class="aoc-id">${order.id} &nbsp;·&nbsp; ${dateStr}</div>
          <div class="aoc-id" style="margin-top:3px">📞 ${order.phone} &nbsp;·&nbsp; 📍 ${order.address}</div>
        </div>
        <div class="aoc-meta">
          <div class="status-badge status-${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</div>
        </div>
      </div>
      <div class="aoc-items">${itemStr}</div>
      <div class="aoc-footer">
        <div class="aoc-total">Total: ₹${order.total.toLocaleString()}</div>
        <button
          class="complete-btn ripple"
          data-order-id="${order.id}"
          ${order.status === 'completed' ? 'disabled' : ''}
        >${order.status === 'completed' ? '✅ Completed' : '✔ Mark Complete'}</button>
      </div>
    `;

    if (order.status !== 'completed') {
      card.querySelector('.complete-btn').addEventListener('click', () => {
        markOrderComplete(order.id);
      });
    }

    list.appendChild(card);
  });
}

function markOrderComplete(orderId) {
  const orders = getOrders();
  const order  = orders.find(o => o.id === orderId);
  if (order) {
    order.status = 'completed';
    localStorage.setItem('breva_orders', JSON.stringify(orders));
    renderAdminOrders(
      document.getElementById('adminFilter').value,
      document.getElementById('adminSearch').value
    );
    renderMyOrders();
    updateAdminStats();
    showToast('✅ Order marked as completed!', 'success');
  }
}

function updateAdminStats() {
  const orders    = getOrders();
  const pending   = orders.filter(o => o.status === 'pending').length;
  const completed = orders.filter(o => o.status === 'completed').length;
  const revenue   = orders.reduce((s, o) => s + o.total, 0);

  animateNumber(document.getElementById('statTotal'),     orders.length);
  animateNumber(document.getElementById('statPending'),   pending);
  animateNumber(document.getElementById('statCompleted'), completed);

  const revEl = document.getElementById('statRevenue');
  revEl.textContent = `₹${revenue.toLocaleString()}`;
}

function animateNumber(el, target) {
  if (!el) return;
  let current = 0;
  const step  = Math.max(1, Math.ceil(target / 30));
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current;
    if (current >= target) clearInterval(timer);
  }, 30);
}

function initAdminSearch() {
  const searchInput  = document.getElementById('adminSearch');
  const filterSelect = document.getElementById('adminFilter');
  const clearAllBtn  = document.getElementById('clearAllBtn');

  let debounceTimer;
  searchInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      renderAdminOrders(filterSelect.value, searchInput.value);
    }, 250);
  });

  filterSelect.addEventListener('change', () => {
    renderAdminOrders(filterSelect.value, searchInput.value);
  });

  clearAllBtn.addEventListener('click', () => {
    if (!confirm('Clear ALL orders? This cannot be undone.')) return;
    localStorage.removeItem('breva_orders');
    renderAdminOrders();
    renderMyOrders();
    updateAdminStats();
    showToast('All orders cleared.', 'info');
  });
}

/* ─────────────────────────────────────────
   CONTACT FORM
───────────────────────────────────────── */
function sendContactForm(btn) {
  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = '✓ Message Sent!';
    btn.style.background = '#10B981';
    showToast('Message sent! We\'ll reply within 24 hrs.', 'success');
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  }, 1500);
}

/* ─────────────────────────────────────────
   TOAST NOTIFICATIONS
───────────────────────────────────────── */
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast     = document.createElement('div');
  toast.className = `toast ${type}`;

  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  toast.innerHTML = `<span>${icons[type] || '•'}</span> ${message}`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('out');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3500);
}

/* ─────────────────────────────────────────
   UTILS
───────────────────────────────────────── */
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
