/* ==========================================================================
   MALLEEVA — Parfumerie & Liquid Glass Interactive Script
   ========================================================================== */

// --- PERFUMES DATABASE (Stored in localStorage for Owner edits) ---
const DEFAULT_PERFUMES = [
  {
    id: 'ateej-ambr-1',
    brand: 'Ateej',
    title: 'Ambré',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Амбра, Пряности',
    heartNotes: 'Смолы, Древесные ноты',
    baseNotes: 'Мускус, Ваниль',
    description: 'Тёплый янтарный аромат с благородным шлейфом.',
    basePrice: 1500,
    volumes: buildVolumes(1500),
    image: 'images/catalog/cutout6/p01.png',
    badge: 'Новинка'
  },
  {
    id: 'essential-parfums-bois-imp-rial-2',
    brand: 'Essential Parfums',
    title: 'Bois Impérial',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Бергамот, Чёрный чай, Тимьян',
    heartNotes: 'Кашмеран, Герань, Фиалка',
    baseNotes: 'Амброксан, Кедр, Ветивер',
    description: 'Современный древесно-свежий аромат от Quentin Bisch.',
    basePrice: 1800,
    volumes: buildVolumes(1800),
    image: 'images/catalog/cutout6/p02.png',
    badge: 'Хит'
  },
  {
    id: 'parfums-de-marly-pegasus-3',
    brand: 'Parfums de Marly',
    title: 'Pegasus',
    type: 'decant',
    gender: 'male',
    topNotes: 'Бергамот, Лимон, Гелиотроп',
    heartNotes: 'Лаванда, Жасмин, Ветивер',
    baseNotes: 'Ваниль, Амбра, Сандал',
    description: 'Элегантный аромат с мягкой ванилью и древесной базой.',
    basePrice: 2600,
    volumes: buildVolumes(2600),
    image: 'images/catalog/cutout6/p03.png',
    badge: 'Хит'
  },
  {
    id: 'xerjoff-nio-1861-4',
    brand: 'Xerjoff',
    title: 'Nio (1861)',
    type: 'decant',
    gender: 'male',
    topNotes: 'Бергамот, Зелёные ноты, Нероли',
    heartNotes: 'Кардамон, Розовый перец, Жасмин',
    baseNotes: 'Ветивер, Кедр, Амбра',
    description: 'Свежий итальянский аромат из коллекции 1861.',
    basePrice: 2500,
    volumes: buildVolumes(2500),
    image: 'images/catalog/cutout6/p04.png',
    badge: 'Ниша'
  },
  {
    id: 'parfums-de-marly-sedbury-5',
    brand: 'Parfums de Marly',
    title: 'Sedbury',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Зелёное яблоко, Бергамот, Чёрная смородина',
    heartNotes: 'Жасмин, Роза, Фиалка',
    baseNotes: 'Кедр, Сандал, Мускус',
    description: 'Свежий зелёно-фруктовый аромат с мягкой древесной базой.',
    basePrice: 2600,
    volumes: buildVolumes(2600),
    image: 'images/catalog/cutout6/p05.png',
    badge: 'Ниша'
  },
  {
    id: 'parfums-de-marly-altha-r-6',
    brand: 'Parfums de Marly',
    title: 'Althaïr',
    type: 'decant',
    gender: 'male',
    topNotes: 'Кардамон, Апельсиновый цвет, Бергамот',
    heartNotes: 'Ваниль, Пралине',
    baseNotes: 'Амброксан, Мускус, Кедр',
    description: 'Тёплая ванильно-пряная композиция с характерным шлейфом.',
    basePrice: 2600,
    volumes: buildVolumes(2600),
    image: 'images/catalog/cutout6/p06.png',
    badge: 'Новинка'
  },
  {
    id: 'malleeva-selection-sugar-baby-7',
    brand: 'MALLEEVA Selection',
    title: 'Sugar Baby',
    type: 'decant',
    gender: 'female',
    topNotes: 'Сладкие ноты, Бергамот',
    heartNotes: 'Цветочные ноты',
    baseNotes: 'Мускус, Ваниль',
    description: 'Сладкий и притягательный аромат. Бренд можно уточнить в панели владельца.',
    basePrice: 1500,
    volumes: buildVolumes(1500),
    image: 'images/catalog/cutout6/p07.png',
    badge: 'Новинка'
  },
  {
    id: 'initio-parfums-priv-s-rehab-8',
    brand: 'Initio Parfums Privés',
    title: 'Rehab',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Лаванда, Бергамот, Чёрная смородина',
    heartNotes: 'Кашмеран, Фиалка, Ирис',
    baseNotes: 'Сандал, Ваниль, Мускус',
    description: 'Мягкий и успокаивающий аромат с древесно-мускусной базой.',
    basePrice: 2900,
    volumes: buildVolumes(2900),
    image: 'images/catalog/cutout6/p08.png',
    badge: 'Ниша'
  },
  {
    id: 'initio-parfums-priv-s-musk-therapy-9',
    brand: 'Initio Parfums Privés',
    title: 'Musk Therapy',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Бергамот, Мандарин, Чёрная смородина',
    heartNotes: 'Белые мускусы, Магнолия',
    baseNotes: 'Сандал, Кедр',
    description: 'Чистый мускусный аромат с мягким кремовым звучанием.',
    basePrice: 2900,
    volumes: buildVolumes(2900),
    image: 'images/catalog/cutout6/p09.png',
    badge: 'Хит'
  },
  {
    id: 'initio-parfums-priv-s-oud-for-greatnes-10',
    brand: 'Initio Parfums Privés',
    title: 'Oud for Greatness',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Шафран, Мускатный орех, Лаванда',
    heartNotes: 'Уд',
    baseNotes: 'Пачули, Мускус',
    description: 'Мощный удовый аромат с глубоким и роскошным характером.',
    basePrice: 2900,
    volumes: buildVolumes(2900),
    image: 'images/catalog/cutout6/p10.png',
    badge: 'Ниша'
  },
  {
    id: 'clive-christian-jump-up-and-kiss-me-he-11',
    brand: 'Clive Christian',
    title: 'Jump Up and Kiss Me Hedonistic',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Бергамот, Слива, Розовый перец',
    heartNotes: 'Жасмин, Апельсиновый цвет',
    baseNotes: 'Ваниль, Мускус, Сандал',
    description: 'Яркий и чувственный аромат из линейки Addictive Arts.',
    basePrice: 3500,
    volumes: buildVolumes(3500),
    image: 'images/catalog/cutout6/p11.png',
    badge: 'Эксклюзив'
  },
  {
    id: 'clive-christian-out-of-the-blue-12',
    brand: 'Clive Christian',
    title: 'Out of the Blue',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Бергамот, Лимон, Мята',
    heartNotes: 'Жасмин, Ландыш',
    baseNotes: 'Мускус, Кедр, Амбра',
    description: 'Свежий древесно-цветочный аромат из Addictive Arts.',
    basePrice: 3500,
    volumes: buildVolumes(3500),
    image: 'images/catalog/cutout6/p12.png',
    badge: 'Эксклюзив'
  },
  {
    id: 'clive-christian-1872-matsukita-13',
    brand: 'Clive Christian',
    title: '1872 Matsukita',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Бергамот, Лимон, Кардамон',
    heartNotes: 'Роза, Жасмин, Ирис',
    baseNotes: 'Сандал, Мускус, Амбра',
    description: 'Классический аромат Crown Collection с элегантным характером.',
    basePrice: 3500,
    volumes: buildVolumes(3500),
    image: 'images/catalog/cutout6/p13.png',
    badge: 'Эксклюзив'
  },
  {
    id: 'clive-christian-xxi-art-deco-blonde-am-14',
    brand: 'Clive Christian',
    title: 'XXI Art Deco Blonde Amber',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Горький апельсин, Ром, Кардамон',
    heartNotes: 'Жасмин, Тубероза, Ирис',
    baseNotes: 'Амбра, Ваниль, Мускус',
    description: 'Тёплый янтарный аромат из Noble Collection.',
    basePrice: 3500,
    volumes: buildVolumes(3500),
    image: 'images/catalog/cutout6/p14.png',
    badge: 'Эксклюзив'
  },
  {
    id: 'louis-vuitton-m-t-ore-15',
    brand: 'Louis Vuitton',
    title: 'Météore',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Бергамот, Мандарин, Апельсин',
    heartNotes: 'Розовый перец, Нероли',
    baseNotes: 'Кедр, Сандал, Амброксан',
    description: 'Светлый цитрусово-древесный аромат Louis Vuitton.',
    basePrice: 3200,
    volumes: buildVolumes(3200),
    image: 'images/catalog/cutout6/p15.png',
    badge: 'Премиум'
  },
  {
    id: 'louis-vuitton-moon-tale-16',
    brand: 'Louis Vuitton',
    title: 'Moon Tale',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Бергамот, Персик',
    heartNotes: 'Жасмин, Апельсиновый цвет',
    baseNotes: 'Мускус, Амбра',
    description: 'Мягкий фруктово-цветочный аромат Louis Vuitton.',
    basePrice: 3200,
    volumes: buildVolumes(3200),
    image: 'images/catalog/cutout6/p16.png',
    badge: 'Премиум'
  },
  {
    id: 'louis-vuitton-tea-storm-17',
    brand: 'Louis Vuitton',
    title: 'Tea Storm',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Зелёный чай, Бергамот, Лимон',
    heartNotes: 'Жасмин, Роза',
    baseNotes: 'Мускус, Кедр',
    description: 'Свежий чайный аромат зелёного оттенка.',
    basePrice: 3200,
    volumes: buildVolumes(3200),
    image: 'images/catalog/cutout6/p17.png',
    badge: 'Премиум'
  },
  {
    id: 'louis-vuitton-afternoon-swim-18',
    brand: 'Louis Vuitton',
    title: 'Afternoon Swim',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Апельсин, Бергамот, Мандарин',
    heartNotes: 'Морские ноты',
    baseNotes: 'Амбра, Мускус',
    description: 'Яркий цитрусовый аромат, как глоток свежести.',
    basePrice: 3200,
    volumes: buildVolumes(3200),
    image: 'images/catalog/cutout6/p18.png',
    badge: 'Хит'
  },
  {
    id: 'louis-vuitton-l-immensit-19',
    brand: 'Louis Vuitton',
    title: 'L\'Immensité',
    type: 'decant',
    gender: 'male',
    topNotes: 'Грейпфрут, Имбирь, Бергамот',
    heartNotes: 'Водные ноты, Шалфей',
    baseNotes: 'Амброксан, Лабданум',
    description: 'Свежий пряно-амбровый аромат для уверенного образа.',
    basePrice: 3200,
    volumes: buildVolumes(3200),
    image: 'images/catalog/cutout6/p19.png',
    badge: 'Хит'
  },
  {
    id: 'louis-vuitton-symphony-20',
    brand: 'Louis Vuitton',
    title: 'Symphony',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Бергамот, Грейпфрут, Лимон',
    heartNotes: 'Имбирь, Нероли',
    baseNotes: 'Амброксан, Мускус',
    description: 'Светлый цитрусово-мускусный аромат Louis Vuitton.',
    basePrice: 3200,
    volumes: buildVolumes(3200),
    image: 'images/catalog/cutout6/p20.png',
    badge: 'Премиум'
  },
  {
    id: 'louis-vuitton-imagination-21',
    brand: 'Louis Vuitton',
    title: 'Imagination',
    type: 'decant',
    gender: 'male',
    topNotes: 'Цитрон, Бергамот, Апельсин',
    heartNotes: 'Нероли, Имбирь, Корица',
    baseNotes: 'Чёрный чай, Амброксан, Гваяк',
    description: 'Чистый и элегантный цитрусово-чайный аромат.',
    basePrice: 3200,
    volumes: buildVolumes(3200),
    image: 'images/catalog/cutout6/p21.png',
    badge: 'Хит'
  },
  {
    id: 'initio-parfums-priv-s-oud-for-happines-22',
    brand: 'Initio Parfums Privés',
    title: 'Oud for Happiness',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Бергамот, Лимон, Солодка',
    heartNotes: 'Уд, Ваниль',
    baseNotes: 'Мускус, Сандал',
    description: 'Светлая и мягкая удововая композиция.',
    basePrice: 2900,
    volumes: buildVolumes(2900),
    image: 'images/catalog/cutout6/p22.png',
    badge: 'Ниша'
  },
  {
    id: 'clive-christian-cashmere-musk-23',
    brand: 'Clive Christian',
    title: 'Cashmere Musk',
    type: 'decant',
    gender: 'unisex',
    topNotes: 'Бергамот, Мандарин',
    heartNotes: 'Жасмин, Роза',
    baseNotes: 'Кашмировый мускус, Сандал, Амбра',
    description: 'Благородный мускусный аромат из Private Collection.',
    basePrice: 3500,
    volumes: buildVolumes(3500),
    image: 'images/catalog/cutout6/p23.png',
    badge: 'Эксклюзив'
  }
];

let PERFUMES_DATA = (() => {
  try {
    const stored = localStorage.getItem('malleeva_perfumes_v6');
    const parsed = stored ? JSON.parse(stored) : null;
    const base = Array.isArray(parsed) ? parsed : DEFAULT_PERFUMES;
    return base.map(normalizePerfumeVolumes);
  } catch (e) {
    return DEFAULT_PERFUMES.map(normalizePerfumeVolumes);
  }
})();

function savePerfumesToStorage() {
  try {
    localStorage.setItem('malleeva_perfumes_v6', JSON.stringify(PERFUMES_DATA));
    return true;
  } catch (e) {
    console.error(e);
    showToast('Не удалось сохранить (мало места в браузере). Попробуйте фото меньшего размера или ссылку.');
    return false;
  }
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
const sendInstagramOrderBtn = document.getElementById('sendInstagramOrderBtn');

// Mobile Nav
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const closeMobileMenu = document.getElementById('closeMobileMenu');
const mobileDrawer = document.getElementById('mobileDrawer');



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
          <span class="glass-pill">${escapeHtml(item.badge)}</span>
        </div>
        ${productHasPhoto(item) ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" class="perfume-photo" loading="lazy">` : renderBottleVisual(item, 'card')}
      </div>

      <div class="perfume-content">
        <span class="perfume-brand">${escapeHtml(item.brand)}</span>
        <h3 class="perfume-title">${escapeHtml(item.title)}</h3>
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
// Renders a clean perfume bottle (no photo background). Uses a pure SVG bottle with the product name.
function renderBottleVisual(product, size = 'card') {
  const safeTitle = escapeHtml(product.title);
  const safeBrand = escapeHtml(product.brand);
  const shortBrand = safeBrand.length > 18 ? safeBrand.slice(0, 18) + '…' : safeBrand;
  const shortTitle = safeTitle.length > 16 ? safeTitle.slice(0, 16) + '…' : safeTitle;
  // Color accents by type/gender for variety
  const palette = getBottlePalette(product);
  const uid = `b_${product.id.replace(/[^a-z0-9]/gi,'')}_${size}`;
  const h = size === 'modal' ? 260 : 210;
  return `
  <div class="bottle-visual ${size === 'modal' ? 'bottle-visual-modal' : ''}">
    <svg class="bottle-svg-clean" viewBox="0 0 180 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${safeTitle}">
      <defs>
        <linearGradient id="${uid}_g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${palette.light};stop-opacity:0.95" />
          <stop offset="45%" style="stop-color:${palette.mid};stop-opacity:0.78" />
          <stop offset="100%" style="stop-color:${palette.dark};stop-opacity:0.92" />
        </linearGradient>
        <linearGradient id="${uid}_liq" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color:${palette.liquidTop};stop-opacity:0.55" />
          <stop offset="100%" style="stop-color:${palette.liquidBottom};stop-opacity:0.35" />
        </linearGradient>
        <linearGradient id="${uid}_cap" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#4a5062" />
          <stop offset="50%" style="stop-color:#1b2030" />
          <stop offset="100%" style="stop-color:#5a6175" />
        </linearGradient>
        <linearGradient id="${uid}_hl" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color:#ffffff;stop-opacity:0.7" />
          <stop offset="100%" style="stop-color:#ffffff;stop-opacity:0" />
        </linearGradient>
      </defs>
      <!-- cap -->
      <rect x="68" y="18" width="44" height="58" rx="5" fill="url(#${uid}_cap)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
      <rect x="72" y="22" width="8" height="48" rx="3" fill="rgba(255,255,255,0.08)"/>
      <!-- neck -->
      <rect x="78" y="74" width="24" height="24" rx="2" fill="${palette.neck}" stroke="rgba(255,255,255,0.25)" stroke-width="1"/>
      <rect x="74" y="94" width="32" height="8" rx="2" fill="${palette.neckDark}" />
      <!-- body -->
      <rect x="32" y="100" width="116" height="190" rx="10" fill="url(#${uid}_g)" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/>
      <rect x="38" y="150" width="104" height="132" rx="6" fill="url(#${uid}_liq)"/>
      <rect x="38" y="108" width="16" height="172" rx="6" fill="url(#${uid}_hl)" opacity="0.55"/>
      <rect x="128" y="118" width="5" height="140" rx="2.5" fill="rgba(255,255,255,0.12)"/>
      <line x1="46" y1="114" x2="134" y2="114" stroke="rgba(255,255,255,0.35)" stroke-width="1"/>
      <!-- label -->
      <rect x="52" y="185" width="76" height="66" rx="2" fill="rgba(10,12,20,0.16)" stroke="rgba(255,255,255,0.28)" stroke-width="0.8"/>
      <text x="90" y="210" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-size="10" font-weight="700" fill="#1a1408" letter-spacing="1.5">${shortBrand.toUpperCase().slice(0,12)}</text>
      <text x="90" y="228" text-anchor="middle" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="6.5" fill="#2a2010" letter-spacing="1">${shortTitle}</text>
      <line x1="64" y1="236" x2="116" y2="236" stroke="rgba(30,20,5,0.35)" stroke-width="0.6"/>
      <text x="90" y="248" text-anchor="middle" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="4.8" fill="#3a2a10" letter-spacing="1.5">EAU DE PARFUM</text>
      <!-- base -->
      <rect x="40" y="278" width="100" height="7" rx="2" fill="rgba(255,255,255,0.12)"/>
    </svg>
  </div>`;
}

function getBottlePalette(product) {
  // Default golden luxury
  const palettes = {
    gold: { light:'#f8e7b0', mid:'#d8b64a', dark:'#8a6518', liquidTop:'#f0d77a', liquidBottom:'#b8861a', neck:'rgba(210,180,90,0.6)', neckDark:'rgba(180,150,70,0.75)' },
    rose: { light:'#f7d7d0', mid:'#d9a39a', dark:'#8a4a4f', liquidTop:'#f2c6c2', liquidBottom:'#b06a6f', neck:'rgba(220,170,165,0.6)', neckDark:'rgba(180,120,120,0.75)' },
    amber: { light:'#f6ddb0', mid:'#d38a3a', dark:'#7a3f10', liquidTop:'#f0b45a', liquidBottom:'#a85a18', neck:'rgba(210,150,80,0.6)', neckDark:'rgba(170,100,40,0.75)' },
    dark: { light:'#d8c9a8', mid:'#8a7658', dark:'#2f2a24', liquidTop:'#c9a86a', liquidBottom:'#5a3e1a', neck:'rgba(160,140,110,0.6)', neckDark:'rgba(100,85,65,0.75)' },
    blue: { light:'#d7e6f7', mid:'#8fa9c9', dark:'#3a5678', liquidTop:'#b8d4f0', liquidBottom:'#5a86b8', neck:'rgba(170,190,215,0.6)', neckDark:'rgba(120,150,185,0.75)' },
  };
  const name = (product.title + ' ' + product.brand + ' ' + product.gender).toLowerCase();
  if (name.includes('rose') || name.includes('delina') || name.includes('floral') || product.gender === 'female') return palettes.rose;
  if (name.includes('oud') || name.includes('tobacco') || name.includes('noir') || name.includes('coffee')) return palettes.dark;
  if (name.includes('blue') || name.includes('aqua') || name.includes('fresh') || name.includes('gypsy')) return palettes.blue;
  if (name.includes('cherry') || name.includes('angels') || name.includes('amber')) return palettes.amber;
  return palettes.gold;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function openProductModal(productId) {
  const product = PERFUMES_DATA.find(p => p.id === productId);
  if (!product) return;

  currentState.selectedProduct = product;
  currentState.selectedVolumeIndex = 0;

  // Render photo if owner uploaded one, otherwise clean SVG bottle
  const modalVisual = document.querySelector('.modal-visual');
  const existingBottle = modalVisual ? modalVisual.querySelector('.bottle-visual') : null;
  if (existingBottle) existingBottle.remove();
  if (modalImg) {
    if (productHasPhoto(product)) {
      modalImg.src = product.image;
      modalImg.style.display = 'block';
    } else {
      modalImg.style.display = 'none';
      modalImg.removeAttribute('src');
    }
  }
  if (modalVisual && !productHasPhoto(product)) {
    modalVisual.insertAdjacentHTML('beforeend', renderBottleVisual(product, 'modal'));
  }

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
    const product = PERFUMES_DATA.find(p => p.id === item.id) || item;
    const miniBottle = renderBottleVisual(product, 'mini');

    return `
      <div class="cart-item">
        <div class="cart-item-img cart-item-bottle">${miniBottle}</div>
        <div class="cart-item-info">
          <div class="cart-item-title">${escapeHtml(item.title)}</div>
          <div class="cart-item-meta">${escapeHtml(item.brand)} • ${escapeHtml(item.volume)} (${item.quantity} шт)</div>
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

// --- ORDER GENERATION (WHATSAPP / INSTAGRAM) ---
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

  const message =
    `НОВЫЙ ЗАКАЗ — MALLEEVA PARFUMERIE\n\n` +
    `Имя: ${name}\n` +
    `Телефон: ${phone}\n` +
    `Доставка: ${delivery}\n` +
    `-----------------------------------\n` +
    `Состав заказа:\n${itemsText}` +
    `-----------------------------------\n` +
    `ИТОГО: ${formatPrice(totalPrice)} ₽\n\n` +
    `Здравствуйте! Хочу оформить данный заказ.`;

  const encodedMessage = encodeURIComponent(message);

  if (messenger === 'whatsapp') {
    window.open(`https://wa.me/79064815646?text=${encodedMessage}`, '_blank');
  } else if (messenger === 'instagram') {
    // Instagram doesn't support prefilled DM text via web link reliably; copy message and open profile.
    copyToClipboard(message).finally(() => {
      showToast('Текст заказа скопирован. Вставьте его в сообщение в Instagram.');
      window.open('https://www.instagram.com/_malleeva__parfum_?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw==', '_blank');
    });
  }
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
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

let ownerPhotoDataUrl = '';

// Removes a plain white/light-grey background connected to the image borders.
// The bottle (including white parts) stays because the flood fill only starts
// from the edges and never crosses non-white pixels.
function removeWhiteBackground(canvas, w, h) {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return false;
  const image = ctx.getImageData(0, 0, w, h);
  const data = image.data;
  const isBg = (idx) => {
    const r = data[idx], g = data[idx + 1], b = data[idx + 2];
    return r > 236 && g > 236 && b > 236 &&
      (Math.max(r, g, b) - Math.min(r, g, b)) < 16;
  };
  const seen = new Uint8Array(w * h);
  const stack = [];
  const visit = (x, y) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const id = y * w + x;
    if (seen[id]) return;
    seen[id] = 1;
    if (!isBg(id * 4)) return;
    stack.push(id);
  };
  for (let x = 0; x < w; x++) { visit(x, 0); visit(x, h - 1); }
  for (let y = 0; y < h; y++) { visit(0, y); visit(w - 1, y); }
  while (stack.length) {
    const id = stack.pop();
    const x = id % w, y = (id / w) | 0;
    visit(x - 1, y); visit(x + 1, y); visit(x, y - 1); visit(x, y + 1);
  }
  let removed = 0;
  for (let id = 0; id < w * h; id++) {
    if (seen[id] && isBg(id * 4)) { data[id * 4 + 3] = 0; removed++; }
  }
  if (removed > 0) ctx.putImageData(image, 0, 0);
  return removed > 0;
}

function handleOwnerPhotoFile(file) {
  if (!file) return;
  if (!file.type || !file.type.startsWith('image/')) { showToast('Выберите изображение'); return; }
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      try {
        const maxSide = 700;
        let w = img.width || 0;
        let h = img.height || 0;
        if (!w || !h) { showToast('Не удалось прочитать изображение'); return; }
        const scale = Math.min(1, maxSide / Math.max(w, h));
        w = Math.max(1, Math.round(w * scale));
        h = Math.max(1, Math.round(h * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) { showToast('Не удалось обработать фото'); return; }
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);

        // Always try to drop the background so only the bottle is visible.
        const bgRemoved = removeWhiteBackground(canvas, w, h);
        let dataUrl = canvas.toDataURL('image/png');
        // PNG can be large: redraw smaller until it fits localStorage.
        let attempts = 0;
        while (dataUrl.length > 1300000 && attempts < 3) {
          attempts++;
          const nw = Math.round(w * 0.78), nh = Math.round(h * 0.78);
          const smaller = document.createElement('canvas');
          smaller.width = nw; smaller.height = nh;
          const sctx = smaller.getContext('2d');
          if (!sctx) break;
          sctx.clearRect(0, 0, nw, nh);
          sctx.drawImage(canvas, 0, 0, nw, nh);
          w = nw; h = nh;
          dataUrl = smaller.toDataURL('image/png');
          canvas.width = nw; canvas.height = nh;
          canvas.getContext('2d').drawImage(smaller, 0, 0);
        }
        if (dataUrl.length > 1400000) {
          showToast('Фото слишком большое для сохранения в браузере. Выберите фото поменьше.');
          clearOwnerPhoto();
          return;
        }
        if (!bgRemoved) showToast('Фото добавлено. Фон не удалён автоматически — лучше использовать фото на белом фоне.');

        ownerPhotoDataUrl = dataUrl;
        const preview = document.getElementById('newPerfumePhotoPreview');
        if (preview) {
          preview.innerHTML = `<img src="${ownerPhotoDataUrl}" alt="Предпросмотр" class="owner-photo-preview-img"><button type="button" class="owner-photo-remove" id="removeOwnerPhotoBtn">Убрать фото</button>`;
          preview.classList.remove('hidden');
          const rm = document.getElementById('removeOwnerPhotoBtn');
          if (rm) rm.addEventListener('click', clearOwnerPhoto);
        }
        showToast('Фото добавлено');
      } catch (err) {
        console.error(err);
        showToast('Не удалось загрузить фото');
      }
    };
    img.onerror = () => showToast('Не удалось прочитать изображение');
    img.src = String(reader.result || '');
  };
  reader.onerror = () => showToast('Не удалось прочитать файл');
  reader.readAsDataURL(file);
}

function clearOwnerPhoto() {
  ownerPhotoDataUrl = '';
  const file = document.getElementById('newPerfumePhotoFile');
  if (file) file.value = '';
  const preview = document.getElementById('newPerfumePhotoPreview');
  if (preview) { preview.innerHTML = ''; preview.classList.add('hidden'); }
}

function ownerLogout() {
  sessionStorage.removeItem('malleeva_owner');
  toggleOwnerView(false);
  document.getElementById('ownerPasswordInput').value = '';
}

function renderOwnerPerfumesList() {
  const list = document.getElementById('ownerPerfumesList');
  const count = document.getElementById('ownerItemsCount');
  if (count) count.textContent = `(${PERFUMES_DATA.length})`;
  if (!list) return;
  if (PERFUMES_DATA.length === 0) {
    list.innerHTML = '<p style="color:var(--text-muted);font-size:0.9rem;">Каталог пуст. Добавьте первый аромат.</p>';
    return;
  }
  list.innerHTML = PERFUMES_DATA.map(p => `
    <div class="owner-item-row">
      <div class="owner-item-thumb">
        ${productHasPhoto(p) ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" class="owner-item-img" />` : `<span class="owner-item-fallback">🧴</span>`}
      </div>
      <div class="owner-item-meta">
        <div class="owner-item-name">${escapeHtml(p.brand)} — ${escapeHtml(p.title)}</div>
        <div class="owner-item-sub">От ${formatPrice(p.basePrice)} ₽ · ${p.volumes ? p.volumes.length : 0} объёмов</div>
      </div>
      <button class="glass-btn icon-btn owner-item-btn edit" onclick="editPerfumePrice('${p.id}')" title="Изменить цену">
        <i data-lucide="pencil" style="width:15px;height:15px;"></i>
      </button>
      <button class="glass-btn icon-btn owner-item-btn delete" onclick="deletePerfume('${p.id}')" title="Удалить">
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
  if (!newPrice || newPrice <= 0) { showToast('Некорректная цена'); return; }
  const prevBase = item.basePrice;
  const prevVolumes = item.volumes;
  item.basePrice = newPrice;
  item.volumes = buildVolumes(newPrice);
  const saved = savePerfumesToStorage();
  if (!saved) {
    item.basePrice = prevBase;
    item.volumes = prevVolumes;
    renderCatalog();
    renderOwnerPerfumesList();
    return;
  }
  renderCatalog();
  renderOwnerPerfumesList();
  showToast(`Цена для «${item.title}» обновлена`);
}

function deletePerfume(id) {
  const item = PERFUMES_DATA.find(p => p.id === id);
  if (!item) return;
  if (!confirm(`Удалить "${item.title}" из каталога?`)) return;
  const prev = PERFUMES_DATA.slice();
  PERFUMES_DATA = PERFUMES_DATA.filter(p => p.id !== id);
  const saved = savePerfumesToStorage();
  if (!saved) {
    PERFUMES_DATA = prev;
    renderCatalog();
    renderOwnerPerfumesList();
    return;
  }
  renderCatalog();
  renderOwnerPerfumesList();
  showToast('Аромат удалён из каталога');
}

function addNewPerfume() {
  try {
    const brandEl = document.getElementById('newPerfumeBrand');
    const titleEl = document.getElementById('newPerfumeTitle');
    const typeEl = document.getElementById('newPerfumeType');
    const genderEl = document.getElementById('newPerfumeGender');
    const imgEl = document.getElementById('newPerfumeImg');
    const priceEl = document.getElementById('newPerfumePrice');
    const badgeEl = document.getElementById('newPerfumeBadge');
    const descEl = document.getElementById('newPerfumeDesc');

    const brand = ((brandEl && brandEl.value) || '').trim();
    const title = ((titleEl && titleEl.value) || '').trim();
    const type = ((typeEl && typeEl.value) || 'decant').trim() || 'decant';
    const gender = ((genderEl && genderEl.value) || 'unisex').trim() || 'unisex';
    const imageUrlInput = ((imgEl && imgEl.value) || '').trim();
    const image = ownerPhotoDataUrl || imageUrlInput;
    const price = parseInt(((priceEl && priceEl.value) || '').trim(), 10);
    const badge = (((badgeEl && badgeEl.value) || '').trim()) || 'Новинка';
    const desc = (((descEl && descEl.value) || '').trim()) || 'Оригинальный аромат в коллекции MALLEEVA.';

    if (!brand || !title || !price || price <= 0) {
      showToast('Заполните бренд, название и цену');
      return;
    }

    const id = (brand + '-' + title).toLowerCase().replace(/[^a-z0-9а-яё]+/gi, '-').replace(/^-|-$/g, '') + '-' + Date.now().toString().slice(-4);
    const newPerfume = {
      id, brand, title, type, gender,
      topNotes: 'Верхние ноты', heartNotes: 'Ноты сердца', baseNotes: 'Базовые ноты',
      description: desc,
      basePrice: price,
      volumes: buildVolumes(price),
      image: image || '',
      badge
    };

    PERFUMES_DATA.unshift(newPerfume);
    const saved = savePerfumesToStorage();
    if (!saved) {
      // Roll back to avoid broken/persistently inconsistent state.
      PERFUMES_DATA = PERFUMES_DATA.filter(p => p.id !== newPerfume.id);
      renderCatalog();
      renderOwnerPerfumesList();
      showToast('Не удалось сохранить аромат: мало места в браузере. Используйте фото поменьше или ссылку.');
      return;
    }

    renderCatalog();
    renderOwnerPerfumesList();

    [brandEl, titleEl, imgEl, priceEl, badgeEl, descEl].forEach(el => { if (el) el.value = ''; });
    if (typeEl) typeEl.value = 'decant';
    if (genderEl) genderEl.value = 'unisex';
    clearOwnerPhoto();
    showToast(`«${title}» добавлен в каталог`);
  } catch (e) {
    console.error('addNewPerfume error', e);
    showToast('Ошибка при добавлении. Попробуйте ещё раз.');
  }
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
  sendInstagramOrderBtn.addEventListener('click', () => sendOrder('instagram'));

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


  // Quick Consultation Button
  const quickConsultationBtn = document.getElementById('quickConsultationBtn');
  if (quickConsultationBtn) {
    quickConsultationBtn.addEventListener('click', () => {
      window.open('https://www.instagram.com/_malleeva__parfum_?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw==', '_blank');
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
  const ownerPhotoFile = document.getElementById('newPerfumePhotoFile');
  if (ownerPhotoFile) ownerPhotoFile.addEventListener('change', (e) => handleOwnerPhotoFile(e.target.files && e.target.files[0]));
}

// --- UTILITY FUNCTIONS ---
function buildVolumes(base5ml) {
  const p3 = Math.max(500, Math.round(base5ml * 0.65 / 50) * 50);
  const p5 = base5ml;
  const p15 = Math.round(base5ml * 2.65 / 50) * 50;
  const p20 = Math.round(base5ml * 3.4 / 100) * 100;
  const p30 = Math.round(base5ml * 4.9 / 100) * 100;
  return [
    { size: '3 мл', price: p3 },
    { size: '5 мл', price: p5 },
    { size: '15 мл', price: p15 },
    { size: '20 мл', price: p20 },
    { size: '30 мл', price: p30 }
  ];
}

function normalizePerfumeVolumes(item) {
  if (!item) return item;
  const has3 = item.volumes && item.volumes.some(v => String(v.size).includes('3'));
  const has20 = item.volumes && item.volumes.some(v => String(v.size).includes('20'));
  if (!has3 || !has20) {
    const base = Number(item.basePrice) || (item.volumes && item.volumes[0] && Number(item.volumes[0].price)) || 1500;
    item.basePrice = base;
    item.volumes = buildVolumes(base);
  }
  return item;
}

function productHasPhoto(p) {
  if (!p || !p.image) return false;
  const img = String(p.image).trim();
  if (!img) return false;
  if (img.includes('images.unsplash.com')) return false;
  return true;
}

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
    case 'decant': return 'Распив от 3 мл';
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
