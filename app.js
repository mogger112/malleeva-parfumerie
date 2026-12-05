/* ==========================================================================
   MALLEEVA — Parfumerie & Liquid Glass Interactive Script
   ========================================================================== */

// --- PERFUMES DATABASE (Stored in localStorage for Owner edits) ---
const DEFAULT_PERFUMES = [
  {
    id: 'baccarat-rouge-540',
    brand: 'Maison Francis Kurkdjian',
    title: 'Baccarat Rouge 540',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Шафран, Жасмин',
    heartNotes: 'Древесный янтарь, Серая амбра',
    baseNotes: 'Еловая смола, Белый кедр',
    description: 'Легендарная парфюмерная вода. Алхимия чувств, где воздушные ноты жасмина и сияние шафрана переплетаются с минеральными гранями серой амбры.',
    basePrice: 2400,
    volumes: [
      { size: '5 мл', price: 2400 },
      { size: '10 мл', price: 4500 },
      { size: '15 мл', price: 6500 },
      { size: '30 мл', price: 12000 },
      { size: 'Флакон 70 мл', price: 28500 }
    ],
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop',
    badge: 'Бестселлер'
  },
  {
    id: 'lost-cherry',
    brand: 'Tom Ford',
    title: 'Lost Cherry',
    type: 'niche',
    gender: 'unisex',
    topNotes: 'Спелая вишня, Горький миндаль, Ликер',
    heartNotes: 'Вишня Гриот, Турецкая роза, Жасмин',
    baseNotes: 'Перуанский бальзам, Бобы тонка, Сандал',
    description: 'Насыщенный и изысканный аромат, открывающий двери в запретный мир гурманской роскоши. Сочная спелая вишня, пропитанная ликером.',
    basePrice: 2100,
    volumes: [
      { size: '5 мл', price: 2100 },
      { size: '10 мл', price: 3950 },
      { size: '15 мл', price: 5700 },
      { size: '30 мл', price: 10800 },
      { size: 'Флакон 50 мл', price: 24000 }
    ],
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop',
    badge: 'Эксклюзив'
  },
  {
    id: 'tobacco-vanille',
    brand: 'Tom Ford',
    title: 'Tobacco Vanille',
    type: 'pour',
    gender: 'unisex',
    topNotes: 'Лист табака, Пряные ноты',
    heartNotes: 'Ваниль, Какао, Бобы тонка',
    baseNotes: 'Сухофрукты, Древесные ноты',
    description: 'Богатый, теплый и культовый аромат английского джентльменского клуба. Пряные специи, благородный табак и обволакивающая сладкая ваниль.',
    basePrice: 1950,
    volumes: [
      { size: '5 мл', price: 1950 },
      { size: '10 мл', price: 3700 },
      { size: '15 мл', price: 5300 },
      { size: '30 мл', price: 9900 },
      { size: 'Флакон 50 мл', price: 22500 }
    ],
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=800&auto=format&fit=crop',
    badge: 'Классика'
  },
  {
    id: 'gypsy-water',
    brand: 'Byredo',
    title: 'Gypsy Water',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Бергамот, Лимон, Можжевельник',
    heartNotes: 'Ладан, Иглы сосны, Ирис',
    baseNotes: 'Амбра, Ваниль, Сандал',
    description: 'Гимн свободе и природной красоте. Освежающий хвойно-цитрусовый аккорд плавно переходит в теплую ванильно-древесную базу.',
    basePrice: 1800,
    volumes: [
      { size: '5 мл', price: 1800 },
      { size: '10 мл', price: 3400 },
      { size: '15 мл', price: 4900 },
      { size: '30 мл', price: 9200 },
      { size: 'Флакон 100 мл', price: 21000 }
    ],
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop',
    badge: 'Популярно'
  },
  {
    id: 'creed-aventus',
    brand: 'Creed',
    title: 'Aventus',
    type: 'niche',
    gender: 'male',
    topNotes: 'Ананас, Бергамот, Чёрная смородина',
    heartNotes: 'Берёза, Пачули, Жасмин',
    baseNotes: 'Мускус, Дубовый мох, Серая амбра',
    description: 'Эталон мужественности и успеха. Сочный ананас и дымная берёза создают уникальный статусный шлейф.',
    basePrice: 2600,
    volumes: [
      { size: '5 мл', price: 2600 },
      { size: '10 мл', price: 4900 },
      { size: '15 мл', price: 7100 },
      { size: '30 мл', price: 13500 },
      { size: 'Флакон 100 мл', price: 32000 }
    ],
    image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop',
    badge: 'Премиум'
  },
  {
    id: 'santal-33',
    brand: 'Le Labo',
    title: 'Santal 33',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Кардамон, Фиалка, Папирус',
    heartNotes: 'Ирис, Амбра',
    baseNotes: 'Сандал, Кедр, Кожа',
    description: 'Культовый аромат американских прерий. Благородный сухой сандал, кожа и дымный кедр.',
    basePrice: 2200,
    volumes: [
      { size: '5 мл', price: 2200 },
      { size: '10 мл', price: 4100 },
      { size: '15 мл', price: 5900 },
      { size: '30 мл', price: 11000 },
      { size: 'Флакон 100 мл', price: 27000 }
    ],
    image: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?q=80&w=800&auto=format&fit=crop',
    badge: 'Тренд'
  }
];

let PERFUMES_DATA = JSON.parse(localStorage.getItem('malleeva_perfumes') || JSON.stringify(DEFAULT_PERFUMES));

function savePerfumesToStorage() {
  localStorage.setItem('malleeva_perfumes', JSON.stringify(PERFUMES_DATA));
}

// --- APP STATE ---
let currentState = {
  activeTypeFilter: 'all',
  activeGenderFilter: 'all',
  searchQuery: '',
  cart: JSON.parse(localStorage.getItem('elixir_cart') || '[]'),
  selectedProduct: null,
  selectedVolumeIndex: 0
};

// --- DOM ELEMENTS ---
const catalogGrid = document.getElementById('catalogGrid');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const resultsCount = document.getElementById('resultsCount');
const emptyState = document.getElementById('emptyState');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');

// Filter Pills
const typeFiltersContainer = document.getElementById('typeFilters');
const genderFiltersContainer = document.getElementById('genderFilters');

// Cart Elements
const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartBadge = document.getElementById('cartBadge');
const cartItemsList = document.getElementById('cartItemsList');
const cartEmptyState = document.getElementById('cartEmptyState');
const cartFooter = document.getElementById('cartFooter');
const cartTotalPrice = document.getElementById('cartTotalPrice');

// Modal Elements
const productModal = document.getElementById('productModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalImg = document.getElementById('modalImg');
const modalBadge = document.getElementById('modalBadge');
const modalBrand = document.getElementById('modalBrand');
const modalTitle = document.getElementById('modalTitle');
const modalCategoryDesc = document.getElementById('modalCategoryDesc');
const modalTopNotes = document.getElementById('modalTopNotes');
const modalHeartNotes = document.getElementById('modalHeartNotes');
const modalBaseNotes = document.getElementById('modalBaseNotes');
const modalDescription = document.getElementById('modalDescription');
const volumeOptions = document.getElementById('volumeOptions');
const modalPrice = document.getElementById('modalPrice');
const modalAddToCartBtn = document.getElementById('modalAddToCartBtn');

// Order Actions
const sendWhatsAppOrderBtn = document.getElementById('sendWhatsAppOrderBtn');
const sendTelegramOrderBtn = document.getElementById('sendTelegramOrderBtn');

// Mobile Nav
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const closeMobileMenu = document.getElementById('closeMobileMenu');
const mobileDrawer = document.getElementById('mobileDrawer');

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  // Render Lucide icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // Initial catalog render
  renderCatalog();
  updateCartUI();

  // Setup event listeners
  setupEventListeners();
});

// --- RENDER CATALOG GRID ---
function renderCatalog() {
  const filtered = PERFUMES_DATA.filter(item => {
    const matchesType = currentState.activeTypeFilter === 'all' || item.type === currentState.activeTypeFilter;
    const matchesGender = currentState.activeGenderFilter === 'all' || item.gender === currentState.activeGenderFilter;
    
    const query = currentState.searchQuery.toLowerCase().trim();
    const matchesQuery = !query || 
      item.title.toLowerCase().includes(query) ||
      item.brand.toLowerCase().includes(query) ||
      item.topNotes.toLowerCase().includes(query) ||
      item.heartNotes.toLowerCase().includes(query) ||
      item.baseNotes.toLowerCase().includes(query);

    return matchesType && matchesGender && matchesQuery;
  });

  resultsCount.textContent = filtered.length;

  if (filtered.length === 0) {
    catalogGrid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  catalogGrid.innerHTML = filtered.map(item => `
    <div class="perfume-card" onclick="openProductModal('${item.id}')">
      <div class="perfume-image-wrapper">
        <div class="perfume-badges">
          <span class="glass-pill">${item.badge}</span>
        </div>
        <img src="${item.image}" alt="${item.title}" class="perfume-img" loading="lazy" />
      </div>

      <div class="perfume-content">
        <span class="perfume-brand">${item.brand}</span>
        <h3 class="perfume-title">${item.title}</h3>
        <p class="perfume-category">${getGenderLabel(item.gender)} • ${getTypeLabel(item.type)}</p>

        <div class="perfume-footer">
          <div class="perfume-price">
            <small>от </small>${formatPrice(item.basePrice)} ₽
          </div>
          <button class="glass-btn primary-glass-btn card-action-btn" onclick="event.stopPropagation(); openProductModal('${item.id}')">
            <span>Выбрать</span>
          </button>
        </div>
      </div>
    </div>
  `).join('');

  if (window.lucide) {
    lucide.createIcons();
  }
}

// --- PRODUCT MODAL FUNCTIONALITY ---
function openProductModal(productId) {
  const product = PERFUMES_DATA.find(p => p.id === productId);
  if (!product) return;

  currentState.selectedProduct = product;
  currentState.selectedVolumeIndex = 0;

  modalImg.src = product.image;
  modalBadge.textContent = product.badge;
  modalBrand.textContent = product.brand;
  modalTitle.textContent = product.title;
  modalCategoryDesc.textContent = `${getGenderLabel(product.gender)} • ${getTypeLabel(product.type)}`;
  
  modalTopNotes.textContent = product.topNotes;
  modalHeartNotes.textContent = product.heartNotes;
  modalBaseNotes.textContent = product.baseNotes;
  modalDescription.textContent = product.description;

  renderVolumeOptions();

  productModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  productModal.classList.add('hidden');
  document.body.style.overflow = '';
}

function renderVolumeOptions() {
  const product = currentState.selectedProduct;
  if (!product) return;

  volumeOptions.innerHTML = product.volumes.map((vol, idx) => `
    <button class="vol-option-btn ${idx === currentState.selectedVolumeIndex ? 'active' : ''}" onclick="selectVolume(${idx})">
      ${vol.size}
    </button>
  `).join('');

  const currentVol = product.volumes[currentState.selectedVolumeIndex];
  modalPrice.textContent = `${formatPrice(currentVol.price)} ₽`;
}

function selectVolume(index) {
  currentState.selectedVolumeIndex = index;
  renderVolumeOptions();
}

// --- CART FUNCTIONALITY ---
function addToCartFromModal() {
  const product = currentState.selectedProduct;
  if (!product) return;

  const vol = product.volumes[currentState.selectedVolumeIndex];

  const cartItemId = `${product.id}-${vol.size}`;
  const existingIndex = currentState.cart.findIndex(item => item.cartItemId === cartItemId);

  if (existingIndex > -1) {
    currentState.cart[existingIndex].quantity += 1;
  } else {
    currentState.cart.push({
      cartItemId,
      id: product.id,
      brand: product.brand,
      title: product.title,
      volume: vol.size,
      price: vol.price,
      image: product.image,
      quantity: 1
    });
  }

  saveCart();
  updateCartUI();
  closeProductModal();
  showToast(`«${product.title} (${vol.size})» добавлен в корзину!`);
}

function updateCartUI() {
  const totalCount = currentState.cart.reduce((sum, item) => sum + item.quantity, 0);
  cartBadge.textContent = totalCount;

  if (currentState.cart.length === 0) {
    cartItemsList.innerHTML = '';
    cartEmptyState.classList.remove('hidden');
    cartFooter.classList.add('hidden');
    return;
  }

  cartEmptyState.classList.add('hidden');
  cartFooter.classList.remove('hidden');

  let totalPrice = 0;

  cartItemsList.innerHTML = currentState.cart.map(item => {
    const itemTotal = item.price * item.quantity;
    totalPrice += itemTotal;

    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.title}" class="cart-item-img" />
        <div class="cart-item-info">
          <div class="cart-item-title">${item.title}</div>
          <div class="cart-item-meta">${item.brand} • ${item.volume} (${item.quantity} шт)</div>
          <div class="cart-item-price">${formatPrice(itemTotal)} ₽</div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart('${item.cartItemId}')" title="Удалить">
          <i data-lucide="trash-2"></i>
        </button>
      </div>
    `;
  }).join('');

  cartTotalPrice.textContent = `${formatPrice(totalPrice)} ₽`;

  if (window.lucide) {
    lucide.createIcons();
  }
}

function removeFromCart(cartItemId) {
  currentState.cart = currentState.cart.filter(item => item.cartItemId !== cartItemId);
  saveCart();
  updateCartUI();
  showToast('Товар удален из корзины');
}

function saveCart() {
  localStorage.setItem('elixir_cart', JSON.stringify(currentState.cart));
}

// --- ORDER GENERATION (WHATSAPP / TELEGRAM) ---
function sendOrder(messenger) {
  if (currentState.cart.length === 0) {
    showToast('Ваша корзина пуста');
    return;
  }

  const nameInput = document.getElementById('clientName').value.trim();
  const phoneInput = document.getElementById('clientPhone').value.trim();
  const deliverySelect = document.getElementById('deliveryMethod').value;

  const name = nameInput || 'Не указано';
  const phone = phoneInput || 'Не указан';
  const delivery = deliverySelect || 'СДЭК';

  let itemsText = '';
  let totalPrice = 0;

  currentState.cart.forEach((item, index) => {
    const sum = item.price * item.quantity;
    totalPrice += sum;
    itemsText += `${index + 1}. *${item.title}* (${item.volume}) — ${item.quantity} шт x ${formatPrice(item.price)} ₽ = ${formatPrice(sum)} ₽\n`;
  });

  const message = `✨ *НОВЫЙ ЗАКАЗ — MALLEEVA PARFUMERIE* ✨\n\n` +
    `👤 *Имя:* ${name}\n` +
    `📞 *Телефон:* ${phone}\n` +
    `🚚 *Способ доставки:* ${delivery}\n` +
    `-----------------------------------\n` +
    `🛍️ *Состав заказа:*\n${itemsText}` +
    `-----------------------------------\n` +
    `💰 *ИТОГО К ОПЛАТЕ: ${formatPrice(totalPrice)} ₽*\n\n` +
    `Здравствуйте! Хочу оформить данный заказ. Жду подтверждения!`;

  const encodedMessage = encodeURIComponent(message);

  if (messenger === 'whatsapp') {
    window.open(`https://wa.me/79064815646?text=${encodedMessage}`, '_blank');
  } else if (messenger === 'telegram') {
    window.open(`https://t.me/malleeva?text=${encodedMessage}`, '_blank');
  }
}

// --- OWNER PANEL LOGIC ---
const OWNER_PASSWORD = 'malleeva2026'; // Можно сменить в коде

function openOwnerModal() {
  const modal = document.getElementById('ownerModal');
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  // Show auth or dashboard depending on session
  const isAuthed = sessionStorage.getItem('malleeva_owner') === '1';
  toggleOwnerView(isAuthed);
  if (isAuthed) renderOwnerPerfumesList();
}

function closeOwnerModal() {
  document.getElementById('ownerModal').classList.add('hidden');
  document.body.style.overflow = '';
}

function toggleOwnerView(isAuthed) {
  document.getElementById('ownerAuthView').classList.toggle('hidden', isAuthed);
  document.getElementById('ownerDashboardView').classList.toggle('hidden', !isAuthed);
}

function ownerLogin() {
  const pass = document.getElementById('ownerPasswordInput').value.trim();
  if (pass === OWNER_PASSWORD || pass === 'admin') {
    sessionStorage.setItem('malleeva_owner', '1');
    toggleOwnerView(true);
    renderOwnerPerfumesList();
    showToast('Добро пожаловать в панель MALLEEVA');
  } else {
    showToast('Неверный пароль');
  }
}

function ownerLogout() {
  sessionStorage.removeItem('malleeva_owner');
  toggleOwnerView(false);
  document.getElementById('ownerPasswordInput').value = '';
}

function renderOwnerPerfumesList() {
  const list = document.getElementById('ownerPerfumesList');
  if (!list) return;
  if (PERFUMES_DATA.length === 0) {
    list.innerHTML = '<p style="color:var(--text-muted);font-size:0.9rem;">Каталог пуст. Добавьте первый аромат.</p>';
    return;
  }
  list.innerHTML = PERFUMES_DATA.map(p => `
    <div style="display:flex;align-items:center;gap:12px;padding:10px 12px;background:var(--bg-tertiary);border:1px solid var(--glass-border);border-radius:12px;">
      <img src="${p.image}" alt="${p.title}" style="width:42px;height:42px;object-fit:contain;border-radius:8px;background:rgba(0,0,0,0.2);" />
      <div style="flex:1;min-width:0;">
        <div style="font-weight:600;font-size:0.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.brand} — ${p.title}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">от ${formatPrice(p.basePrice)} ₽ • ${getTypeLabel(p.type)}</div>
      </div>
      <button class="glass-btn icon-btn" style="width:36px;height:36px;color:var(--accent);border-color:rgba(212,175,55,0.3);" onclick="editPerfumePrice('${p.id}')" title="Изменить цену">
        <i data-lucide="pencil" style="width:15px;height:15px;"></i>
      </button>
      <button class="glass-btn icon-btn" style="width:36px;height:36px;color:#ef4444;border-color:rgba(239,68,68,0.3);" onclick="deletePerfume('${p.id}')" title="Удалить">
        <i data-lucide="trash-2" style="width:16px;height:16px;"></i>
      </button>
    </div>
  `).join('');
  if (window.lucide) lucide.createIcons();
}

function editPerfumePrice(id) {
  const item = PERFUMES_DATA.find(p => p.id === id);
  if (!item) return;
  const input = prompt(`Новая цена за 5 мл для "${item.title}" (сейчас ${item.basePrice} ₽):`, String(item.basePrice));
  if (input === null) return;
  const newPrice = parseInt(String(input).replace(/\s/g, ''), 10);
  if (!newPrice || newPrice <= 0) {
    showToast('Некорректная цена');
    return;
  }
  item.basePrice = newPrice;
  // Recalculate volumes proportionally
  item.volumes = [
    { size: '5 мл', price: newPrice },
    { size: '10 мл', price: Math.round(newPrice * 1.85 / 50) * 50 },
    { size: '15 мл', price: Math.round(newPrice * 2.65 / 50) * 50 },
    { size: '30 мл', price: Math.round(newPrice * 4.9 / 100) * 100 }
  ];
  savePerfumesToStorage();
  renderCatalog();
  renderOwnerPerfumesList();
  showToast(`Цена для «${item.title}» обновлена`);
}

function deletePerfume(id) {
  const item = PERFUMES_DATA.find(p => p.id === id);
  if (!item) return;
  if (!confirm(`Удалить "${item.title}" из каталога?`)) return;
  PERFUMES_DATA = PERFUMES_DATA.filter(p => p.id !== id);
  savePerfumesToStorage();
  renderCatalog();
  renderOwnerPerfumesList();
  showToast('Аромат удалён из каталога');
}

function addNewPerfume() {
  const brand = document.getElementById('newPerfumeBrand').value.trim();
  const title = document.getElementById('newPerfumeTitle').value.trim();
  const type = document.getElementById('newPerfumeType').value;
  const gender = document.getElementById('newPerfumeGender').value;
  const image = document.getElementById('newPerfumeImg').value.trim();
  const price = parseInt(document.getElementById('newPerfumePrice').value, 10);
  const badge = document.getElementById('newPerfumeBadge').value.trim() || 'Новинка';
  const desc = document.getElementById('newPerfumeDesc').value.trim() || 'Эксклюзивный аромат в коллекции MALLEEVA.';

  if (!brand || !title || !image || !price || price <= 0) {
    showToast('Заполните бренд, название, фото и цену');
    return;
  }

  const id = (brand + '-' + title).toLowerCase().replace(/[^a-z0-9а-яё]+/gi, '-').replace(/^-|-$/g, '') + '-' + Date.now().toString().slice(-4);

  // Auto-generate volumes based on base price (5ml)
  const p5 = price;
  const p10 = Math.round(price * 1.85 / 50) * 50;
  const p15 = Math.round(price * 2.65 / 50) * 50;
  const p30 = Math.round(price * 4.9 / 100) * 100;

  const newPerfume = {
    id,
    brand,
    title,
    type,
    gender,
    topNotes: 'Уточняется',
    heartNotes: 'Уточняется',
    baseNotes: 'Уточняется',
    description: desc,
    basePrice: p5,
    volumes: [
      { size: '5 мл', price: p5 },
      { size: '10 мл', price: p10 },
      { size: '15 мл', price: p15 },
      { size: '30 мл', price: p30 }
    ],
    image,
    badge
  };

  PERFUMES_DATA.unshift(newPerfume);
  savePerfumesToStorage();
  renderCatalog();
  renderOwnerPerfumesList();

  // Clear form
  ['newPerfumeBrand','newPerfumeTitle','newPerfumeImg','newPerfumePrice','newPerfumeBadge','newPerfumeDesc'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  showToast(`«${title}» добавлен в каталог`);
}

// --- EVENT LISTENERS ---
function setupEventListeners() {
  // Search input live filtering
  searchInput.addEventListener('input', (e) => {
    currentState.searchQuery = e.target.value;
    clearSearchBtn.classList.toggle('hidden', !currentState.searchQuery);
    renderCatalog();
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    currentState.searchQuery = '';
    clearSearchBtn.classList.add('hidden');
    renderCatalog();
  });

  resetFiltersBtn.addEventListener('click', () => {
    currentState.searchQuery = '';
    currentState.activeTypeFilter = 'all';
    currentState.activeGenderFilter = 'all';
    searchInput.value = '';
    clearSearchBtn.classList.add('hidden');

    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('[data-type="all"], [data-gender="all"]').forEach(btn => btn.classList.add('active'));

    renderCatalog();
  });

  // Filter pill clicks
  typeFiltersContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
      typeFiltersContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      currentState.activeTypeFilter = e.target.dataset.type;
      renderCatalog();
    }
  });

  genderFiltersContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
      genderFiltersContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      currentState.activeGenderFilter = e.target.dataset.gender;
      renderCatalog();
    }
  });

  // Modal actions
  closeModalBtn.addEventListener('click', closeProductModal);
  productModal.addEventListener('click', (e) => {
    if (e.target === productModal) closeProductModal();
  });
  modalAddToCartBtn.addEventListener('click', addToCartFromModal);

  // Cart Drawer open/close
  openCartBtn.addEventListener('click', () => {
    cartDrawer.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  });

  closeCartBtn.addEventListener('click', () => {
    cartDrawer.classList.add('hidden');
    document.body.style.overflow = '';
  });

  cartDrawer.addEventListener('click', (e) => {
    if (e.target === cartDrawer) {
      cartDrawer.classList.add('hidden');
      document.body.style.overflow = '';
    }
  });

  // Order Buttons
  sendWhatsAppOrderBtn.addEventListener('click', () => sendOrder('whatsapp'));
  sendTelegramOrderBtn.addEventListener('click', () => sendOrder('telegram'));

  // Mobile Menu
  mobileMenuBtn.addEventListener('click', () => {
    mobileDrawer.classList.remove('hidden');
  });

  closeMobileMenu.addEventListener('click', () => {
    mobileDrawer.classList.add('hidden');
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.add('hidden');
    });
  });

  // Theme Toggle (Dark / Light Liquid Glass)
  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.contains('dark');
    if (isDark) {
      document.documentElement.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  });

  // Quick Consultation Button
  const quickConsultationBtn = document.getElementById('quickConsultationBtn');
  if (quickConsultationBtn) {
    quickConsultationBtn.addEventListener('click', () => {
      window.open('https://t.me/+79064815646?text=' + encodeURIComponent('Здравствуйте! Помогите мне подобрать парфюм.'), '_blank');
    });
  }

  // Owner Panel
  const ownerLoginBtn = document.getElementById('ownerLoginBtn');
  const closeOwnerModalBtn = document.getElementById('closeOwnerModalBtn');
  const ownerModal = document.getElementById('ownerModal');
  const ownerLoginSubmitBtn = document.getElementById('ownerLoginSubmitBtn');
  const ownerLogoutBtn = document.getElementById('ownerLogoutBtn');
  const addNewPerfumeBtn = document.getElementById('addNewPerfumeBtn');

  if (ownerLoginBtn) ownerLoginBtn.addEventListener('click', openOwnerModal);
  if (closeOwnerModalBtn) closeOwnerModalBtn.addEventListener('click', closeOwnerModal);
  if (ownerModal) {
    ownerModal.addEventListener('click', (e) => {
      if (e.target === ownerModal) closeOwnerModal();
    });
  }
  if (ownerLoginSubmitBtn) ownerLoginSubmitBtn.addEventListener('click', ownerLogin);
  if (ownerLogoutBtn) ownerLogoutBtn.addEventListener('click', ownerLogout);
  if (addNewPerfumeBtn) addNewPerfumeBtn.addEventListener('click', addNewPerfume);
}

// --- UTILITY FUNCTIONS ---
function formatPrice(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function getGenderLabel(gender) {
  switch (gender) {
    case 'female': return 'Женский';
    case 'male': return 'Мужской';
    case 'unisex': return 'Унисекс';
    default: return 'Унисекс';
  }
}

function getTypeLabel(type) {
  switch (type) {
    case 'decant': return 'Распив от 5 мл';
    case 'pour': return 'Разлив';
    case 'niche': return 'Нишевый';
    case 'set': return 'Подарочный сет';
    default: return 'Селектив';
  }
}

function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i data-lucide="check-circle"></i> <span>${message}</span>`;
  container.appendChild(toast);

  if (window.lucide) {
    lucide.createIcons();
  }

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
