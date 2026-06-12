(function () {
  const { eyebrow, title, subtitle, heroImage, intro, countries, annexes } = tripData;

  document.getElementById("hero-eyebrow").textContent = eyebrow;
  document.getElementById("hero-title").textContent = title;
  document.getElementById("hero-subtitle").textContent = subtitle;
  document.getElementById("intro-text").textContent = intro;
  document.querySelector(".hero").style.backgroundImage = `url('${encodeURI(heroImage)}')`;

  const annexPanel = document.getElementById("annex-panel");
  const placesList = document.getElementById("places-list");
  const mapBack = document.getElementById("map-back");
  const mapBreadcrumb = document.getElementById("map-breadcrumb");
  const mapHint = document.getElementById("map-hint");

  let mapLevel = "asia";
  let activeCountry = null;
  let activeCity = null;
  let activeSlide = 0;
  let markers = [];
  let flightLayers = [];

  const map = L.map("map", { scrollWheelZoom: false }).setView([15, 115], 4);

  L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
    attribution: '&copy; OpenStreetMap &copy; CARTO',
    subdomains: "abcd",
    maxZoom: 19,
  }).addTo(map);

  map.on("click", () => map.scrollWheelZoom.enable());
  map.on("mouseout", () => map.scrollWheelZoom.disable());

  function esc(str) {
    const d = document.createElement("div");
    d.textContent = str;
    return d.innerHTML;
  }

  const flightPathsData = [
    {
      from: [48.8566, 2.3522], // Paris
      to: [24.8138, 120.9675], // Hsinchu
      offsetLat: 15,
      offsetLng: -5,
      label: "Vol aller : Paris ➔ Taïwan (20 Fév 2025)"
    },
    {
      from: [24.8138, 120.9675], // Hsinchu
      to: [12.005, 120.204], // Coron
      offsetLat: 0,
      offsetLng: 2.5,
      label: "Vol aller : Taïwan ➔ Philippines (28 Mars 2025)"
    },
    {
      from: [12.005, 120.204], // Coron
      to: [24.8138, 120.9675], // Hsinchu
      offsetLat: 0,
      offsetLng: -2.5,
      label: "Vol retour : Philippines ➔ Taïwan (8 Avr 2025)"
    }
  ];

  function getBezierPoints(p1, p2, offsetLat, offsetLng, pointsCount = 40) {
    const lat1 = p1[0], lng1 = p1[1];
    const lat2 = p2[0], lng2 = p2[1];
    const midLat = (lat1 + lat2) / 2;
    const midLng = (lng1 + lng2) / 2;
    const cLat = midLat + offsetLat;
    const cLng = midLng + offsetLng;
    
    const points = [];
    for (let i = 0; i <= pointsCount; i++) {
      const t = i / pointsCount;
      const lat = (1 - t) * (1 - t) * lat1 + 2 * (1 - t) * t * cLat + t * t * lat2;
      const lng = (1 - t) * (1 - t) * lng1 + 2 * (1 - t) * t * cLng + t * t * lng2;
      points.push([lat, lng]);
    }
    return points;
  }

  function getMercatorAngle(pA, pB) {
    const lat1 = pA[0] * Math.PI / 180;
    const lng1 = pA[1] * Math.PI / 180;
    const lat2 = pB[0] * Math.PI / 180;
    const lng2 = pB[1] * Math.PI / 180;
    
    const x1 = lng1;
    const y1 = Math.log(Math.tan(Math.PI / 4 + lat1 / 2));
    const x2 = lng2;
    const y2 = Math.log(Math.tan(Math.PI / 4 + lat2 / 2));
    
    return Math.atan2(y1 - y2, x2 - x1) * (180 / Math.PI);
  }

  function clearFlightPaths() {
    flightLayers.forEach((layer) => map.removeLayer(layer));
    flightLayers = [];
  }

  function drawFlights() {
    clearFlightPaths();
    
    flightPathsData.forEach((flight) => {
      const points = getBezierPoints(flight.from, flight.to, flight.offsetLat, flight.offsetLng);
      
      const polyline = L.polyline(points, {
        className: "flight-path",
        interactive: true
      }).addTo(map);
      
      polyline.bindTooltip(flight.label, { sticky: true });
      flightLayers.push(polyline);
      
      const midIndex = Math.floor(points.length / 2);
      const midPoint = points[midIndex];
      const nextPoint = points[midIndex + 1];
      const angle = getMercatorAngle(midPoint, nextPoint);
      
      const airplaneIcon = L.divIcon({
        className: "flight-airplane-marker",
        html: `<div class="flight-airplane-wrapper" style="transform: rotate(${angle}deg);" title="${esc(flight.label)}">
          <div class="flight-airplane">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--color-accent)">
              <path d="M21,16V14L13,9V3.5A1.5,1.5 0 0,0 11.5,2A1.5,1.5 0 0,0 10,3.5V9L2,14V16L10,13.5V19L8,20.5V22L11.5,21L15,22V20.5L13,19V13.5L21,16Z" transform="rotate(90 12 12)" />
            </svg>
          </div>
        </div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10]
      });
      
      const marker = L.marker(midPoint, { icon: airplaneIcon, interactive: true }).addTo(map);
      marker.bindTooltip(flight.label, { sticky: true });
      flightLayers.push(marker);
    });
  }

  function clearMarkers() {
    markers.forEach((m) => map.removeLayer(m));
    markers = [];
    clearFlightPaths();
  }

  function addPin(lat, lng, label, onClick, extraClass = "") {
    const marker = L.marker([lat, lng], {
      icon: L.divIcon({
        className: "map-pin-container",
        html: `<button class="map-pin ${extraClass}" aria-label="${esc(label)}">
          <span class="map-pin__dot"></span>
          <span class="map-pin__label">${esc(label)}</span>
        </button>`,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      }),
    }).addTo(map);
    marker.on("click", onClick);
    markers.push(marker);
  }

  function buildGallery(images) {
    if (!images.length) return `<p class="empty-state">Photos à venir…</p>`;
    return `
      <div class="gallery">
        <div class="gallery__track">
          ${images.map((img, i) => `
            <figure class="gallery__slide${i === 0 ? " gallery__slide--active" : ""}">
              <img src="${encodeURI(img.src)}" alt="${esc(img.caption)}" loading="lazy" />
              <figcaption>${esc(img.caption)}</figcaption>
            </figure>`).join("")}
        </div>
        ${images.length > 1 ? `
          <button class="gallery__nav gallery__nav--prev" data-dir="-1" aria-label="Photo précédente" type="button">‹</button>
          <button class="gallery__nav gallery__nav--next" data-dir="1" aria-label="Photo suivante" type="button">›</button>
          <div class="gallery__dots">
            ${images.map((_, i) => `<button class="gallery__dot${i === 0 ? " gallery__dot--active" : ""}" data-index="${i}" type="button"></button>`).join("")}
          </div>` : ""}
      </div>`;
  }

  function wireGallery(container, total) {
    let slideIndex = 0;
    container.querySelectorAll("[data-dir]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        slideIndex = (slideIndex + Number(btn.dataset.dir) + total) % total;
        updateSlides(container, slideIndex);
      });
    });
    container.querySelectorAll(".gallery__dot").forEach((dot) => {
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        slideIndex = Number(dot.dataset.index);
        updateSlides(container, slideIndex);
      });
    });
  }

  function updateSlides(container, index) {
    container.querySelectorAll(".gallery__slide").forEach((s, i) => s.classList.toggle("gallery__slide--active", i === index));
    container.querySelectorAll(".gallery__dot").forEach((d, i) => d.classList.toggle("gallery__dot--active", i === index));
  }

  function renderSidebar() {
    placesList.innerHTML = "";

    countries.forEach((country) => {
      const countryEl = document.createElement("div");
      countryEl.className = "accordion-country";
      countryEl.dataset.countryId = country.id;

      const headerBtn = document.createElement("button");
      headerBtn.className = "accordion-country__header";
      headerBtn.type = "button";
      headerBtn.innerHTML = `
        <span class="accordion-country__title-group">
          <span class="accordion-country__name">${esc(country.name)}</span>
          <span class="accordion-country__meta">${esc(country.date)} · ${country.cities.length} destination${country.cities.length > 1 ? "s" : ""}</span>
        </span>
        <span class="accordion-country__chevron">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </span>
      `;

      const contentEl = document.createElement("div");
      contentEl.className = "accordion-country__content";

      country.cities.forEach((city) => {
        const cityEl = document.createElement("div");
        cityEl.className = "accordion-city";
        cityEl.dataset.cityId = city.id;

        const cityThumb = city.images[0]?.src || heroImage;

        const cityHeader = document.createElement("button");
        cityHeader.className = "accordion-city__header";
        cityHeader.type = "button";
        cityHeader.innerHTML = `
          <span class="accordion-city__thumb" style="background-image:url('${encodeURI(cityThumb)}')"></span>
          <span class="accordion-city__title-group">
            <span class="accordion-city__name">${esc(city.name)}</span>
            <span class="accordion-city__date">${esc(city.date)}</span>
          </span>
          <span class="accordion-city__chevron">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </span>
        `;

        const cityContent = document.createElement("div");
        cityContent.className = "accordion-city__content";

        let galleryHtml = buildGallery(city.images);
        
        let artisticHtml = "";
        if (city.artistic && city.artistic.text) {
          const paintingsHtml = city.artistic.paintings?.length
            ? city.artistic.paintings.map((p) => `<img src="${encodeURI(p.src)}" alt="${esc(p.caption || "")}" class="painting" loading="lazy" />`).join("")
            : "";
          artisticHtml = `
            <div class="accordion-city__artistic">
              <h4>Carnet artistique</h4>
              <p class="artistic-text">${esc(city.artistic.text)}</p>
              <div class="paintings">${paintingsHtml}</div>
            </div>
          `;
        }

        cityContent.innerHTML = `
          <div class="accordion-city__details">
            <div class="accordion-city__history">
              <h4>Histoire</h4>
              <p>${esc(city.history)}</p>
            </div>
            <div class="accordion-city__feelings">
              <h4>Mon récit & ressentis</h4>
              <p>${esc(city.feelings)}</p>
            </div>
            <div class="accordion-city__gallery-wrapper">
              ${galleryHtml}
            </div>
            ${artisticHtml}
          </div>
        `;

        wireGallery(cityContent, city.images.length);

        cityHeader.addEventListener("click", (e) => {
          e.stopPropagation();
          toggleCityAccordion(country, city, cityEl);
        });

        cityEl.appendChild(cityHeader);
        cityEl.appendChild(cityContent);
        contentEl.appendChild(cityEl);
      });

      headerBtn.addEventListener("click", () => {
        toggleCountryAccordion(country, countryEl);
      });

      countryEl.appendChild(headerBtn);
      countryEl.appendChild(contentEl);
      placesList.appendChild(countryEl);
    });
  }

  function showAsia() {
    mapLevel = "asia";
    activeCountry = null;
    activeCity = null;
    mapBack.classList.add("hidden");
    mapBreadcrumb.textContent = "Asie";
    mapHint.textContent = "Cliquez sur un pays pour zoomer, puis sur une de ses destinations";

    // Close all country and city accordions in UI
    document.querySelectorAll(".accordion-country").forEach((el) => {
      el.classList.remove("accordion-country--open");
    });
    document.querySelectorAll(".accordion-city").forEach((el) => {
      el.classList.remove("accordion-city--open");
    });

    clearMarkers();
    countries.forEach((country) => {
      addPin(country.lat, country.lng, country.name, () => expandCountry(country), "map-pin--country");
    });

    drawFlights();

    map.fitBounds(L.latLngBounds(countries.flatMap((c) => c.bounds)), { padding: [50, 50] });
  }

  function expandCountry(country) {
    mapLevel = "country";
    activeCountry = country;
    activeCity = null;
    mapBack.classList.remove("hidden");
    mapBreadcrumb.textContent = `Asie › ${country.name}`;
    mapHint.textContent = `Explorez les destinations de ${country.name}`;

    // Open this country, close others in UI
    document.querySelectorAll(".accordion-country").forEach((el) => {
      if (el.dataset.countryId === country.id) {
        el.classList.add("accordion-country--open");
      } else {
        el.classList.remove("accordion-country--open");
      }
    });

    // Close all cities in UI
    document.querySelectorAll(".accordion-city").forEach((el) => {
      el.classList.remove("accordion-city--open");
    });

    clearMarkers();
    country.cities.forEach((city) => {
      addPin(city.lat, city.lng, city.name, () => expandCity(city));
    });

    map.fitBounds(country.bounds, { padding: [40, 40] });
  }

  function expandCity(city) {
    activeCity = city;

    // Check if parent country needs expansion
    const countryEl = document.querySelector(`.accordion-country[data-country-id="${activeCountry.id}"]`);
    if (countryEl && !countryEl.classList.contains("accordion-country--open")) {
      countryEl.classList.add("accordion-country--open");
    }

    // Toggle city in UI
    document.querySelectorAll(".accordion-city").forEach((el) => {
      if (el.dataset.cityId === city.id) {
        el.classList.add("accordion-city--open");
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 150);
      } else {
        el.classList.remove("accordion-city--open");
      }
    });

    map.setView([city.lat, city.lng], 9);
  }

  function toggleCountryAccordion(country, countryEl) {
    if (countryEl.classList.contains("accordion-country--open")) {
      showAsia();
    } else {
      expandCountry(country);
    }
  }

  function toggleCityAccordion(country, city, cityEl) {
    if (cityEl.classList.contains("accordion-city--open")) {
      cityEl.classList.remove("accordion-city--open");
      activeCity = null;
      map.fitBounds(country.bounds, { padding: [40, 40] });
    } else {
      if (activeCountry && activeCountry.id === country.id) {
        expandCity(city);
      } else {
        expandCountry(country);
        setTimeout(() => expandCity(city), 50);
      }
    }
  }

  function openAnnex(annex) {
    document.getElementById("annex-content").innerHTML = `
      <h2>${annex.emoji} ${esc(annex.title)}</h2>
      <p class="annex-intro">${esc(annex.intro)}</p>
      <div class="annex-entries">
        ${annex.entries.map((e) => `
          <div class="annex-entry">
            ${e.image ? `<img src="${encodeURI(e.image)}" alt="${esc(e.name)}" loading="lazy" />` : ""}
            <h3>${esc(e.name)}</h3>
            <p>${esc(e.text)}</p>
          </div>`).join("")}
      </div>`;
    annexPanel.classList.add("annex-panel--open");
    annexPanel.setAttribute("aria-hidden", "false");
  }

  function closePanel(el) {
    el.classList.remove("annex-panel--open");
    el.setAttribute("aria-hidden", "true");
  }

  document.getElementById("annex-close").onclick = () => closePanel(annexPanel);
  document.getElementById("annex-backdrop").onclick = () => closePanel(annexPanel);
  mapBack.onclick = showAsia;

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (annexPanel.classList.contains("annex-panel--open")) closePanel(annexPanel);
  });

  // Render Annexes
  const annexesGrid = document.getElementById("annexes-grid");
  annexesGrid.innerHTML = "";
  annexes.forEach((annex) => {
    const btn = document.createElement("button");
    btn.className = "annex-card";
    btn.innerHTML = `
      <span class="annex-card__emoji">${annex.emoji}</span>
      <span class="annex-card__title">${esc(annex.title)}</span>`;
    btn.addEventListener("click", () => openAnnex(annex));
    annexesGrid.appendChild(btn);
  });

  // Render Upcoming voyages
  const upcomingGrid = document.getElementById("upcoming-grid");
  if (tripData.upcoming && tripData.upcoming.trips) {
    document.getElementById("upcoming-title").textContent = tripData.upcoming.title || "Voyages à venir";
    document.getElementById("upcoming-subtitle").textContent = tripData.upcoming.subtitle || "";
    upcomingGrid.innerHTML = "";
    tripData.upcoming.trips.forEach((trip) => {
      const card = document.createElement("div");
      card.className = "upcoming-card";
      card.innerHTML = `
        <div class="upcoming-card__image" style="background-image:url('${encodeURI(trip.image)}')"></div>
        <div class="upcoming-card__content">
          <span class="upcoming-card__date">${esc(trip.date)}</span>
          <h3 class="upcoming-card__country">${esc(trip.country)}</h3>
          <p class="upcoming-card__text">${esc(trip.text)}</p>
        </div>
      `;
      upcomingGrid.appendChild(card);
    });
  } else {
    const section = document.getElementById("upcoming-section");
    if (section) section.classList.add("hidden");
  }

  // Initialize
  renderSidebar();
  showAsia();
})();
