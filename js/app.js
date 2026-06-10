(function () {
  const { eyebrow, title, subtitle, heroImage, intro, countries, annexes } = tripData;

  document.getElementById("hero-eyebrow").textContent = eyebrow;
  document.getElementById("hero-title").textContent = title;
  document.getElementById("hero-subtitle").textContent = subtitle;
  document.getElementById("intro-text").textContent = intro;
  document.querySelector(".hero").style.backgroundImage = `url('${encodeURI(heroImage)}')`;

  const panel = document.getElementById("story-panel");
  const focusPanel = document.getElementById("focus-panel");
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
      
      // Draw curved line
      const polyline = L.polyline(points, {
        className: "flight-path",
        interactive: true
      }).addTo(map);
      
      polyline.bindTooltip(flight.label, { sticky: true });
      flightLayers.push(polyline);
      
      // Draw airplane marker at the middle of the path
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
        className: "",
        html: `<button class="map-pin ${extraClass}" aria-label="${esc(label)}">
          <span class="map-pin__dot"></span>
          <span class="map-pin__label">${esc(label)}</span>
        </button>`,
        iconSize: [1, 1],
        iconAnchor: [16, 40],
      }),
    }).addTo(map);
    marker.on("click", onClick);
    markers.push(marker);
  }

  function renderSidebar() {
    placesList.innerHTML = "";

    if (mapLevel === "asia") {
      countries.forEach((country) => {
        const card = document.createElement("button");
        card.className = "place-card";
        const thumb = country.cities[0]?.images[0]?.src || heroImage;
        card.innerHTML = `
          <span class="place-card__info">
            <span class="place-card__name">${esc(country.name)}</span>
            <span class="place-card__country">${esc(country.date)} · ${country.cities.length} destination${country.cities.length > 1 ? "s" : ""}</span>
          </span>
          <span class="place-card__thumb" style="background-image:url('${encodeURI(thumb)}')"></span>`;
        card.addEventListener("click", () => zoomToCountry(country));
        placesList.appendChild(card);
      });
      return;
    }

    activeCountry.cities.forEach((city) => {
      const card = document.createElement("button");
      card.className = "place-card";
      const thumb = city.images[0]?.src || heroImage;
      card.innerHTML = `
        <span class="place-card__info">
          <span class="place-card__name">${esc(city.name)}</span>
          <span class="place-card__country">${esc(city.date)}</span>
        </span>
        <span class="place-card__thumb" style="background-image:url('${encodeURI(thumb)}')"></span>`;
      card.addEventListener("click", () => openCity(city));
      placesList.appendChild(card);
    });
  }

  function showAsia() {
    mapLevel = "asia";
    activeCountry = null;
    mapBack.classList.add("hidden");
    mapBreadcrumb.textContent = "Asie";
    mapHint.textContent = "Cliquez sur un pays pour zoomer, puis sur une ville pour lire mon récit";

    clearMarkers();
    countries.forEach((country) => {
      addPin(country.lat, country.lng, country.name, () => zoomToCountry(country), "map-pin--country");
    });

    drawFlights();

    map.fitBounds(L.latLngBounds(countries.flatMap((c) => c.bounds)), { padding: [50, 50] });
    renderSidebar();
  }

  function zoomToCountry(country) {
    mapLevel = "country";
    activeCountry = country;
    mapBack.classList.remove("hidden");
    mapBreadcrumb.textContent = `Asie › ${country.name}`;
    mapHint.textContent = `Explorez les villes de ${country.name}`;

    clearMarkers();
    country.cities.forEach((city) => {
      addPin(city.lat, city.lng, city.name, () => openCity(city));
    });

    map.fitBounds(country.bounds, { padding: [40, 40] });
    renderSidebar();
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
          <button class="gallery__nav gallery__nav--prev" data-dir="-1" aria-label="Photo précédente">‹</button>
          <button class="gallery__nav gallery__nav--next" data-dir="1" aria-label="Photo suivante">›</button>
          <div class="gallery__dots">
            ${images.map((_, i) => `<button class="gallery__dot${i === 0 ? " gallery__dot--active" : ""}" data-index="${i}"></button>`).join("")}
          </div>` : ""}
      </div>`;
  }

  function wireGallery(container, total) {
    activeSlide = 0;
    container.querySelectorAll("[data-dir]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSlide = (activeSlide + Number(btn.dataset.dir) + total) % total;
        updateSlides(container, activeSlide);
      });
    });
    container.querySelectorAll(".gallery__dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        activeSlide = Number(dot.dataset.index);
        updateSlides(container, activeSlide);
      });
    });
  }

  function updateSlides(container, index) {
    container.querySelectorAll(".gallery__slide").forEach((s, i) => s.classList.toggle("gallery__slide--active", i === index));
    container.querySelectorAll(".gallery__dot").forEach((d, i) => d.classList.toggle("gallery__dot--active", i === index));
  }

  function getComments(id) {
    try {
      return JSON.parse(localStorage.getItem(`helo-asie-${id}`) || "[]");
    } catch {
      return [];
    }
  }

  function saveComment(id, name, message) {
    const comments = getComments(id);
    comments.unshift({ name, message, date: new Date().toLocaleDateString("fr-FR") });
    localStorage.setItem(`helo-asie-${id}`, JSON.stringify(comments));
  }

  function renderComments(id) {
    const comments = getComments(id);
    const list = comments.length
      ? comments.map((c) => `
          <div class="comment">
            <strong>${esc(c.name)}</strong>
            <span class="comment__date">${esc(c.date)}</span>
            <p>${esc(c.message)}</p>
          </div>`).join("")
      : `<p class="empty-state">Soyez le premier à laisser un mot pour Hélo !</p>`;

    return `
      <div class="comments">
        <div class="comments__list">${list}</div>
        <form class="comment-form" id="comment-form">
          <input type="text" name="name" placeholder="Votre prénom" required />
          <textarea name="message" placeholder="Votre message pour Hélo…" rows="3" required></textarea>
          <button type="submit">Envoyer</button>
        </form>
        <p class="comments__note">Vos messages sont visibles par tous ceux qui visitent ce site depuis le même navigateur. Pour des messages partagés partout, on pourra connecter un système de commentaires plus tard.</p>
      </div>`;
  }

  function switchTab(tabId) {
    document.querySelectorAll(".story-tab").forEach((t) => {
      t.classList.toggle("story-tab--active", t.dataset.tab === tabId);
    });
    document.querySelectorAll(".story-tab-content").forEach((c) => {
      c.classList.toggle("story-tab-content--active", c.id === `tab-${tabId}`);
    });
  }

  function openCity(city) {
    activeCity = city;
    const commentId = `${activeCountry.id}-${city.id}`;

    document.getElementById("story-meta").textContent = `${activeCountry.name} · ${city.date}`;
    document.getElementById("story-title").textContent = city.name;
    document.getElementById("story-gallery").innerHTML = buildGallery(city.images);
    wireGallery(document.getElementById("story-gallery"), city.images.length);

    document.getElementById("tab-history").innerHTML = `
      <div class="story-block">
        <h3>L'histoire de ${esc(city.name)}</h3>
        <p>${esc(city.history)}</p>
      </div>`;

    document.getElementById("tab-photos").innerHTML = `
      <div class="story-block">
        <h3>Mes ressentis</h3>
        <p>${esc(city.feelings)}</p>
      </div>
      <div class="photo-grid">
        ${city.images.map((img) => `
          <figure class="photo-grid__item">
            <img src="${encodeURI(img.src)}" alt="${esc(img.caption)}" loading="lazy" />
            <figcaption>${esc(img.caption)}</figcaption>
          </figure>`).join("")}
      </div>`;

    const paintings = city.artistic.paintings?.length
      ? city.artistic.paintings.map((p) => `<img src="${encodeURI(p.src)}" alt="${esc(p.caption || "")}" class="painting" loading="lazy" />`).join("")
      : `<p class="empty-state artistic-placeholder">Mes peintures et croquis arrivent bientôt…</p>`;

    document.getElementById("tab-artistic").innerHTML = `
      <div class="story-block story-block--artistic">
        <h3>Carnet artistique</h3>
        <p class="artistic-text">${esc(city.artistic.text)}</p>
        <div class="paintings">${paintings}</div>
      </div>`;

    function bindCommentForm() {
      document.getElementById("tab-messages").innerHTML = renderComments(commentId);
      const form = document.getElementById("comment-form");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        saveComment(commentId, fd.get("name"), fd.get("message"));
        bindCommentForm();
        switchTab("messages");
      });
    }
    bindCommentForm();

    const focusBar = document.getElementById("focus-bar");
    if (city.focuses?.length) {
      focusBar.innerHTML = city.focuses.map((f) => `
        <button class="focus-btn" data-focus="${f.id}" title="${esc(f.title)}">
          <span class="focus-btn__emoji">${f.emoji}</span>
          <span>${esc(f.title)}</span>
        </button>`).join("");
      focusBar.querySelectorAll(".focus-btn").forEach((btn) => {
        const focus = city.focuses.find((f) => f.id === btn.dataset.focus);
        btn.addEventListener("click", () => openFocus(focus));
      });
      focusBar.classList.remove("hidden");
    } else {
      focusBar.innerHTML = "";
      focusBar.classList.add("hidden");
    }

    document.querySelectorAll(".story-tab").forEach((tab) => {
      tab.onclick = () => switchTab(tab.dataset.tab);
    });
    switchTab("history");

    panel.classList.add("story-panel--open");
    panel.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function openFocus(focus) {
    document.getElementById("focus-content").innerHTML = `
      <h2>${focus.emoji} ${esc(focus.title)}</h2>
      <p>${esc(focus.text)}</p>
      ${buildGallery(focus.images)}`;
    wireGallery(document.getElementById("focus-content"), focus.images.length);
    focusPanel.classList.add("focus-panel--open");
    focusPanel.setAttribute("aria-hidden", "false");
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
    el.classList.remove("story-panel--open", "focus-panel--open", "annex-panel--open");
    el.setAttribute("aria-hidden", "true");
    if (el === panel) document.body.style.overflow = "";
  }

  document.getElementById("story-close").onclick = () => closePanel(panel);
  document.getElementById("story-backdrop").onclick = () => closePanel(panel);
  document.getElementById("focus-close").onclick = () => closePanel(focusPanel);
  document.getElementById("focus-backdrop").onclick = () => closePanel(focusPanel);
  document.getElementById("annex-close").onclick = () => closePanel(annexPanel);
  document.getElementById("annex-backdrop").onclick = () => closePanel(annexPanel);
  mapBack.onclick = showAsia;

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (panel.classList.contains("story-panel--open")) closePanel(panel);
    if (focusPanel.classList.contains("focus-panel--open")) closePanel(focusPanel);
    if (annexPanel.classList.contains("annex-panel--open")) closePanel(annexPanel);
  });

  const annexesGrid = document.getElementById("annexes-grid");
  annexes.forEach((annex) => {
    const btn = document.createElement("button");
    btn.className = "annex-card";
    btn.innerHTML = `
      <span class="annex-card__emoji">${annex.emoji}</span>
      <span class="annex-card__title">${esc(annex.title)}</span>`;
    btn.addEventListener("click", () => openAnnex(annex));
    annexesGrid.appendChild(btn);
  });

  showAsia();
})();
