"use strict";

console.log("JavaScript aktif");

// ==========================================
// 1. DATA PRODUK UMKM (P10)
// ==========================================

const produkUmkm = [
  {
    nama: "Kopi Mantan",
    kategori: "Kopi",
    harga: 30000,
    stok: 12,
    unggulan: true
  },
  {
    nama: "Cold Brew Aren",
    kategori: "Kopi",
    harga: 22000,
    stok: 4,
    unggulan: false
  },
  {
    nama: "Matchalate",
    kategori: "Non-Kopi",
    harga: 27000,
    stok: 20,
    unggulan: false
  },
  {
    nama: "Red Velvet",
    kategori: "Non-Kopi",
    harga: 25000,
    stok: 4,
    unggulan: false
  },
  {
    nama: "Paket Seduh",
    kategori: "Bundling",
    harga: 75000,
    stok: 0,
    unggulan: false
  }
];

console.table(produkUmkm);

// Debugging data produk
produkUmkm.forEach((produk) => {
  console.log(
    "Debug produk:",
    produk.nama,
    "stok:",
    produk.stok
  );
});


// ==========================================
// 2. FUNCTION FORMAT RUPIAH
// ==========================================

function formatRupiah(nilai) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(nilai);
}

console.log(formatRupiah(produkUmkm[0].harga));


// ==========================================
// 3. FUNCTION STATUS STOK
// ==========================================

function statusStok(stok) {
  if (stok <= 0) {
    return {
      label: "Habis",
      className: "warning"
    };
  }

  if (stok <= 5) {
    return {
      label: "Stok terbatas",
      className: "warning"
    };
  }

  return {
    label: "Tersedia",
    className: ""
  };
}

console.log(statusStok(0));
console.log(statusStok(3));
console.log(statusStok(12));


// ==========================================
// 4. FUNCTION LABEL KATEGORI
// ==========================================

function labelKategori(kategori) {
  switch (kategori) {
    case "Kopi":
      return "Produk kopi pilihan";

    case "Non-Kopi":
    case "Non-kopi":
      return "Pilihan minuman non-kopi";

    case "Bundling":
      return "Paket produk pilihan";

    case "Aksesori":
      return "Aksesori UMKM";

    default:
      return "Produk UMKM";
  }
}


// ==========================================
// 5. DOM SELECTION P11
// ==========================================

const produkGrid = document.querySelector("#produk-grid");
const produkStatus = document.querySelector("#produk-status");
const tombolFilter = document.querySelectorAll("[data-filter]");

console.log("Target grid:", produkGrid);
console.log("Target status:", produkStatus);
console.log("Tombol filter:", tombolFilter);


// ==========================================
// 6. FUNCTION MEMBUAT ELEMEN PRODUK
// ==========================================

function buatElemenProduk(produk) {
  const card = document.createElement("article");
  card.classList.add("product-card");

  const title = document.createElement("h3");
  title.textContent = produk.nama;

  const category = document.createElement("p");
  category.classList.add("category-note");
  category.textContent = produk.kategori;

  const price = document.createElement("p");
  price.classList.add("price");
  price.textContent = formatRupiah(produk.harga);

  const stock = document.createElement("span");
  const status = statusStok(produk.stok);

  stock.classList.add("stock-badge");

  if (status.className) {
    stock.classList.add(status.className);
  }

  stock.textContent = status.label;

  // Memasukkan elemen produk ke kartu
  card.append(title, category, price, stock);

  // Membuat tombol Sembunyikan (P11-E08)
  const removeButton = document.createElement("button");

  removeButton.type = "button";
  removeButton.textContent = "Sembunyikan";
  removeButton.classList.add("ghost-button");

  removeButton.addEventListener("click", () => {
    card.remove();

    produkStatus.textContent =
      "Satu kartu disembunyikan dari tampilan sementara.";
  });

  card.append(removeButton);

  return card;
}


// ==========================================
// 7. FUNCTION EMPTY STATE P11
// ==========================================

function buatEmptyState(kategori) {
  const empty = document.createElement("p");

  empty.classList.add("empty-state");

  empty.textContent =
    `Belum ada produk pada kategori ${kategori}.`;

  return empty;
}


// ==========================================
// 8. FUNCTION RENDER PRODUK P11
// ==========================================

function renderProduk(kategoriAktif = "Semua") {

  // Memeriksa target HTML
  if (!produkGrid || !produkStatus) {
    console.warn("Target render produk tidak ditemukan.");
    return;
  }

  // Memfilter produk berdasarkan kategori
  const produkTampil = kategoriAktif === "Semua"
    ? produkUmkm
    : produkUmkm.filter(
        (produk) => produk.kategori === kategoriAktif
      );

  // Menghapus isi grid sebelumnya
  produkGrid.replaceChildren();

  // Menampilkan empty state jika tidak ada produk
  if (produkTampil.length === 0) {
    produkGrid.append(buatEmptyState(kategoriAktif));

    produkStatus.textContent = "0 produk ditemukan.";

    console.log("Kategori aktif:", kategoriAktif);
    console.log("Jumlah produk ditampilkan:", 0);

    return;
  }

  // Menampilkan kartu produk
  produkTampil.forEach((produk) => {
    produkGrid.append(buatElemenProduk(produk));
  });

  // Memperbarui status produk
  produkStatus.textContent =
    `${produkTampil.length} produk ditampilkan.`;

  // Debugging hasil render
  console.log("Kategori aktif:", kategoriAktif);
  console.log("Jumlah produk ditampilkan:", produkTampil.length);
  console.table(produkTampil);
}


// Menampilkan semua produk saat halaman dibuka
renderProduk();


// ==========================================
// 9. EVENT LISTENER FILTER P11
// ==========================================

tombolFilter.forEach((tombol) => {

  tombol.addEventListener("click", (event) => {

    const tombolAktif = event.currentTarget;
    const kategori = tombolAktif.dataset.filter;

    // Menghapus class aktif dari semua tombol
    tombolFilter.forEach((item) => {
      item.classList.remove("is-active");
    });

    // Menambahkan class aktif pada tombol yang diklik
    tombolAktif.classList.add("is-active");

    // Menampilkan produk sesuai kategori
    renderProduk(kategori);

  });

});
