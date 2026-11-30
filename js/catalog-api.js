"use strict";

const DATA_URL = "data/products.json";

const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");

let products = [];
let activeCategory = "Semua";

console.log({
  catalogStatus,
  produkGrid,
  produkRingkasan,
  produkUnggulan,
  tombolFilter
});

function setStatus(state, message) {
  catalogStatus.className = "catalog-status";

  if (state) {
    catalogStatus.classList.add(state);
  }

  catalogStatus.textContent = message;
}

function createEmptyState() {
  const emptyMessage = document.createElement("p");

  emptyMessage.className = "empty-state";
  emptyMessage.textContent = "Belum ada produk pada kategori ini.";

  return emptyMessage;
}

function formatRupiah(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(price);
}

function createProductCard(product) {
  const article = document.createElement("article");
  article.className = "product-card";

  const heading = document.createElement("h3");
  heading.textContent = product.name;

  const category = document.createElement("p");
  category.textContent = `Kategori: ${product.category}`;

  const description = document.createElement("p");
  description.textContent = product.description;

  const price = document.createElement("p");
  price.className = "price";
  price.textContent = formatRupiah(product.price);

  const stock = document.createElement("p");
  stock.textContent = product.stock > 0
    ? `Stok tersedia: ${product.stock}`
    : "Stok habis";

  article.append(
    heading,
    category,
    description,
    price,
    stock
  );

  if (product.featured) {
    const badge = document.createElement("span");
    badge.className = "product-badge";
    badge.textContent = "Produk Unggulan";

    article.prepend(badge);
  }

  return article;
}

function renderProducts(items) {
  produkGrid.replaceChildren();

  if (items.length === 0) {
    produkGrid.append(createEmptyState());
    produkRingkasan.textContent = "0 produk ditemukan.";

    setStatus(
      "success",
      "Request berhasil, tetapi tidak ada produk."
    );

    return;
  }

  items.forEach((product) => {
    produkGrid.append(createProductCard(product));
  });

  produkRingkasan.textContent =
    `${items.length} produk ditampilkan.`;
}

function applyFilter(category) {
  activeCategory = category;

  const filtered = category === "Semua"
    ? products
    : products.filter(
        (product) => product.category === category
      );

  renderProducts(filtered);
}

tombolFilter.forEach((button) => {
  button.addEventListener("click", (event) => {
    tombolFilter.forEach((item) => {
      item.classList.remove("is-active");
    });

    event.currentTarget.classList.add("is-active");

    applyFilter(
      event.currentTarget.dataset.filter ?? "Semua"
    );
  });
});

function renderFeaturedProducts() {
  const featuredProducts = products.filter(
    (product) => product.featured
  );

  produkUnggulan.textContent = featuredProducts.length > 0
    ? `Produk unggulan: ${featuredProducts.map(
        (product) => product.name
      ).join(", ")}`
    : "Belum ada produk unggulan.";
}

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

    products = data;

    renderFeaturedProducts();
    applyFilter(activeCategory);

    if (products.length === 0) {
      setStatus(
        "success",
        "Request berhasil, tetapi data kosong."
      );
    } else {
      setStatus(
        "success",
        `${products.length} produk berhasil dimuat.`
      );
    }

    console.log("Data produk berhasil dimuat:", products);

  } catch (error) {
    console.error("Gagal memuat produk:", error);

    produkGrid.replaceChildren();
    produkRingkasan.textContent = "Gagal memuat data produk.";
    produkUnggulan.textContent = "Data produk unggulan belum tersedia.";

    setStatus(
      "error",
      `Gagal memuat produk: ${error.message}`
    );
  }
}

loadProducts();
