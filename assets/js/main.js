// NOVART — Personalizá estos datos antes de publicar.
const NOVART_CONFIG = {
  whatsappNumber: "", // Ejemplo: 5491112345678 (sin +, espacios ni guiones)
  email: ""            // Ejemplo: contacto@tudominio.com
};

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});

nav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const contactButton = document.querySelector(".contact-button");
contactButton?.addEventListener("click", event => {
  event.preventDefault();
  const message = encodeURIComponent("¡Hola NOVART! Quiero consultar por un proyecto web.");
  if (NOVART_CONFIG.whatsappNumber.trim()) {
    window.open("https://wa.me/" + NOVART_CONFIG.whatsappNumber.trim() + "?text=" + message, "_blank", "noopener,noreferrer");
  } else if (NOVART_CONFIG.email.trim()) {
    window.location.href = "mailto:" + NOVART_CONFIG.email.trim() + "?subject=" + encodeURIComponent("Consulta sobre un proyecto web") + "&body=" + message;
  } else {
    alert("¡Gracias por tu interés! NOVART todavía está configurando sus datos de contacto. Editá whatsappNumber o email en assets/js/main.js para activar este botón.");
  }
});

const revealItems = document.querySelectorAll(".service-card, .project-card, .process-list article, .about-copy, .contact-panel");
revealItems.forEach(item => item.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}