(function () {
  const vehicleButtons = document.querySelectorAll("[data-vehicle]");
  const priceNodes = document.querySelectorAll("[data-price-coupe]");
  const livePrices = document.querySelectorAll("[data-live-price]");

  function setVehicle(vehicle) {
    vehicleButtons.forEach(function (btn) {
      const active = btn.getAttribute("data-vehicle") === vehicle;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    priceNodes.forEach(function (node) {
      const value = node.getAttribute("data-price-" + vehicle);
      if (value) node.textContent = value;
    });

    livePrices.forEach(function (node) {
      const value = node.getAttribute("data-price-" + vehicle);
      if (value) node.textContent = value;
    });

    document.querySelectorAll("[data-vehicle-label]").forEach(function (node) {
      node.textContent = vehicle.toUpperCase();
    });
  }

  vehicleButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setVehicle(btn.getAttribute("data-vehicle"));
    });
  });

  const toggle = document.querySelector(".nav-toggle");
  const mobileNav = document.querySelector(".mobile-nav");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      const open = mobileNav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const lightbox = document.querySelector(".lightbox");
  const lightboxImg = lightbox && lightbox.querySelector("img");
  const lightboxCaption = lightbox && lightbox.querySelector("p");
  const closeBtn = lightbox && lightbox.querySelector(".lightbox-close");

  function openLightbox(src, alt, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    if (lightboxCaption) lightboxCaption.textContent = caption;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".gallery-item").forEach(function (item) {
    item.addEventListener("click", function () {
      const img = item.querySelector("img");
      openLightbox(
        item.getAttribute("data-full") || (img && img.currentSrc) || (img && img.src),
        img ? img.alt : "",
        item.getAttribute("data-caption") || ""
      );
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeLightbox();
  });

  setVehicle("coupe");
})();
