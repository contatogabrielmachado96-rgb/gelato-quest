'use strict';

/* ── Credentials (demo) ── */
const USERS = [
  { username: 'gelato', password: 'quest123', name: 'Gelato User', email: 'gelato@gelatoquesta.com.br' },
];

/* ── Data ── */
const MENU_ITEMS = [
  { id: 1, emoji: '🍦', title: 'Baunilha Cremosa', desc: 'Gelato tradicional de baunilha de Madagascar com textura aveludada.', price: 12.90, category: 'classico', tag: 'Clássico' },
  { id: 2, emoji: '🍫', title: 'Chocolate Belga', desc: 'Intenso e encorpado, feito com 70% cacau belga.', price: 14.90, category: 'classico', tag: 'Clássico' },
  { id: 3, emoji: '🍓', title: 'Morango Fresh', desc: 'Morango de fazenda batido na hora, zero artificial.', price: 13.50, category: 'frutas', tag: 'Fruta' },
  { id: 4, emoji: '🥭', title: 'Manga Tropical', desc: 'Manga Palmer com toque de limão Taiti. Refrescante!', price: 13.50, category: 'frutas', tag: 'Fruta' },
  { id: 5, emoji: '🍋', title: 'Limão Siciliano', desc: 'Azedinho e vibrante com raspas de limão siciliano.', price: 12.90, category: 'frutas', tag: 'Fruta' },
  { id: 6, emoji: '🫐', title: 'Mirtilo & Lavanda', desc: 'Combinação surpreendente de mirtilo com floral de lavanda.', price: 15.90, category: 'especial', tag: 'Especial' },
  { id: 7, emoji: '🌰', title: 'Pistache Premium', desc: 'Pistache iraniano torrado. Nossa estrela da casa.', price: 16.90, category: 'especial', tag: 'Especial' },
  { id: 8, emoji: '🍮', title: 'Doce de Leite', desc: 'Artesanal, com leite condensado cozido na panela.', price: 13.90, category: 'classico', tag: 'Clássico' },
];

const STORE_PRODUCTS = [
  { id: 101, emoji: '🍦', title: 'Gelato 500ml', desc: 'Pote artesanal 500 ml — escolha o sabor.', price: 28.90, category: 'gelato' },
  { id: 102, emoji: '🥡', title: 'Gelato 1L', desc: 'Pote familiar 1 L — sabor à sua escolha.', price: 49.90, category: 'gelato' },
  { id: 103, emoji: '🎁', title: 'Combo Família', desc: '2 potes 500 ml + 4 casquinhas belgas.', price: 54.90, category: 'combo' },
  { id: 104, emoji: '🎂', title: 'Combo Aniversário', desc: 'Bolo gelato 1 kg + topper + vela + embalagem especial.', price: 89.90, category: 'combo' },
  { id: 105, emoji: '🥄', title: 'Kit 12 Colheres', desc: 'Colheres de madeira biodegradável para servir.', price: 9.90, category: 'acessorio' },
  { id: 106, emoji: '🍧', title: 'Copinhos (50 un)', desc: 'Copinhos 150 ml com tampa — ideais para eventos.', price: 24.90, category: 'acessorio' },
  { id: 107, emoji: '🌰', title: 'Pistache 250ml', desc: 'Pote monossabor Pistache Premium — edição limitada.', price: 19.90, category: 'gelato' },
  { id: 108, emoji: '🎀', title: 'Combo Presente', desc: '1 pote 500 ml + caixa kraft + laço + cartão.', price: 39.90, category: 'combo' },
];

/* ── Cart state ── */
let cart = [];

/* ── Session ── */
let currentUser = null;

/* ─────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────── */
function fmt(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

/* ─────────────────────────────────────────────
   LOGIN
───────────────────────────────────────────── */
function initLogin() {
  const form    = document.getElementById('login-form');
  const errMsg  = document.getElementById('login-error');
  const btn     = document.getElementById('login-btn');
  const btnText = btn.querySelector('.btn-text');
  const spinner = btn.querySelector('.btn-spinner');
  const toggleBtn = document.getElementById('toggle-pw');
  const pwInput   = document.getElementById('password');
  const eyeOn  = document.getElementById('eye-icon');
  const eyeOff = document.getElementById('eye-off-icon');

  toggleBtn.addEventListener('click', () => {
    const visible = pwInput.type === 'text';
    pwInput.type = visible ? 'password' : 'text';
    eyeOn.style.display  = visible ? 'block' : 'none';
    eyeOff.style.display = visible ? 'none'  : 'block';
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errMsg.textContent = '';
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    btn.disabled = true;
    btnText.textContent = 'Entrando…';
    spinner.style.display = 'inline';

    /* Simulate async auth */
    setTimeout(() => {
      const user = USERS.find(u => u.username === username && u.password === password);
      if (user) {
        currentUser = user;
        document.getElementById('acc-name').textContent  = user.name;
        document.getElementById('acc-email').textContent = user.email;
        document.getElementById('edit-name').value  = user.name;
        document.getElementById('edit-email').value = user.email;
        enterApp();
      } else {
        errMsg.textContent = 'Usuário ou senha incorretos.';
        btn.disabled = false;
        btnText.textContent = 'Entrar';
        spinner.style.display = 'none';
        document.getElementById('password').value = '';
        document.getElementById('password').focus();
      }
    }, 600);
  });
}

function enterApp() {
  document.getElementById('login-page').classList.remove('active');
  document.getElementById('app-page').classList.add('active');
  navigateTo('section-menu');
  showToast(`Bem-vindo(a), ${currentUser.name}! 🍦`);
}

function logout() {
  currentUser = null;
  cart = [];
  updateCartUI();
  document.getElementById('app-page').classList.remove('active');
  document.getElementById('login-page').classList.add('active');
  document.getElementById('login-form').reset();
  document.getElementById('login-error').textContent = '';
  const btn = document.getElementById('login-btn');
  btn.disabled = false;
  btn.querySelector('.btn-text').textContent = 'Entrar';
  btn.querySelector('.btn-spinner').style.display = 'none';
  closeMobileNav();
  closeCart();
}

/* ─────────────────────────────────────────────
   NAVIGATION
───────────────────────────────────────────── */
function navigateTo(targetId) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(targetId)?.classList.add('active');

  document.querySelectorAll('.nav-btn[data-target]').forEach(b => {
    b.classList.toggle('active', b.dataset.target === targetId);
  });

  const cartFab = document.getElementById('cart-fab');
  cartFab.style.display = targetId === 'section-store' ? 'flex' : 'none';

  closeMobileNav();
}

function initNav() {
  document.querySelectorAll('.nav-btn[data-target]').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.target));
  });

  document.getElementById('logout-btn').addEventListener('click', logout);
  document.getElementById('mobile-logout-btn').addEventListener('click', logout);

  document.getElementById('hamburger').addEventListener('click', () => {
    const nav = document.getElementById('mobile-nav');
    nav.classList.toggle('open');
  });
}

function closeMobileNav() {
  document.getElementById('mobile-nav').classList.remove('open');
}

/* ─────────────────────────────────────────────
   MENU — CARDÁPIO
───────────────────────────────────────────── */
function renderMenu(filter = 'all') {
  const grid = document.getElementById('menu-grid');
  const items = filter === 'all' ? MENU_ITEMS : MENU_ITEMS.filter(i => i.category === filter);
  grid.innerHTML = items.map(item => `
    <div class="product-card">
      <div class="card-img">
        ${item.emoji}
        <span class="card-tag">${item.tag}</span>
      </div>
      <div class="card-body">
        <p class="card-title">${item.title}</p>
        <p class="card-desc">${item.desc}</p>
        <p class="card-price">${fmt(item.price)}</p>
      </div>
    </div>
  `).join('');
}

function initMenu() {
  renderMenu();
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMenu(btn.dataset.filter);
    });
  });
}

/* ─────────────────────────────────────────────
   STORE — LOJA VIRTUAL
───────────────────────────────────────────── */
function renderStore(cat = 'todos', search = '') {
  const grid = document.getElementById('store-grid');
  let items = cat === 'todos' ? STORE_PRODUCTS : STORE_PRODUCTS.filter(p => p.category === cat);
  if (search) {
    const q = search.toLowerCase();
    items = items.filter(p => p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
  }
  if (items.length === 0) {
    grid.innerHTML = '<p style="color:var(--text-muted);grid-column:1/-1">Nenhum produto encontrado.</p>';
    return;
  }
  grid.innerHTML = items.map(p => `
    <div class="product-card">
      <div class="card-img">${p.emoji}</div>
      <div class="card-body">
        <p class="card-title">${p.title}</p>
        <p class="card-desc">${p.desc}</p>
        <p class="card-price">${fmt(p.price)}</p>
      </div>
      <div class="card-footer">
        <button class="btn-primary add-to-cart" data-id="${p.id}">Adicionar ao carrinho</button>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      addToCart(Number(btn.dataset.id));
    });
  });
}

function initStore() {
  let activeCat = 'todos';
  let searchVal = '';

  document.querySelectorAll('.cat-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.cat-item').forEach(c => c.classList.remove('active'));
      item.classList.add('active');
      activeCat = item.dataset.cat;
      renderStore(activeCat, searchVal);
    });
  });

  const searchInput = document.getElementById('store-search');
  searchInput.addEventListener('input', () => {
    searchVal = searchInput.value.trim();
    renderStore(activeCat, searchVal);
  });

  renderStore();
}

/* ─────────────────────────────────────────────
   CART
───────────────────────────────────────────── */
function addToCart(productId) {
  const product = STORE_PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  showToast(`${product.emoji} ${product.title} adicionado!`);
}

function removeFromCart(productId) {
  const idx = cart.findIndex(i => i.id === productId);
  if (idx === -1) return;
  if (cart[idx].qty > 1) {
    cart[idx].qty -= 1;
  } else {
    cart.splice(idx, 1);
  }
  updateCartUI();
  renderCartDrawer();
}

function addQtyInCart(productId) {
  const item = cart.find(i => i.id === productId);
  if (item) { item.qty += 1; updateCartUI(); renderCartDrawer(); }
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cart-count').textContent = total;
}

function renderCartDrawer() {
  const list = document.getElementById('cart-list');
  if (cart.length === 0) {
    list.innerHTML = '<li class="cart-empty">🛒 Carrinho vazio</li>';
    document.getElementById('cart-total').textContent = 'R$ 0,00';
    return;
  }
  list.innerHTML = cart.map(item => `
    <li class="cart-item">
      <span class="cart-item-emoji">${item.emoji}</span>
      <div class="cart-item-info">
        <strong>${item.title}</strong>
        <span>${fmt(item.price)} cada</span>
      </div>
      <div class="cart-item-actions">
        <button class="qty-btn" data-action="remove" data-id="${item.id}">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" data-action="add" data-id="${item.id}">+</button>
      </div>
    </li>
  `).join('');

  list.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      if (btn.dataset.action === 'remove') removeFromCart(id);
      else addQtyInCart(id);
    });
  });

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cart-total').textContent = fmt(total);
}

function openCart() {
  renderCartDrawer();
  document.getElementById('cart-drawer').classList.add('open');
  document.getElementById('cart-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cart-drawer').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

function initCart() {
  document.getElementById('cart-fab').addEventListener('click', openCart);
  document.getElementById('cart-close').addEventListener('click', closeCart);
  document.getElementById('cart-overlay').addEventListener('click', closeCart);

  document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) { showToast('Adicione produtos ao carrinho primeiro!'); return; }
    cart = [];
    updateCartUI();
    renderCartDrawer();
    closeCart();
    showToast('✅ Pedido realizado com sucesso!');
  });
}

/* ─────────────────────────────────────────────
   MINHA CONTA
───────────────────────────────────────────── */
function initAccount() {
  const editBtn    = document.getElementById('edit-profile-btn');
  const editCard   = document.getElementById('edit-form-card');
  const cancelBtn  = document.getElementById('cancel-edit-btn');
  const editForm   = document.getElementById('edit-profile-form');

  editBtn.addEventListener('click', () => {
    editCard.style.display = 'block';
    editCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
  cancelBtn.addEventListener('click', () => {
    editCard.style.display = 'none';
  });
  editForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name  = document.getElementById('edit-name').value.trim();
    const email = document.getElementById('edit-email').value.trim();
    if (!name || !email) { showToast('Preencha nome e e-mail.'); return; }
    document.getElementById('acc-name').textContent  = name;
    document.getElementById('acc-email').textContent = email;
    if (currentUser) { currentUser.name = name; currentUser.email = email; }
    editCard.style.display = 'none';
    showToast('✅ Perfil atualizado com sucesso!');
  });
}

/* ─────────────────────────────────────────────
   BOOT
───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initLogin();
  initNav();
  initMenu();
  initStore();
  initCart();
  initAccount();

  /* Hide cart fab initially */
  document.getElementById('cart-fab').style.display = 'none';
});
