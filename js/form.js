const STORAGE_KEY = "kopi-kenangan-preferensi-kontak";

const form = document.querySelector("#form-kontak");
const preview = document.querySelector("#preview-form");
const formFeedback = document.querySelector("#form-feedback");
const fields = ["nama", "email", "telepon", "paket", "topik", "pesan", "persetujuan"]
  .map((id) => document.querySelector(`#${id}`));
const jenisInputs = document.querySelectorAll('input[name="jenis-pesanan"]');

console.log(fields);

function getFieldError(field) {
  const validity = field.validity;

  if (validity.valueMissing) return "Bagian ini wajib diisi.";
  if (validity.typeMismatch) return "Format data belum sesuai.";
  if (validity.tooShort) return `Isi minimal ${field.minLength} karakter.`;
  if (validity.patternMismatch) return "Format belum sesuai contoh yang diminta.";

  return "";
}

function tampilkanError(field, pesan) {
  const error = document.querySelector(`#${field.id}-error`);
  field.setCustomValidity(pesan);
  field.setAttribute("aria-invalid", pesan ? "true" : "false");

  if (error) {
    error.textContent = pesan;
  }
}

function validasiField(field) {
  field.setCustomValidity("");
  const pesan = getFieldError(field);
  tampilkanError(field, pesan);
  return pesan === "";
}

function validasiJenisPesanan() {
  const terpilih = Array.from(jenisInputs).some((input) => input.checked);
  document.querySelector("#jenis-pesanan-error").textContent =
    terpilih ? "" : "Pilih salah satu jenis pesanan.";
  return terpilih;
}

function tampilkanPreview() {
  const data = new FormData(form);
  preview.textContent = [
    `Nama: ${data.get("nama")}`,
    `Email: ${data.get("email")}`,
    `Telepon: ${data.get("telepon")}`,
    `Paket: ${data.get("paket")}`,
    `Topik: ${data.get("topik")}`,
    `Pesan: ${data.get("pesan")}`,
  ].join("\n");

  formFeedback.textContent = "Form valid. Preview berhasil dibuat.";
  formFeedback.classList.add("success");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const semuaValid = fields.map((field) => validasiField(field)).every(Boolean);
  const jenisValid = validasiJenisPesanan();

  if (!semuaValid || !jenisValid || !form.checkValidity()) {
    formFeedback.textContent = "Periksa kembali bagian yang ditandai.";
    formFeedback.classList.remove("success");
    preview.textContent = "Preview akan muncul setelah form valid.";
    form.reportValidity();
    form.querySelector(":is(input, select, textarea):invalid")?.focus();
    return;
  }

  tampilkanPreview();
});

function simpanPreferensi() {
  const data = new FormData(form);
  const preferensi = {
    paket: data.get("paket"),
    topik: data.get("topik"),
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(preferensi));
  console.log("Preferensi disimpan:", preferensi);
}

function muatPreferensi() {
  try {
    const tersimpan = localStorage.getItem(STORAGE_KEY);
    if (!tersimpan) return;

    const preferensi = JSON.parse(tersimpan);
    document.querySelector("#paket").value = preferensi.paket ?? "";
    document.querySelector("#topik").value = preferensi.topik ?? "";
    console.log("Preferensi dimuat:", preferensi);
  } catch (error) {
    console.warn("Preferensi tidak valid.", error);
    localStorage.removeItem(STORAGE_KEY);
  }
}

function hapusPreferensi() {
  localStorage.removeItem(STORAGE_KEY);
  console.log("Preferensi dihapus.");
}

document.querySelector("#simpan-preferensi").addEventListener("click", simpanPreferensi);
document.querySelector("#hapus-preferensi").addEventListener("click", hapusPreferensi);

muatPreferensi();