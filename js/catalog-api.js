"use strict";

const DATA_URL = "data/products.json";

// Selektor DOM & state katalog
const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");

let products = [];
let activeCategory = "Semua";

console.log("JavaScript katalog P14 aktif");

if (!catalogStatus || !produkGrid || !produkRingkasan || !produkUnggulan) {
  console.warn("Target render produk tidak ditemukan.");
} else {
  loadProducts();
}

function setStatus(state, message) {
  catalogStatus.className = "catalog-status";
  if (state) {
    catalogStatus.classList.add(state);
  }
  catalogStatus.textContent = message;
}

function createEmptyState() {
  const article = document.createElement("article");
  article.className = "col-12";

  const message = document.createElement("p");
  message.className = "empty-state text-secondary";
  message.textContent = "Belum ada produk pada kategori ini.";

  article.append(message);
  return article;
}

function formatRupiah(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(price);
}

// Buat elemen kartu produk (Bootstrap)
function createProductCard(product) {
  const article = document.createElement("article");
  article.className = "col-md-6 col-lg-4";

  const card = document.createElement("div");
  card.className = "card product-card h-100 shadow-sm";

  const cardBody = document.createElement("div");
  cardBody.className = "card-body d-flex flex-column gap-2";

  if (product.featured) {
    const badge = document.createElement("span");
    badge.className = "badge text-bg-warning align-self-start";
    badge.textContent = "Produk Unggulan";
    cardBody.append(badge);
  }

  const heading = document.createElement("h3");
  heading.className = "h5 card-title";
  heading.textContent = product.name;

  const category = document.createElement("p");
  category.className = "small text-secondary";
  category.textContent = `Kategori: ${product.category}`;

  const description = document.createElement("p");
  description.className = "card-text";
  description.textContent = product.description;

  const price = document.createElement("p");
  price.className = "price fw-bold mb-3";
  price.textContent = formatRupiah(product.price);

  const stock = document.createElement("p");
  stock.className = "small text-secondary";
  stock.textContent = product.stock > 0
    ? `Stok tersedia: ${product.stock}`
    : "Stok habis";

  const actions = document.createElement("div");
  actions.className = "card-actions mt-auto d-flex flex-wrap gap-2";

  const contactButton = document.createElement("a");
  contactButton.className = "btn btn-primary";
  contactButton.href = "kontak.html";
  contactButton.textContent = "Tanya produk";

  const priceButton = document.createElement("a");
  priceButton.className = "btn btn-outline-secondary";
  priceButton.href = "#harga-title";
  priceButton.textContent = "Lihat harga";

  actions.append(contactButton, priceButton);
  cardBody.append(heading, category, description, price, stock, actions);
  card.append(cardBody);
  article.append(card);

  return article;
}

function renderProducts(items) {
  produkGrid.replaceChildren();

  if (items.length === 0) {
    produkGrid.append(createEmptyState());
    produkRingkasan.textContent = "0 produk ditemukan.";
    setStatus("success", "Request berhasil, tetapi tidak ada produk.");
    return;
  }

  items.forEach((product) => {
    produkGrid.append(createProductCard(product));
  });

  produkRingkasan.textContent = `${items.length} produk ditampilkan.`;
}

// Filter kategori
function applyFilter(category) {
  activeCategory = category;

  const filtered = category === "Semua"
    ? products
    : products.filter((product) => product.category === category);

  renderProducts(filtered);
}

tombolFilter.forEach((button) => {
  button.addEventListener("click", () => {
    tombolFilter.forEach((item) => {
      item.classList.remove("is-active", "active");
      item.setAttribute("aria-pressed", "false");
    });

    button.classList.add("is-active", "active");
    button.setAttribute("aria-pressed", "true");

    applyFilter(button.dataset.filter || "Semua");
  });
});

function renderFeaturedProducts() {
  const featuredProducts = products.filter((product) => product.featured);

  produkUnggulan.textContent = featuredProducts.length > 0
    ? `Produk unggulan: ${featuredProducts.map((product) => product.name).join(", ")}`
    : "Belum ada produk unggulan.";
}

// Fetch data produk dari JSON
async function loadProducts() {
  try {
    setStatus("loading", "Memuat data produk...");

    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error("Format JSON harus berupa array.");
    }

    const validProducts = data.filter(
      (product) =>
        product &&
        typeof product.name === "string" &&
        typeof product.category === "string" &&
        typeof product.description === "string" &&
        typeof product.price === "number" &&
        typeof product.stock === "number"
    );

    if (validProducts.length !== data.length) {
      console.warn("Beberapa data produk tidak valid dan dilewati.");
    }

    products = validProducts;

    renderFeaturedProducts();
    applyFilter(activeCategory);

    if (products.length === 0) {
      setStatus("success", "Request berhasil, tetapi data kosong.");
    } else {
      setStatus("success", `${products.length} produk berhasil dimuat.`);
    }

    console.log("Data produk berhasil dimuat:", products);
  } catch (error) {
    console.error("Gagal memuat produk:", error);

    produkGrid.replaceChildren();
    produkRingkasan.textContent = "Gagal memuat data produk.";
    produkUnggulan.textContent = "Data produk unggulan belum tersedia.";
    setStatus("error", `Gagal memuat produk: ${error.message}`);
  }
}