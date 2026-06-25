'use strict';

// ===== PRODUKTE =====
const produkte = [
  {
    id: 1,
    name: 'GTA VI Lucia T-Shirt',
    kategorie: 'klamotten',
    preis: 34.99,
    altPreis: 44.99,
    emoji: '👕',
    bg: 'bg-pink',
    beschreibung: '100% Bio-Baumwolle, oversized Fit – mit ikonischem Lucia-Artwork auf der Front.',
    badge: 'NEU',
    badgeTyp: 'neu',
  },
  {
    id: 2,
    name: 'Vice City Neon Hoodie',
    kategorie: 'klamotten',
    preis: 69.99,
    altPreis: null,
    emoji: '🧥',
    bg: 'bg-purple',
    beschreibung: '400g Premium Fleece, Glow-in-the-Dark Neon-Print, limitiert auf 500 Stück.',
    badge: '🔥 TOP PICK',
    badgeTyp: 'sale',
  },
  {
    id: 3,
    name: 'Vice City Snapback Cap',
    kategorie: 'accessoires',
    preis: 27.99,
    altPreis: 34.99,
    emoji: '🧢',
    bg: 'bg-cyan',
    beschreibung: 'Verstellbare Snapback mit gesticktem GTA VI Logo, one size fits all.',
    badge: 'SALE',
    badgeTyp: 'sale',
  },
  {
    id: 4,
    name: 'GTA VI Tote Bag',
    kategorie: 'accessoires',
    preis: 22.99,
    altPreis: null,
    emoji: '👜',
    bg: 'bg-dark',
    beschreibung: 'Heavy-duty Canvas, 12L Volumen, Vice City Map Print – dein täglicher Begleiter.',
    badge: 'NEU',
    badgeTyp: 'neu',
  },
  {
    id: 5,
    name: 'Vice City Coffee Mug',
    kategorie: 'lifestyle',
    preis: 18.99,
    altPreis: null,
    emoji: '☕',
    bg: 'bg-orange',
    beschreibung: '350ml Keramiktasse, spülmaschinenfest, mit Vice City Skyline-Artwork.',
    badge: null,
    badgeTyp: null,
  },
  {
    id: 6,
    name: 'GTA VI Sticker-Pack',
    kategorie: 'lifestyle',
    preis: 9.99,
    altPreis: 14.99,
    emoji: '🎨',
    bg: 'bg-pink',
    beschreibung: '15 hochwertige Vinyl-Sticker – wetterfest, UV-beständig, voller GTA VI Art.',
    badge: 'SALE',
    badgeTyp: 'sale',
  },
  {
    id: 7,
    name: 'GTA VI Jogginghose',
    kategorie: 'klamotten',
    preis: 49.99,
    altPreis: null,
    emoji: '👖',
    bg: 'bg-dark',
    beschreibung: 'Weicher Fleece, elastischer Bund, seitliche Taschen – Vice City Comfort.',
    badge: 'NEU',
    badgeTyp: 'neu',
  },
  {
    id: 8,
    name: 'Vice City Poster Set (3x)',
    kategorie: 'lifestyle',
    preis: 24.99,
    altPreis: 34.99,
    emoji: '🖼️',
    bg: 'bg-purple',
    beschreibung: '3 A3-Poster: Lucia, Vice City Skyline & Map. 200g Hochglanzpapier.',
    badge: 'SALE',
    badgeTyp: 'sale',
  },
  {
    id: 9,
    name: 'GTA VI Mousepad XXL',
    kategorie: 'accessoires',
    preis: 19.99,
    altPreis: null,
    emoji: '🖱️',
    bg: 'bg-cyan',
    beschreibung: '90x40cm Gaming Mousepad mit Vice City Neon Map – für echte Gamer.',
    badge: 'NEU',
    badgeTyp: 'neu',
  },
  {
    id: 10,
    name: 'Vice City Snapback Set',
    kategorie: 'accessoires',
    preis: 44.99,
    altPreis: 59.99,
    emoji: '🎩',
    bg: 'bg-yellow',
    beschreibung: 'Exklusives Set: Cap + Beanie im Vice City Colorway. Limitiert.',
    badge: 'SALE',
    badgeTyp: 'sale',
  },
  {
    id: 11,
    name: 'GTA VI Zip-Up Hoodie',
    kategorie: 'klamotten',
    preis: 79.99,
    altPreis: null,
    emoji: '🫶',
    bg: 'bg-pink',
    beschreibung: 'Premium Zip-Hoodie, doppellagig, mit sublimiertem Vice City Sunset Print.',
    badge: 'NEU',
    badgeTyp: 'neu',
  },
  {
    id: 12,
    name: 'Vice City Keychain',
    kategorie: 'accessoires',
    preis: 12.99,
    altPreis: null,
    emoji: '🔑',
    bg: 'bg-orange',
    beschreibung: 'Metall-Schlüsselanhänger mit GTA VI Logo, Emaille-Finish, Neon-Optik.',
    badge: null,
    badgeTyp: null,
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
        <span style="position:relative;z-index:1;filter:drop-shadow(0 0 20px rgba(255,45,120,0.6))">${p.emoji}</span>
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
  showToast(`✅ ${produkt.name} hinzugefügt!`);
}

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

window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.changeQty = changeQty;
