/* ZAEROMA website interactions
   Replace the WhatsApp number and email before publishing.
   WhatsApp format: country code + number, digits only (no + or spaces).
*/
const ZAEROMA_WHATSAPP = "919920417437";
const ZAEROMA_EMAIL = "zaeroma@protonmail.com";

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
}
const whatsappUrl = message => `https://wa.me/${ZAEROMA_WHATSAPP}?text=${encodeURIComponent(message)}`;
const defaultMessage = "Hello ZAEROMA, I would like to enquire about your travel services.";
["whatsapp-direct","footer-whatsapp","floating-whatsapp"].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.href = whatsappUrl(defaultMessage);
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  }
});
["email-direct","footer-email"].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.href = `mailto:${ZAEROMA_EMAIL}?subject=${encodeURIComponent("Travel enquiry — ZAEROMA")}`;
});

function handleEnquiry(form) {
  const status = form.querySelector(".form-status") || document.getElementById("form-status");
  if (ZAEROMA_WHATSAPP.includes("X")) {
    if (status) status.textContent = "Please add your real WhatsApp number in js/script.js before using this form.";
    return;
  }
  const data = new FormData(form);
  const pairs = [];
  for (const [key, value] of data.entries()) {
    if (String(value).trim()) pairs.push(`${key.replace(/[-_]/g," ")}: ${value}`);
  }
  const pageService = form.dataset.service || "General travel";
  const message = [
    "Hello ZAEROMA, I would like to make an enquiry.",
    `Service: ${pageService}`,
    "",
    ...pairs
  ].join("\n");
  window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  if (status) status.textContent = "Your enquiry is ready in WhatsApp. Please review it and press Send.";
}
document.querySelectorAll(".enquiry-form, .service-form").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    handleEnquiry(form);
  });
});
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();


// Carry the selected holiday package into the enquiry form.
document.querySelectorAll(".package-enquire[data-destination]").forEach(link => {
  link.addEventListener("click", () => {
    const destinationField = document.querySelector('.service-form input[name="destination"]');
    const requirementsField = document.querySelector('.service-form textarea[name="requirements"]');
    if (destinationField) destinationField.value = link.dataset.destination || "";
    if (requirementsField && !requirementsField.value.trim()) requirementsField.value = "I am interested in this package. Please share the latest itinerary, availability and final price.";
  });
});
