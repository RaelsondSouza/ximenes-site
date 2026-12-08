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

// Zoom e deslocamento do mapa: botões, scroll do mouse, teclado e gesto de pinça.
const mapViewport = document.querySelector("[data-map-viewport]");
const mapStage = document.querySelector("[data-map-stage]");
const zoomInButton = document.querySelector("[data-map-zoom-in]");
const zoomOutButton = document.querySelector("[data-map-zoom-out]");
const zoomResetButton = document.querySelector("[data-map-zoom-reset]");
const zoomLabel = document.querySelector("[data-map-zoom-label]");

if (mapViewport && mapStage && zoomInButton && zoomOutButton && zoomResetButton && zoomLabel) {
  const minimumZoom = 1;
  const maximumZoom = 3;
  const zoomStep = 0.25;
  const pointers = new Map();

  let zoom = minimumZoom;
  let offsetX = 0;
  let offsetY = 0;
  let dragStart = null;
  let pinchStart = null;

  const clamp = (value, minimum, maximum) => Math.min(maximum, Math.max(minimum, value));

  const clampOffsets = () => {
    const bounds = mapViewport.getBoundingClientRect();
    const maximumX = Math.max(0, (bounds.width * (zoom - 1)) / 2);
    const maximumY = Math.max(0, (bounds.height * (zoom - 1)) / 2);
    offsetX = clamp(offsetX, -maximumX, maximumX);
    offsetY = clamp(offsetY, -maximumY, maximumY);
  };

  const renderZoom = () => {
    clampOffsets();
    mapStage.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0) scale(${zoom})`;
    zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
    zoomOutButton.disabled = zoom <= minimumZoom;
    zoomInButton.disabled = zoom >= maximumZoom;
    zoomResetButton.disabled = zoom <= minimumZoom && offsetX === 0 && offsetY === 0;
    mapViewport.classList.toggle("is-zoomed", zoom > minimumZoom);
  };

  const setZoom = (requestedZoom, focalPoint = null) => {
    const nextZoom = clamp(requestedZoom, minimumZoom, maximumZoom);
    if (nextZoom === zoom) return;

    if (focalPoint) {
      const bounds = mapViewport.getBoundingClientRect();
      const pointX = focalPoint.x - bounds.left - (bounds.width / 2);
      const pointY = focalPoint.y - bounds.top - (bounds.height / 2);
      const ratio = nextZoom / zoom;
      offsetX = pointX - ((pointX - offsetX) * ratio);
      offsetY = pointY - ((pointY - offsetY) * ratio);
    }

    zoom = nextZoom;
    if (zoom === minimumZoom) {
      offsetX = 0;
      offsetY = 0;
    }
    renderZoom();
  };

  const resetZoom = () => {
    zoom = minimumZoom;
    offsetX = 0;
    offsetY = 0;
    renderZoom();
  };

  zoomInButton.addEventListener("click", () => setZoom(zoom + zoomStep));
  zoomOutButton.addEventListener("click", () => setZoom(zoom - zoomStep));
  zoomResetButton.addEventListener("click", resetZoom);

  mapViewport.addEventListener("wheel", (event) => {
    const direction = event.deltaY < 0 ? zoomStep : -zoomStep;
    if ((direction < 0 && zoom <= minimumZoom) || (direction > 0 && zoom >= maximumZoom)) return;
    event.preventDefault();
    setZoom(zoom + direction, { x: event.clientX, y: event.clientY });
  }, { passive: false });

  mapViewport.addEventListener("dblclick", (event) => {
    if (event.target.closest(".coverage-map__zoom")) return;
    setZoom(zoom + 0.5, { x: event.clientX, y: event.clientY });
  });

  mapViewport.addEventListener("keydown", (event) => {
    if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      setZoom(zoom + zoomStep);
    } else if (event.key === "-") {
      event.preventDefault();
      setZoom(zoom - zoomStep);
    } else if (event.key === "0" || event.key === "Escape") {
      event.preventDefault();
      resetZoom();
    }
  });

  mapViewport.addEventListener("pointerdown", (event) => {
    if (event.target.closest(".coverage-map__zoom")) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    mapViewport.setPointerCapture(event.pointerId);

    if (pointers.size === 1) {
      dragStart = { x: event.clientX, y: event.clientY, offsetX, offsetY };
    } else if (pointers.size === 2) {
      const [first, second] = [...pointers.values()];
      pinchStart = {
        distance: Math.hypot(second.x - first.x, second.y - first.y),
        zoom
      };
      dragStart = null;
    }
  });

  mapViewport.addEventListener("pointermove", (event) => {
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.size === 2 && pinchStart) {
      const [first, second] = [...pointers.values()];
      const distance = Math.hypot(second.x - first.x, second.y - first.y);
      const center = { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 };
      setZoom(pinchStart.zoom * (distance / pinchStart.distance), center);
      return;
    }

    if (pointers.size === 1 && dragStart && zoom > minimumZoom) {
      offsetX = dragStart.offsetX + (event.clientX - dragStart.x);
      offsetY = dragStart.offsetY + (event.clientY - dragStart.y);
      mapViewport.classList.add("is-dragging");
      renderZoom();
    }
  });

  const releasePointer = (event) => {
    pointers.delete(event.pointerId);
    mapViewport.classList.remove("is-dragging");
    pinchStart = null;

    if (pointers.size === 1) {
      const [remaining] = pointers.values();
      dragStart = { x: remaining.x, y: remaining.y, offsetX, offsetY };
    } else {
      dragStart = null;
    }
  };

  mapViewport.addEventListener("pointerup", releasePointer);
  mapViewport.addEventListener("pointercancel", releasePointer);
  window.addEventListener("resize", renderZoom, { passive: true });

  renderZoom();
}

document.querySelectorAll("[data-current-year]").forEach((item) => {
  item.textContent = String(new Date().getFullYear());
});

