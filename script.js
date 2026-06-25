'use strict';

// ===== PRODUKTE =====
const produkte = [
  {
    id: 1,
    name: 'Felix Classic T-Shirt',
    kategorie: 'klamotten',
    preis: 29.99,
    altPreis: 39.99,
    emoji: '👕',
    bg: 'bg-lila',
    beschreibung: '100% Bio-Baumwolle, unisex, lockerer Fit – der Allrounder für alle.',
    badge: 'NEU',
    badgeTyp: 'neu',
  },
  {
    id: 2,
    name: 'Felix Premium Hoodie',
    kategorie: 'klamotten',
    preis: 59.99,
    altPreis: null,
    emoji: '🧥',
    bg: 'bg-schwarz',
    beschreibung: '400g Premium Fleece, Oversized Fit. Das Kultpiece der Kollektion.',
    badge: '🔥 BESTSELLER',
    badgeTyp: 'sale',
  },
  {
    id: 3,
    name: 'Felix Snapback Cap',
    kategorie: 'accessoires',
    preis: 24.99,
    altPreis: 32.99,
    emoji: '🧢',
    bg: 'bg-blau',
    beschreibung: 'Verstellbare Snapback, gestickte Logo-Schrift, one size fits all.',
    badge: 'SALE',
    badgeTyp: 'sale',
  },
  {
    id: 4,
    name: 'Felix Tote Bag',
    kategorie: 'accessoires',
    preis: 19.99,
    altPreis: null,
    emoji: '👜',
    bg: 'bg-gruen',
    beschreibung: 'Heavy-duty Canvas, 10L Volumen, extra verstärkte Henkel. Perfekt für jeden Tag.',
    badge: 'NEU',
    badgeTyp: 'neu',
  },
  {
    id: 5,
    name: 'Felix Kaffeetasse',
    kategorie: 'lifestyle',
    preis: 16.99,
    altPreis: null,
    emoji: '☕',
    bg: 'bg-rot',
    beschreibung: '350ml Keramiktasse, spülmaschinenfest, mit dem ikonischen Felix-Logo.',
    badge: null,
    badgeTyp: null,
  },
  {
    id: 6,
    name: 'Felix Sticker-Pack',
    kategorie: 'lifestyle',
    preis: 8.99,
    altPreis: 12.99,
    emoji: '🎨',
    bg: 'bg-gold',
    beschreibung: '12 hochwertige Vinyl-Sticker – wetterfest und UV-beständig.',
    badge: 'SALE',
    badgeTyp: 'sale',
  },
  {
    id: 7,
    name: 'Felix Jogginghose',
    kategorie: 'klamotten',
    preis: 44.99,
    altPreis: null,
    emoji: '👖',
    bg: 'bg-schwarz',
    beschreibung: 'Weicher Fleece, elastischer Bund, seitliche Taschen. Der perfekte Chill-Look.',
    badge: 'NEU',
    badgeTyp: 'neu',
  },
  {
    id: 8,
    name: 'Felix Poster Set (3x)',
    kategorie: 'lifestyle',
    preis: 22.99,
    altPreis: 29.99,
    emoji: '🖼️',
    bg: 'bg-lila',
    beschreibung: '3 hochwertige A3-Poster im Set. Professionell gedruckt auf 200g Papier.',
    badge: 'SALE',
    badgeTyp: 'sale',
  },
];

// ===== WARENKORB =====
let warenkorb = [];

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderProdukte('alle');
  setupFilter();
  setupCart();
});

// ===== PRODUKTE RENDERN =====
function renderProdukte(filter) {
  const grid = document.getElementById('produktGrid');
  const gefilterteProdukte = filter === 'alle'
    ? produkte
    : produkte.filter(p => p.kategorie === filter);

  grid.innerHTML = gefilterteProdukte.map(p => `
    <div class="produkt-card" data-kategorie="${p.kategorie}">
      <div class="produkt-bild ${p.bg}">
        ${p.badge ? `<span class="badge-${p.badgeTyp}">${p.badge}</span>` : ''}
        <span style="position:relative;z-index:1;filter:drop-shadow(0 0 20px rgba(168,85,247,0.5))">${p.emoji}</span>
      </div>
      <div class="produkt-info">
        <div class="produkt-kategorie">${kategorieLabel(p.kategorie)}</div>
        <div class="produkt-name">${p.name}</div>
        <div class="produkt-beschreibung">${p.beschreibung}</div>
        <div class="produkt-footer">
          <div class="produkt-preis">
            ${formatPreis(p.preis)}
            ${p.altPreis ? `<span class="alt-preis">${formatPreis(p.altPreis)}</span>` : ''}
          </div>
          <button class="add-btn" onclick="addToCart(${p.id})">+ Kaufen</button>
        </div>
      </div>
    </div>
  `).join('');
}

function kategorieLabel(k) {
  const map = { klamotten: 'Klamotten', accessoires: 'Accessoires', lifestyle: 'Lifestyle' };
  return map[k] || k;
}

function formatPreis(p) {
  return p.toFixed(2).replace('.', ',') + ' €';
}

// ===== FILTER =====
function setupFilter() {
  const tabs = document.querySelectorAll('.filter-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderProdukte(tab.dataset.filter);
    });
  });
}

// ===== WARENKORB LOGIK =====
function addToCart(id) {
  const produkt = produkte.find(p => p.id === id);
  if (!produkt) return;

  const existing = warenkorb.find(item => item.id === id);
  if (existing) {
    existing.menge++;
  } else {
    warenkorb.push({ ...produkt, menge: 1 });
  }

  updateCartUI();
  showToast(`✅ ${produkt.name} in den Warenkorb!`);
}

// Für den Bestseller-Button im HTML
window.addToCartById = addToCart;

function removeFromCart(id) {
  warenkorb = warenkorb.filter(item => item.id !== id);
  updateCartUI();
}

function changeQty(id, delta) {
  const item = warenkorb.find(i => i.id === id);
  if (!item) return;
  item.menge += delta;
  if (item.menge <= 0) removeFromCart(id);
  else updateCartUI();
}

function updateCartUI() {
  const count = warenkorb.reduce((s, i) => s + i.menge, 0);
  const total = warenkorb.reduce((s, i) => s + i.preis * i.menge, 0);

  document.getElementById('cartCount').textContent = count;

  const cartItems = document.getElementById('cartItems');
  const cartFooter = document.getElementById('cartFooter');

  if (warenkorb.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <span>🛒</span>
        <p>Dein Warenkorb ist leer</p>
      </div>
    `;
    cartFooter.style.display = 'none';
  } else {
    cartItems.innerHTML = warenkorb.map(item => `
      <div class="cart-item">
        <span class="cart-item-emoji">${item.emoji}</span>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-preis">${formatPreis(item.preis * item.menge)}</div>
        </div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.menge}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, +1)">+</button>
        </div>
      </div>
    `).join('');

    cartFooter.style.display = 'block';
    document.getElementById('cartTotal').textContent = formatPreis(total);
  }
}

// ===== CART OVERLAY =====
function setupCart() {
  const btn = document.getElementById('cartBtn');
  const overlay = document.getElementById('cartOverlay');
  const closeBtn = document.getElementById('cartClose');

  btn.addEventListener('click', () => overlay.classList.add('open'));
  closeBtn.addEventListener('click', () => overlay.classList.remove('open'));
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('open');
  });
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// Add to cart aus Produktkarten (global zugänglich für onclick)
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.changeQty = changeQty;
