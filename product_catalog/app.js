const products = [
  {
    id: 1,
    name: "iPhone 16",
    price: 25990000,
    category: "phone",
    rating: 4.5,
    inStock: true,
    image: "https://placehold.co/300x300/f04e23/fff?text=📱",
    desc: "Chip A18 Pro, màn hình 6.1 inch Super Retina XDR, camera 48MP thế hệ mới.",
  },
  {
    id: 2,
    name: "iPhone 16 Pro",
    price: 34990000,
    category: "phone",
    rating: 4.8,
    inStock: true,
    image: "https://placehold.co/300x300/1a1a22/fff?text=📱+Pro",
    desc: "Titanium design, chip A18 Pro, camera 48MP ProRAW, Action Button.",
  },
  {
    id: 3,
    name: "Samsung S24",
    price: 22990000,
    category: "phone",
    rating: 4.4,
    inStock: true,
    image: "https://placehold.co/300x300/1a73e8/fff?text=📱",
    desc: "Snapdragon 8 Gen 3, Galaxy AI, màn hình Dynamic AMOLED 2X 120Hz.",
  },
  {
    id: 4,
    name: "Pixel 9",
    price: 19990000,
    category: "phone",
    rating: 4.6,
    inStock: false,
    image: "https://placehold.co/300x300/34a853/fff?text=📱",
    desc: "Google Tensor G4, camera Computational Photography hàng đầu Android.",
  },
  {
    id: 5,
    name: "MacBook Pro 16",
    price: 59990000,
    category: "laptop",
    rating: 4.9,
    inStock: true,
    image: "https://placehold.co/300x300/6e6e73/fff?text=💻",
    desc: "Apple M4 Pro, màn hình Liquid Retina XDR, pin 22 giờ.",
  },
  {
    id: 6,
    name: "MacBook Air 13",
    price: 31990000,
    category: "laptop",
    rating: 4.7,
    inStock: true,
    image: "https://placehold.co/300x300/8e8e93/fff?text=💻",
    desc: "Apple M3, siêu mỏng 11.5mm, fanless design, màn hình Liquid Retina.",
  },
  {
    id: 7,
    name: "Dell XPS 15",
    price: 35990000,
    category: "laptop",
    rating: 4.6,
    inStock: true,
    image: "https://placehold.co/300x300/0d47a1/fff?text=💻",
    desc: "Intel Core Ultra 7, OLED 3.5K, RTX 4060, pin 86Whr.",
  },
  {
    id: 8,
    name: "ThinkPad X1",
    price: 32990000,
    category: "laptop",
    rating: 4.5,
    inStock: false,
    image: "https://placehold.co/300x300/212121/fff?text=💻",
    desc: "Business flagship, Intel vPro, bàn phím ThinkPad huyền thoại.",
  },
  {
    id: 9,
    name: "iPad Air M2",
    price: 18990000,
    category: "tablet",
    rating: 4.7,
    inStock: true,
    image: "https://placehold.co/300x300/5856d6/fff?text=📋",
    desc: "Apple M2, màn hình Liquid Retina 11 inch, hỗ trợ Apple Pencil Pro.",
  },
  {
    id: 10,
    name: "Xiaomi Pad 6",
    price: 7990000,
    category: "tablet",
    rating: 4.2,
    inStock: true,
    image: "https://placehold.co/300x300/ff6900/fff?text=📋",
    desc: "Snapdragon 870, màn hình 144Hz 2.8K, pin 8840mAh.",
  },
  {
    id: 11,
    name: "AirPods Pro 2",
    price: 6990000,
    category: "accessory",
    rating: 4.6,
    inStock: true,
    image: "https://placehold.co/300x300/30b0c7/fff?text=🎧",
    desc: "ANC thế hệ 2, Adaptive Audio, chip H2, case sạc USB-C.",
  },
  {
    id: 12,
    name: "Galaxy Buds 3",
    price: 3990000,
    category: "accessory",
    rating: 4.3,
    inStock: true,
    image: "https://placehold.co/300x300/f9a825/fff?text=🎧",
    desc: "Open-ear design, AI Live Translate, 6 giờ nghe liên tục.",
  },
  {
    id: 13,
    name: "Apple Watch S10",
    price: 11990000,
    category: "accessory",
    rating: 4.5,
    inStock: false,
    image: "https://placehold.co/300x300/ff3b30/fff?text=⌚",
    desc: "Màn hình lớn hơn, mỏng hơn, Sleep Apnea Detection, watchOS 11.",
  },
  {
    id: 14,
    name: "Sony WH-1000XM6",
    price: 8990000,
    category: "accessory",
    rating: 4.8,
    inStock: true,
    image: "https://placehold.co/300x300/2d2d2d/fff?text=🎧",
    desc: "ANC tốt nhất thị trường, 40 giờ nghe, LDAC, call quality xuất sắc.",
  },
];

// ── State ──────────────────────────────────────────────────
let cartCount = 0;
let activeCategory = "all";
let currentSort = "default";
let searchQuery = "";

// ── DOM refs (HTML body chỉ có skeleton) ───────────────────
const grid = document.querySelector("#productGrid");
const searchInput = document.querySelector("#searchInput");
const sortSelect = document.querySelector("#sortSelect");
const categoryFilters = document.querySelector("#categoryFilters");
const cartBadge = document.querySelector("#cartBadge");
const darkToggle = document.querySelector("#darkToggle");
const modal = document.querySelector("#modal");
const modalContent = document.querySelector("#modalContent");
const modalClose = document.querySelector("#modalClose");

// ── Helpers ────────────────────────────────────────────────
const fmt = (n) => n.toLocaleString("vi-VN") + "đ";
const stars = (r) => "★".repeat(Math.round(r)) + "☆".repeat(5 - Math.round(r));

// ── Build category buttons ─────────────────────────────────
function buildCategoryFilters() {
  const categories = ["all", ...new Set(products.map((p) => p.category))];
  const frag = document.createDocumentFragment();

  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "cat-btn" + (cat === "all" ? " active" : "");
    btn.dataset.cat = cat;
    btn.textContent =
      cat === "all" ? "All" : cat.charAt(0).toUpperCase() + cat.slice(1);
    frag.appendChild(btn);
  });
  categoryFilters.appendChild(frag);
}

// ── Filter + Sort pipeline ─────────────────────────────────
function getFilteredSorted() {
  let list = [...products];

  // Filter by category
  if (activeCategory !== "all") {
    list = list.filter((p) => p.category === activeCategory);
  }

  // Filter by search
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter((p) => p.name.toLowerCase().includes(q));
  }

  // Sort
  switch (currentSort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "name-az":
      list.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "rating-desc":
      list.sort((a, b) => b.rating - a.rating);
      break;
  }

  return list;
}

// ── Render products ────────────────────────────────────────
function renderProducts() {
  grid.innerHTML = "";
  const list = getFilteredSorted();

  if (list.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-msg";
    empty.textContent = "😕 Không tìm thấy sản phẩm phù hợp.";
    grid.appendChild(empty);
    return;
  }

  const frag = document.createDocumentFragment();
  list.forEach((p) => frag.appendChild(createProductCard(p)));
  grid.appendChild(frag);
}

function createProductCard(p) {
  const card = document.createElement("article");
  card.className = "product-card" + (p.inStock ? "" : " out-of-stock");
  card.dataset.id = p.id;
  card.setAttribute("aria-label", p.name);

  const img = document.createElement("img");
  img.className = "card-img";
  img.src = p.image;
  img.alt = p.name;
  img.loading = "lazy";

  const body = document.createElement("div");
  body.className = "card-body";

  const cat = document.createElement("p");
  cat.className = "card-category";
  cat.textContent = p.category;

  const name = document.createElement("h3");
  name.className = "card-name";
  name.textContent = p.name;
  if (!p.inStock) {
    const badge = document.createElement("span");
    badge.className = "badge-out";
    badge.textContent = "Hết hàng";
    name.appendChild(badge);
  }

  const price = document.createElement("p");
  price.className = "card-price";
  price.textContent = fmt(p.price);

  const rating = document.createElement("p");
  rating.className = "card-rating";
  rating.innerHTML = `<span class="card-stars">${stars(p.rating)}</span> ${p.rating} / 5`;

  const btn = document.createElement("button");
  btn.className = "btn-cart";
  btn.textContent = p.inStock ? "🛒 Thêm giỏ" : "Hết hàng";
  btn.disabled = !p.inStock;

  body.append(cat, name, price, rating, btn);
  card.append(img, body);
  return card;
}

// ── Event Delegation trên grid ─────────────────────────────
grid.addEventListener("click", (e) => {
  // Add to cart button
  const cartBtn2 = e.target.closest(".btn-cart");
  if (cartBtn2) {
    e.stopPropagation();
    cartCount++;
    cartBadge.textContent = cartCount;
    cartBadge.classList.remove("hidden");
    // Bounce animation
    cartBadge.style.transform = "scale(1.5)";
    setTimeout(() => (cartBadge.style.transform = ""), 200);
    return;
  }
  // Click card → modal
  const card = e.target.closest(".product-card");
  if (card) openModal(Number(card.dataset.id));
});

// ── Modal ──────────────────────────────────────────────────
function openModal(id) {
  const p = products.find((prod) => prod.id === id);
  if (!p) return;

  modalContent.innerHTML = "";

  const img = document.createElement("img");
  img.className = "modal-img";
  img.src = p.image;
  img.alt = p.name;

  const name = document.createElement("h2");
  name.className = "modal-name";
  name.textContent = p.name;

  const price = document.createElement("p");
  price.className = "modal-price";
  price.textContent = fmt(p.price);

  const meta = document.createElement("div");
  meta.className = "modal-meta";
  [
    [p.category, "category"],
    [`${stars(p.rating)} ${p.rating}`, "rating"],
    [p.inStock ? "✅ Còn hàng" : "❌ Hết hàng", "stock"],
  ].forEach(([text]) => {
    const span = document.createElement("span");
    span.className = "modal-tag";
    span.textContent = text;
    meta.appendChild(span);
  });

  const desc = document.createElement("p");
  desc.className = "modal-desc";
  desc.textContent = p.desc;

  const btn = document.createElement("button");
  btn.className = "modal-cart";
  btn.textContent = p.inStock ? "🛒 Thêm vào giỏ hàng" : "Hết hàng";
  btn.disabled = !p.inStock;
  btn.addEventListener("click", () => {
    cartCount++;
    cartBadge.textContent = cartCount;
    cartBadge.classList.remove("hidden");
    closeModal();
  });

  modalContent.append(img, name, price, meta, desc, btn);
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modal.querySelector(".modal-backdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// ── Search (realtime) ──────────────────────────────────────
searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim();
  renderProducts();
});

// ── Category filter ────────────────────────────────────────
categoryFilters.addEventListener("click", (e) => {
  const btn = e.target.closest(".cat-btn");
  if (!btn) return;
  document
    .querySelectorAll(".cat-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  activeCategory = btn.dataset.cat;
  renderProducts();
});

// ── Sort ───────────────────────────────────────────────────
sortSelect.addEventListener("change", (e) => {
  currentSort = e.target.value;
  renderProducts();
});

// ── Dark mode ──────────────────────────────────────────────
darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  darkToggle.textContent = document.body.classList.contains("dark-mode")
    ? "☀️"
    : "🌙";
});

// ── Init ───────────────────────────────────────────────────
buildCategoryFilters();
renderProducts();
