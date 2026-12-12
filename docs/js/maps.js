// One map, one layer per theme. The theme is kept in the address: maps.html#battles, maps.html#all.
/* global L */

const SHAPES = {
  cross: '<path d="M3 3 L13 13 M13 3 L3 13" stroke-width="2.6"/>',
  square: '<rect x="3" y="3" width="10" height="10" fill="currentColor"/>',
  triangle: '<path d="M8 2 L14.5 14 L1.5 14 Z" fill="currentColor"/>',
  ring: '<circle cx="8" cy="8" r="5" fill="#fff" stroke-width="2.2"/>',
  dot: '<circle cx="8" cy="8" r="5" fill="currentColor"/>',
  diamond: '<path d="M8 1.5 L14.5 8 L8 14.5 L1.5 8 Z" fill="#fff" stroke-width="2"/>',
  ringdot: '<circle cx="8" cy="8" r="5.5" fill="#fff" stroke-width="1.8"/><circle cx="8" cy="8" r="2" fill="currentColor" stroke="none"/>',
};
const svg = (shape, color = "#141414") =>
  `<svg style="color:${color}" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" stroke="currentColor" fill="none" stroke-linecap="round">${SHAPES[shape]}</svg>`;

const wiki = (t) => "https://en.wikipedia.org/wiki/" + encodeURIComponent(t.replace(/ /g, "_"));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const map = L.map("map", { scrollWheelZoom: false, zoomSnap: 0.5 }).setView([54.5, -3.5], 5.5);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);
map.on("focus", () => map.scrollWheelZoom.enable());
map.on("blur", () => map.scrollWheelZoom.disable());

fetch("data/places.json")
  .then((r) => r.json())
  .then(({ themes }) => {
    const layers = {};
    for (const t of themes) {
      const icon = L.divIcon({ className: "mk", html: svg(t.shape, t.color), iconSize: [16, 16], iconAnchor: [8, 8], popupAnchor: [0, -6] });
      layers[t.id] = L.layerGroup(
        t.places.map((p) =>
          L.marker([p.lat, p.lon], { icon, title: p.name }).bindPopup(
            `<b>${esc(p.name)}</b>${p.date ? ` <span class="pd">${p.date}</span>` : ""}<br>${p.note} ` +
              `<a class="w" href="${wiki(p.wiki)}" target="_blank" rel="noopener" title="Wikipedia: ${esc(p.wiki)}">W</a>`
          )
        )
      );
    }

    const bar = document.getElementById("themes");
    const all = { id: "all", name: "All themes" };
    for (const t of [all, ...themes]) {
      const a = document.createElement("a");
      a.href = "#" + t.id;
      a.dataset.id = t.id;
      a.innerHTML = (t.shape ? svg(t.shape, t.color) : "") + `<span>${t.name}</span>`;
      bar.append(a);
    }

    function show() {
      const id = location.hash.slice(1);
      const on = themes.filter((t) => id === "all" || !themes.some((x) => x.id === id) || t.id === id);
      const one = on.length === 1;
      for (const t of themes) (on.includes(t) ? map.addLayer : map.removeLayer).call(map, layers[t.id]);
      bar.querySelectorAll("a").forEach((a) => {
        if (a.dataset.id === (one ? on[0].id : "all")) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
      document.getElementById("theme-intro").textContent = one
        ? on[0].intro
        : "Every theme at once. Each has its own colour and symbol; pick one above to see it alone.";
      const pts = on.flatMap((t) => t.places.map((p) => [p.lat, p.lon]));
      map.fitBounds(pts, { padding: [24, 24], maxZoom: 9 });
      map.closePopup();

      const list = document.getElementById("places");
      list.innerHTML = on
        .map(
          (t) =>
            `<h3>${svg(t.shape, t.color)} ${t.name}</h3><table><tbody>` +
            t.places
              .map(
                (p) =>
                  `<tr><td class="yr">${p.date}</td><td>${esc(p.name)}</td><td>${p.note} <a class="w" href="${wiki(p.wiki)}" target="_blank" rel="noopener" title="Wikipedia: ${esc(p.wiki)}">W</a></td></tr>`
              )
              .join("") +
            "</tbody></table>"
        )
        .join("");
    }
    window.addEventListener("hashchange", show);
    show();
  })
  .catch((e) => {
    document.getElementById("theme-intro").textContent = "The places could not load: " + e.message;
  });
