"use strict";

document.documentElement.classList.add("js");

const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const navigation = document.querySelector("[data-navigation]");

// O endereço /modelo-laranja/ encaminha para a mesma página com este tema.
const pageParams = new URLSearchParams(window.location.search);
if (pageParams.get("tema") === "laranja") {
  document.body.classList.add("theme-orange");
}

const updateHeader = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
};

const closeMenu = () => {
  menuButton?.setAttribute("aria-expanded", "false");
  navigation?.classList.remove("is-open");
  document.body.classList.remove("menu-open");
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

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

// Animações de entrada respeitam a preferência de movimento reduzido.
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

// Base demonstrativa. Troque apenas os nomes abaixo quando a lista oficial chegar.
const coverageData = {
  AM: { name: "Amazonas", cities: ["Manaus"] },
  BA: { name: "Bahia", cities: ["Salvador"] },
  CE: { name: "Ceará", cities: ["Fortaleza"] },
  DF: { name: "Distrito Federal", cities: ["Brasília"] },
  GO: { name: "Goiás", cities: ["Goiânia"] },
  MG: { name: "Minas Gerais", cities: ["Belo Horizonte"] },
  MT: { name: "Mato Grosso", cities: ["Cuiabá"] },
  PE: { name: "Pernambuco", cities: ["Recife"] },
  PR: { name: "Paraná", cities: ["Curitiba"] },
  RJ: { name: "Rio de Janeiro", cities: ["Rio de Janeiro"] },
  RO: { name: "Rondônia", cities: ["Porto Velho"] },
  SP: { name: "São Paulo", cities: ["São Paulo"] }
};

const statePaths = document.querySelectorAll(".coverage-map__states [data-state]");
const stateName = document.querySelector("[data-map-state]");
const cityList = document.querySelector("[data-map-cities]");
const buttonList = document.querySelector("[data-map-buttons]");
const stateButtons = new Map();

const selectState = (stateCode) => {
  const state = coverageData[stateCode];
  if (!state || !stateName || !cityList) return;

  stateName.textContent = state.name;
  cityList.replaceChildren(...state.cities.map((city) => {
    const item = document.createElement("li");
    item.textContent = city;
    return item;
  }));

  statePaths.forEach((path) => {
    const selected = path.dataset.state === stateCode;
    path.classList.toggle("is-active", selected);
    path.setAttribute("aria-pressed", String(selected));
  });

  stateButtons.forEach((button, code) => {
    const selected = code === stateCode;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
};

statePaths.forEach((path) => {
  const stateCode = path.dataset.state;
  const state = coverageData[stateCode];
  if (!state) return;

  path.classList.add("has-coverage");
  path.setAttribute("role", "button");
  path.setAttribute("tabindex", "0");
  path.setAttribute("aria-label", `${state.name}: consultar municípios atendidos`);

  path.addEventListener("click", () => selectState(stateCode));
  path.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    selectState(stateCode);
  });
});

if (buttonList) {
  Object.keys(coverageData).sort().forEach((stateCode) => {
    const button = document.createElement("button");
    button.className = "coverage-map__state-button";
    button.type = "button";
    button.textContent = stateCode;
    button.setAttribute("aria-label", `Ver municípios de ${coverageData[stateCode].name}`);
    button.addEventListener("click", () => selectState(stateCode));
    buttonList.append(button);
    stateButtons.set(stateCode, button);
  });
}

selectState("DF");

document.querySelectorAll("[data-current-year]").forEach((item) => {
  item.textContent = String(new Date().getFullYear());
});

