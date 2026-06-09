(function () {
  const { eyebrow, title, subtitle, heroImage, intro, places } = tripData;

  document.getElementById("hero-eyebrow").textContent = eyebrow;
  document.getElementById("hero-title").textContent = title;
  document.getElementById("hero-subtitle").textContent = subtitle;
  document.getElementById("intro-text").textContent = intro;
  document.querySelector(".hero").style.backgroundImage = `url('${heroImage}')`;

  const panel = document.getElementById("story-panel");
  const backdrop = document.getElementById("story-backdrop");
  const closeBtn = document.getElementById("story-close");
  const gallery = document.getElementById("story-gallery");
  const meta = document.getElementById("story-meta");
  const storyTitle = document.getElementById("story-title");
  const storyBody = document.getElementById("story-body");
  const placesList = document.getElementById("places-list");

  let activePlaceId = null;
  let activeSlide = 0;

  function openStory(place) {
    activePlaceId = place.id;
    activeSlide = 0;

    meta.textContent = `${place.country} · ${place.date}`;
    storyTitle.textContent = place.name;

    storyBody.innerHTML = place.story.map((p) => `<p>${p}</p>`).join("");

    gallery.innerHTML = `
      <div class="gallery">
        <div class="gallery__track" id="gallery-track">
          ${place.images
            .map(
              (img, i) => `
            <figure class="gallery__slide${i === 0 ? " gallery__slide--active" : ""}">
              <img src="${img.src}" alt="${img.caption}" loading="lazy" />
              <figcaption>${img.caption}</figcaption>
            </figure>`
            )
            .join("")}
        </div>
        ${
          place.images.length > 1
            ? `
          <button class="gallery__nav gallery__nav--prev" id="gallery-prev" aria-label="Previous photo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button class="gallery__nav gallery__nav--next" id="gallery-next" aria-label="Next photo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
          </button>
          <div class="gallery__dots" id="gallery-dots">
            ${place.images.map((_, i) => `<button class="gallery__dot${i === 0 ? " gallery__dot--active" : ""}" data-index="${i}" aria-label="Photo ${i + 1}"></button>`).join("")}
          </div>`
            : ""
        }
      </div>`;

    if (place.images.length > 1) {
      document.getElementById("gallery-prev").addEventListener("click", () => goSlide(-1, place.images.length));
      document.getElementById("gallery-next").addEventListener("click", () => goSlide(1, place.images.length));
      document.querySelectorAll(".gallery__dot").forEach((dot) => {
        dot.addEventListener("click", () => setSlide(Number(dot.dataset.index), place.images.length));
      });
    }

    panel.classList.add("story-panel--open");
    panel.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    document.querySelectorAll(".place-card").forEach((card) => {
      card.classList.toggle("place-card--active", card.dataset.id === place.id);
    });
    document.querySelectorAll(".map-pin").forEach((pin) => {
      pin.classList.toggle("map-pin--active", pin.dataset.id === place.id);
    });
  }

  function closeStory() {
    panel.classList.remove("story-panel--open");
    panel.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    activePlaceId = null;

    document.querySelectorAll(".place-card--active").forEach((el) => el.classList.remove("place-card--active"));
    document.querySelectorAll(".map-pin--active").forEach((el) => el.classList.remove("map-pin--active"));
  }

  function setSlide(index, total) {
    activeSlide = ((index % total) + total) % total;
    updateGallery(total);
  }

  function goSlide(dir, total) {
    setSlide(activeSlide + dir, total);
  }

  function updateGallery(total) {
    document.querySelectorAll(".gallery__slide").forEach((slide, i) => {
      slide.classList.toggle("gallery__slide--active", i === activeSlide);
    });
    document.querySelectorAll(".gallery__dot").forEach((dot, i) => {
      dot.classList.toggle("gallery__dot--active", i === activeSlide);
    });
  }

  closeBtn.addEventListener("click", closeStory);
  backdrop.addEventListener("click", closeStory);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel.classList.contains("story-panel--open")) closeStory();
  });

  places.forEach((place, index) => {
    const card = document.createElement("button");
    card.className = "place-card";
    card.dataset.id = place.id;
    card.innerHTML = `
      <span class="place-card__number">${String(index + 1).padStart(2, "0")}</span>
      <span class="place-card__info">
        <span class="place-card__name">${place.name}</span>
        <span class="place-card__country">${place.country} · ${place.date}</span>
      </span>
      <span class="place-card__thumb" style="background-image: url('${place.images[0].src}')"></span>
    `;
    card.addEventListener("click", () => openStory(place));
    placesList.appendChild(card);
  });

  const map = L.map("map", { scrollWheelZoom: false }).setView([46.5, 8.0], 5);

  L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: "abcd",
    maxZoom: 19,
  }).addTo(map);

  const bounds = L.latLngBounds(places.map((p) => [p.lat, p.lng]));
  map.fitBounds(bounds, { padding: [60, 60] });

  const pathCoords = places.map((p) => [p.lat, p.lng]);
  L.polyline(pathCoords, {
    color: "#c4704a",
    weight: 2,
    opacity: 0.6,
    dashArray: "8 8",
  }).addTo(map);

  const pinIcon = L.divIcon({
    className: "",
    html: `<div class="map-pin" data-id=""><span class="map-pin__dot"></span><span class="map-pin__label"></span></div>`,
    iconSize: [1, 1],
    iconAnchor: [0, 0],
  });

  places.forEach((place, index) => {
    const marker = L.marker([place.lat, place.lng], {
      icon: L.divIcon({
        className: "",
        html: `
          <button class="map-pin" data-id="${place.id}" aria-label="Open story: ${place.name}">
            <span class="map-pin__number">${index + 1}</span>
            <span class="map-pin__label">${place.name}</span>
          </button>`,
        iconSize: [1, 1],
        iconAnchor: [16, 40],
      }),
    }).addTo(map);

    marker.on("click", () => openStory(place));
  });

  map.on("click", () => map.scrollWheelZoom.enable());
  map.on("mouseout", () => map.scrollWheelZoom.disable());
})();
