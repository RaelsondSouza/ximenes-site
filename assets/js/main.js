"use strict";

document.documentElement.classList.add("js");

const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const navigation = document.querySelector("[data-navigation]");
const contactForm = document.querySelector("[data-contact-form]");
const formStatus = document.querySelector("[data-form-status]");

// Mant�m o cabe�alho leg�vel durante a rolagem.
const updateHeader = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

// Menu acess�vel para tablets e celulares.
const closeMenu = () => {
  menuButton?.setAttribute("aria-expanded", "false");
  navigation?.classList.remove("is-open");
  document.body.classList.remove("menu-open");
};

menuButton?.addEventListener("click", () => {
  const willOpen = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(willOpen));
  navigation?.classList.toggle("is-open", willOpen);
  document.body.classList.toggle("menu-open", willOpen);
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// Entrada suave dos elementos. Sem anima��o quando o usu�rio reduz movimento.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealItems = document.querySelectorAll("[data-reveal]");

revealItems.forEach((item) => {
  const delay = Number(item.dataset.delay || 0);
  item.style.setProperty("--reveal-delay", `${Math.min(delay, 300)}ms`);
});

if (reducedMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -10%", threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
}

// O contorno pontilhado reutiliza a silhueta do Brasil com uma leve expans�o.
const mapCountry = document.querySelector(".coverage-map__country");
const mapOrbit = document.querySelector(".coverage-map__orbit");

if (mapCountry && mapOrbit) {
  mapOrbit.setAttribute("d", mapCountry.getAttribute("d") || "");
}

// O formul�rio n�o armazena dados: ele apenas prepara uma conversa no WhatsApp.
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const data = new FormData(contactForm);
  const fields = {
    nome: String(data.get("nome") || "").trim().slice(0, 80),
    empresa: String(data.get("empresa") || "").trim().slice(0, 100),
    contato: String(data.get("contato") || "").trim().slice(0, 120),
    servico: String(data.get("servico") || "").trim().slice(0, 100)
  };

  const message = [
    "Ol�! Gostaria de falar com a Ximenes.",
    "",
    `Nome: ${fields.nome}`,
    `Empresa: ${fields.empresa || "N�o informada"}`,
    `Contato: ${fields.contato}`,
    `Interesse: ${fields.servico}`
  ].join("\n");

  const whatsappUrl = `https://wa.me/5561981590757?text=${encodeURIComponent(message)}`;
  formStatus.textContent = "Abrindo uma conversa segura no WhatsApp.";
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

document.querySelectorAll("[data-current-year]").forEach((item) => {
  item.textContent = String(new Date().getFullYear());
});
