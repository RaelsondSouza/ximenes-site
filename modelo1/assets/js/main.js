"use strict";

document.documentElement.classList.add("js");

// A segunda proposta usa a mesma base de conteúdo para facilitar a manutenção.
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

// Relação oficial de municípios atendidos, organizada por estado.
const coverageByState = {
  AM: { name: "Amazonas", cities: ["Benjamin Constant", "Fonte Boa", "Santo Antônio do Içá", "Tabatinga", "Tefé"] },
  BA: { name: "Bahia", cities: ["Baianópolis", "Canápolis", "Santa Maria da Vitória", "Santana"] },
  CE: { name: "Ceará", cities: ["Aracati", "Beberibe", "Cascavel", "Fortaleza", "Fortim", "Icapuí", "Itaiçaba", "Palhano"] },
  ES: { name: "Espírito Santo", cities: ["Conceição da Barra", "Jaguaré", "Nova Venécia", "Pedro Canário", "São Gabriel da Palha", "São Mateus", "Vila Valério"] },
  GO: { name: "Goiás", cities: ["Goianésia", "Jaraguá", "Santa Isabel", "Santa Rita do Novo Destino", "Trombas", "Vila Propício"] },
  MA: { name: "Maranhão", cities: ["Nova Olinda do Maranhão", "Pio XII", "Zé Doca"] },
  MT: { name: "Mato Grosso", cities: ["Água Boa", "Campinápolis", "Campos de Júlio", "Canarana", "Confresa", "Conquista D'Oeste", "Cuiabá", "Lucas do Rio Verde", "Nova Lacerda", "Nova Monte Verde", "Nova Mutum", "Novo São Joaquim", "Pontes e Lacerda", "Porto Alegre do Norte", "Rondolândia", "Rondonópolis"] },
  MG: { name: "Minas Gerais", cities: ["Belo Horizonte", "Capelinha", "Capitão Andrade", "Carlos Chagas", "Coroaci", "Divinolândia de Minas", "Gonzaga", "Governador Valadares", "Guanhães", "Ipanema", "Itabira", "Itabirito", "Itambacuri", "Itanhomi", "Jampruca", "João Monlevade", "Mariana", "Martinho Campos", "Nacip Raydan", "Ouro Preto", "Peçanha", "Poços de Caldas", "Pompéu", "Ribeirão das Neves", "Sabará", "Santa Efigênia de Minas", "Santa Luzia", "São Geraldo do Baixio", "São João Evangelista", "São José do Divino", "Sardoá", "Tarumirim", "Teófilo Otoni", "Tumiritinga", "Uberaba", "Uberlândia", "Virginópolis", "Virgolândia"] },
  PA: { name: "Pará", cities: ["Ananindeua", "Barcarena", "Belém", "Canaã dos Carajás", "Concórdia do Pará", "Curionópolis", "Eldorado dos Carajás", "Goianésia do Pará", "Jacundá", "Marabá", "Parauapebas", "Tailândia", "Tucuruí", "Ulianópolis"] },
  PB: { name: "Paraíba", cities: ["Campina Grande"] },
  PR: { name: "Paraná", cities: ["Bocaiuva do Sul", "Campina Grande do Sul", "Curitiba", "Francisco Alves", "Iporã", "Maringá", "Pérola", "São José dos Pinhais", "Xambrê"] },
  PI: { name: "Piauí", cities: ["Assunção do Piauí", "Bom Jesus", "Cristino Castro", "Currais", "Gilbués", "Monte Alegre do Piauí", "Redenção do Gurguéia"] },
  RJ: { name: "Rio de Janeiro", cities: ["Itaguaí", "Niterói", "Rio de Janeiro", "São Gonçalo"] },
  RS: { name: "Rio Grande do Sul", cities: ["Santa Maria"] },
  RO: { name: "Rondônia", cities: ["Alta Floresta D'Oeste", "Alto Paraíso", "Ariquemes", "Cacaulândia", "Cacoal", "Candeias do Jamari", "Cujubim", "Espigão D'Oeste", "Guajará-Mirim", "Itapuã do Oeste", "Jaru", "Ji-Paraná", "Ministro Andreazza", "Ouro Preto do Oeste", "Porto Velho", "Presidente Médici", "Rio Crespo", "Rolim de Moura", "Santa Luzia D'Oeste", "São Miguel do Guaporé", "Teixeirópolis", "Vilhena"] },
  SP: { name: "São Paulo", cities: ["Artur Nogueira", "Barueri", "Bebedouro", "Campinas", "Conchal", "Engenheiro Coelho", "Guarulhos", "Jaboticabal", "Mogi Guaçu", "Mogi Mirim", "Pitangueiras", "São José do Rio Preto", "São Paulo", "Sorocaba", "Taiaçu", "Taiúva", "Taquaral", "Taubaté"] }
};

const statePaths = document.querySelectorAll(".coverage-map__states [data-state]");
const stateTitle = document.querySelector("[data-map-state]");
const cityList = document.querySelector("[data-map-cities]");
const stateDotsLayer = document.querySelector(".coverage-map__state-dots");
const svgNamespace = "http://www.w3.org/2000/svg";

// Centros internos calculados a partir do contorno de cada estado no SVG.
const stateDotCenters = {
  AC: [83.2, 196.9],
  AL: [444, 208.8],
  AM: [148, 148.6],
  AP: [281.3, 88.3],
  BA: [389, 238.2],
  CE: [411, 158.6],
  DF: [325.2, 273.8],
  ES: [402.8, 312.4],
  GO: [306, 276.6],
  MA: [351.4, 158.6],
  MG: [357.9, 302.7],
  MS: [251.2, 322.8],
  MT: [239.9, 243.3],
  PA: [269.7, 146.8],
  PB: [448, 181.3],
  PE: [409.7, 190.7],
  PI: [376.9, 185.5],
  PR: [285.1, 369.2],
  RJ: [380.7, 345],
  RN: [442.5, 165.9],
  RO: [167.1, 221.3],
  RR: [182.4, 81.4],
  RS: [267.1, 423.7],
  SC: [297.1, 397.3],
  SE: [435, 217.8],
  SP: [315.2, 343.6],
  TO: [319.4, 213.2]
};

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

  if (stateDotsLayer) {
    const [cx, cy] = stateDotCenters[stateCode];
    const dot = document.createElementNS(svgNamespace, "circle");
    dot.classList.add("coverage-map__state-dot");
    dot.setAttribute("data-state-dot", stateCode);
    dot.setAttribute("cx", String(cx));
    dot.setAttribute("cy", String(cy));
    dot.setAttribute("r", stateCode === "DF" ? "3.2" : "4.6");
    stateDotsLayer.append(dot);
  }

  path.addEventListener("click", (event) => {
    selectState(stateCode);

    // O clique com mouse/toque não deve manter o retângulo de foco do SVG.
    // A navegação por teclado continua preservando o foco visível no estado.
    if (event.detail > 0) path.blur();
  });
  path.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    selectState(stateCode);
  });
});

selectState("AM");

// Demonstração do formulário: valida os campos sem transmitir ou armazenar dados.
const demoForm = document.querySelector("[data-demo-form]");

demoForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!demoForm.reportValidity()) return;

  const status = demoForm.querySelector("[data-demo-form-status]");
  if (status) {
    status.textContent = "Demonstração concluída. O envio será ativado na hospedagem definitiva.";
  }
});

document.querySelectorAll("[data-current-year]").forEach((item) => {
  item.textContent = String(new Date().getFullYear());
});
