const NEWSLETTER_KEY = "kopi-kenangan-newsletter";

const formNewsletter = document.querySelector("#form-newsletter");
const inputNewsletter = document.querySelector("#newsletter-email");
const errorNewsletter = document.querySelector("#newsletter-error");
const statusNewsletter = document.querySelector("#newsletter-status");

formNewsletter.addEventListener("submit", (event) => {
  event.preventDefault();

  let pesan = "";
  if (inputNewsletter.validity.valueMissing) pesan = "Email wajib diisi.";
  else if (inputNewsletter.validity.typeMismatch) pesan = "Format email belum sesuai.";

  errorNewsletter.textContent = pesan;
  inputNewsletter.setAttribute("aria-invalid", pesan ? "true" : "false");

  if (pesan) {
    statusNewsletter.textContent = "";
    inputNewsletter.focus();
    return;
  }

  localStorage.setItem(
    NEWSLETTER_KEY,
    JSON.stringify({ email: inputNewsletter.value.trim(), subscribedAt: new Date().toISOString() })
  );
  statusNewsletter.textContent = "Terima kasih, Anda sudah berlangganan.";
});