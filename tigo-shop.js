const SHOP_WHATSAPP = "50375778211";
const ADDRESS = "bc1qx87dad3xlactss9lx5q7kkaqhslp99vhvshqedw75qk0ua8t7hlqp48yqk";
const copy = {
  en: {
    phoneError: "Enter the 8-digit Tigo El Salvador number, with or without +503.",
    start: "Hello! I would like to order a Tigo package from El Salvador Trip Guide.",
    product: "Package", price: "Price", phone: "Tigo number to recharge",
    quote: "I would like to pay with Bitcoin. Please confirm availability and the exact BTC amount before I pay.",
    copied: "Bitcoin address copied.", copyError: "Select and copy the address shown above.",
    summary: "Review your request: "
  },
  es: {
    phoneError: "Ingresa el número Tigo El Salvador de 8 dígitos, con o sin +503.",
    start: "¡Hola! Quiero solicitar un paquete Tigo desde El Salvador Trip Guide.",
    product: "Paquete", price: "Precio", phone: "Número Tigo que recibirá el paquete",
    quote: "Quiero pagar con Bitcoin. Confirma disponibilidad y el monto exacto en BTC antes de que pague.",
    copied: "Dirección Bitcoin copiada.", copyError: "Selecciona y copia la dirección indicada arriba.",
    summary: "Revisa tu solicitud: "
  },
  fr: {
    phoneError: "Saisissez le numéro Tigo El Salvador à 8 chiffres, avec ou sans +503.",
    start: "Bonjour! Je souhaite commander un forfait Tigo depuis El Salvador Trip Guide.",
    product: "Forfait", price: "Prix", phone: "Numéro Tigo à recharger",
    quote: "Je souhaite payer en Bitcoin. Merci de confirmer la disponibilité et le montant exact en BTC avant mon paiement.",
    copied: "Adresse Bitcoin copiée.", copyError: "Sélectionnez et copiez l’adresse indiquée ci-dessus.",
    summary: "Vérifiez votre demande : "
  }
};

export function normalizePhone(value) {
  const input = String(value).trim();
  if (!/^\+?[\d\s().-]+$/.test(input)) return null;
  const digits = input.replace(/\D/g, "");
  if (/^\d{8}$/.test(digits)) return digits;
  if (/^503\d{8}$/.test(digits)) return digits.slice(3);
  return null;
}

export function buildWhatsAppUrl({ name, usdCents, phone, lang = "en" }) {
  const normalized = normalizePhone(phone);
  if (!normalized || !Number.isSafeInteger(usdCents) || usdCents <= 0 || !name) {
    throw new Error("Invalid package request");
  }
  const c = copy[lang] || copy.en;
  const message = [
    c.start,
    c.product + ": " + name,
    c.price + ": USD $" + (usdCents / 100).toFixed(2),
    c.phone + ": +503 " + normalized,
    c.quote
  ].join("\n");
  return "https://wa.me/" + SHOP_WHATSAPP + "?text=" + encodeURIComponent(message);
}

export function setupShop() {
  const form = document.getElementById("tigo-order-form");
  if (!form) return;
  const lang = document.documentElement.lang;
  const c = copy[lang] || copy.en;
  const select = document.getElementById("tigo-product");
  const phone = document.getElementById("tigo-customer-phone");
  const review = document.getElementById("tigo-order-review");
  const summary = document.getElementById("tigo-order-summary");
  const whatsapp = document.getElementById("tigo-review-whatsapp");

  function resetReview() {
    phone.setCustomValidity("");
    review.hidden = true;
    whatsapp.removeAttribute("href");
    summary.textContent = "";
  }

  form.addEventListener("input", resetReview);
  form.addEventListener("change", resetReview);
  document.querySelectorAll("[data-tigo-product]").forEach(function (link) {
    link.addEventListener("click", function () {
      select.value = link.dataset.tigoProduct;
      resetReview();
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    phone.setCustomValidity(normalizePhone(phone.value) ? "" : c.phoneError);
    if (!form.reportValidity()) return;
    const option = select.selectedOptions[0];
    const usdCents = Number(option.dataset.usdCents);
    const name = option.dataset.name;
    try {
      whatsapp.href = buildWhatsAppUrl({ name, usdCents, phone: phone.value, lang });
    } catch {
      return;
    }
    summary.textContent = c.summary + name + " · USD $" + (usdCents / 100).toFixed(2)
      + " · +503 " + normalizePhone(phone.value);
    review.hidden = false;
    whatsapp.focus({ preventScroll: true });
  });

  const button = document.getElementById("tigo-copy-bitcoin");
  const status = document.getElementById("tigo-copy-status");
  button.addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      status.textContent = c.copied;
    } catch {
      status.textContent = c.copyError;
    }
  });
  document.getElementById("tigo-prepare-order").disabled = false;
}

if (typeof document !== "undefined") setupShop();

