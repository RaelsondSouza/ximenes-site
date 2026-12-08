"use strict";

document.documentElement.classList.add("js");

// A segunda proposta usa a mesma base de conte�do para facilitar a manuten��o.
const selectedTheme = new URLSearchParams(window.location.search).get("tema");
if (selectedTheme === "editorial") {
  document.body.classList.add("theme-editorial");
}

const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const navigation = document.querySelector("[data-navigation]");

const updateHeader = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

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

// Entradas mais lentas para que cada bloco tenha tempo de leitura.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealItems = document.querySelectorAll("[data-reveal]");

revealItems.forEach((item) => {
  const delay = Number(item.dataset.delay || 0);
  item.style.setProperty("--reveal-delay", `${Math.min(delay, 600)}ms`);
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
  }, { rootMargin: "0px 0px -8%", threshold: 0.16 });

  revealItems.forEach((item) => observer.observe(item));
}

const mapCountry = document.querySelector(".coverage-map__country");
const mapOrbit = document.querySelector(".coverage-map__orbit");

if (mapCountry && mapOrbit) {
  mapOrbit.setAttribute("d", mapCountry.getAttribute("d") || "");
}

// Troque somente as cidades abaixo quando a rela��o oficial chegar.
const coverageByState = {
  AM: { name: "Amazonas", cities: ["Manaus"] },
  BA: { name: "Bahia", cities: ["Salvador"] },
  CE: { name: "Cear�", cities: ["Fortaleza"] },
  DF: { name: "Distrito Federal", cities: ["Bras�lia"] },
  GO: { name: "Goi�s", cities: ["Goi�nia"] },
  MG: { name: "Minas Gerais", cities: ["Belo Horizonte"] },
  MT: { name: "Mato Grosso", cities: ["Cuiab�"] },
  PE: { name: "Pernambuco", cities: ["Recife"] },
  PR: { name: "Paran�", cities: ["Curitiba"] },
  RJ: { name: "Rio de Janeiro", cities: ["Rio de Janeiro"] },
  RO: { name: "Rond�nia", cities: ["Porto Velho"] },
  SP: { name: "S�o Paulo", cities: ["S�o Paulo"] }
};

const statePaths = document.querySelectorAll(".coverage-map__states [data-state]");
const stateTitle = document.querySelector("[data-map-state]");
const cityList = document.querySelector("[data-map-cities]");

const selectState = (stateCode) => {
  const coverage = coverageByState[stateCode];
  if (!coverage || !stateTitle || !cityList) return;

  statePaths.forEach((path) => {
    const selected = path.dataset.state === stateCode;
    path.classList.toggle("is-active", selected);
    path.setAttribute("aria-pressed", String(selected));
  });

  stateTitle.textContent = coverage.name;
  cityList.replaceChildren(...coverage.cities.map((city) => {
    const item = document.createElement("li");
    item.textContent = city;
    return item;
  }));
};

statePaths.forEach((path) => {
  const stateCode = path.dataset.state || "";
  const coverage = coverageByState[stateCode];

  if (!coverage) {
    path.setAttribute("aria-hidden", "true");
    return;
  }

  path.classList.add("has-coverage");
  path.setAttribute("role", "button");
  path.setAttribute("tabindex", "0");
  path.setAttribute("aria-label", `${coverage.name}: ver cidades atendidas`);
  path.setAttribute("aria-pressed", "false");

  path.addEventListener("click", () => selectState(stateCode));
  path.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    selectState(stateCode);
  });
});

selectState("DF");

document.querySelectorAll("[data-current-year]").forEach((item) => {
  item.textContent = String(new Date().getFullYear());
});

