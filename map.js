/* ============================================================
   VIRASAT — the map: Sarkar-e-Khalsa, 1839

   TO ADD A PLACE: copy one block in PLACES and change it.
     lat / lon  — look the place up on Google Maps (right-click → the numbers)
     type       — "capital", "holy", "fort", "city" or "outside"
     at         — where the label sits: "r" right, "l" left, "t" top, "b" bottom
     note       — the story shown when someone taps it (optional)
     when       — a short date line (optional)
   ============================================================ */
const PLACES = [
  { name: "Lahore", pa: "ਲਾਹੌਰ", lat: 31.55, lon: 74.34, type: "capital", at: "l", when: "Taken 1799 · Capital from 1801",
    note: "The heart of the empire. Ranjit Singh rode into Lahore in 1799 at nineteen and was proclaimed Maharaja here in 1801. His samadhi stands beside the Lahore Fort and the Badshahi Mosque." },
  { name: "Amritsar", pa: "ਅੰਮ੍ਰਿਤਸਰ", lat: 31.63, lon: 74.87, type: "holy", at: "r", when: "The Guru's city",
    note: "Home of Sri Harmandir Sahib. Ranjit Singh covered its upper storeys in gilded copper, which is why the world came to call it the Golden Temple." },
  { name: "Gujranwala", pa: "ਗੁੱਜਰਾਂਵਾਲਾ", lat: 32.16, lon: 74.19, type: "city", at: "r", when: "Born 13 November 1780",
    note: "Birthplace of Maharaja Ranjit Singh and seat of his father's Sukerchakia misl, where the story of the empire begins." },
  { name: "Sialkot", pa: "ਸਿਆਲਕੋਟ", lat: 32.49, lon: 74.53, type: "city", at: "r" },
  { name: "Jammu", pa: "ਜੰਮੂ", lat: 32.73, lon: 74.86, type: "city", at: "r", when: "Dogra seat",
    note: "Seat of the Dogra brothers Gulab Singh, Dhian Singh and Suchet Singh, the most powerful nobles at the Lahore court." },
  { name: "Srinagar", pa: "ਸ੍ਰੀਨਗਰ", lat: 34.08, lon: 74.80, type: "city", at: "r", when: "Kashmir · 1819",
    note: "In 1819 the Sikh army crossed the Pir Panjal and ended Afghan rule in the valley of Kashmir." },
  { name: "Leh", pa: "ਲੇਹ", lat: 34.16, lon: 77.58, type: "city", at: "b", when: "Ladakh · 1834",
    note: "General Zorawar Singh, serving Raja Gulab Singh, led his army over the high passes and brought Ladakh under the Lahore Durbar." },
  { name: "Peshawar", pa: "ਪਿਸ਼ੌਰ", lat: 34.01, lon: 71.58, type: "city", at: "t", when: "Annexed 1834",
    note: "The gateway to the Khyber. Governed by the great general Hari Singh Nalwa, whose name was feared across the frontier." },
  { name: "Jamrud", pa: "ਜਮਰੌਦ", lat: 34.00, lon: 71.38, type: "fort", at: "b", when: "Battle of Jamrud · 1837",
    note: "The fort at the mouth of the Khyber Pass. Hari Singh Nalwa fell here defending it against the Afghan army in 1837." },
  { name: "Attock", pa: "ਅਟਕ", lat: 33.77, lon: 72.36, type: "fort", at: "r", when: "Taken 1813",
    note: "The great crossing of the Indus. Its fort was won from the Afghans in 1813, opening the road to the north-west." },
  { name: "Rawalpindi", pa: "ਰਾਵਲਪਿੰਡੀ", lat: 33.60, lon: 73.05, type: "city", at: "r" },
  { name: "Kohat", pa: "ਕੋਹਾਟ", lat: 33.58, lon: 71.44, type: "city", at: "b" },
  { name: "Bannu", pa: "ਬੰਨੂ", lat: 32.99, lon: 70.60, type: "city", at: "r" },
  { name: "Dera Ismail Khan", pa: "ਡੇਰਾ ਇਸਮਾਈਲ ਖ਼ਾਨ", lat: 31.83, lon: 70.90, type: "city", at: "r" },
  { name: "Dera Ghazi Khan", pa: "ਡੇਰਾ ਗ਼ਾਜ਼ੀ ਖ਼ਾਨ", lat: 30.05, lon: 70.64, type: "city", at: "r" },
  { name: "Jhang", pa: "ਝੰਗ", lat: 31.27, lon: 72.32, type: "city", at: "r", when: "Land of Heer",
    note: "Home of Heer, whose love for Ranjha was told by Waris Shah and is still sung on both sides of the border." },
  { name: "Multan", pa: "ਮੁਲਤਾਨ", lat: 30.20, lon: 71.47, type: "city", at: "t", when: "Taken 1818",
    note: "The old city of the south-west fell in 1818 after a long siege, bringing the trade of the lower rivers to Lahore." },
  { name: "Jalandhar", pa: "ਜਲੰਧਰ", lat: 31.33, lon: 75.58, type: "city", at: "r" },
  { name: "Kangra", pa: "ਕਾਂਗੜਾ", lat: 32.10, lon: 76.27, type: "fort", at: "r", when: "Taken 1809",
    note: "One of the oldest hill forts in India. It came under Sikh control in 1809, bringing the Kangra hills into the empire." },

  { name: "Skardu", pa: "ਸਕਰਦੂ", lat: 35.30, lon: 75.63, type: "fort", at: "r", when: "Baltistan · c. 1840",
    note: "Capital of Baltistan, high on the Indus. Walker's map draws it inside the Sikh territory; General Zorawar Singh's army took the region around 1840." },

  // outside the empire
  { name: "Gilgit", pa: "ਗਿਲਗਿਤ", lat: 35.92, lon: 74.31, type: "outside", at: "l" },
  { name: "Kabul", pa: "ਕਾਬੁਲ", lat: 34.53, lon: 69.17, type: "outside", at: "b", when: "Kingdom of Afghanistan",
    note: "Capital of the Afghan kingdom. The road from Kabul through the Khyber to Peshawar was the empire's most fought-over frontier." },
  { name: "Ferozepur", pa: "ਫ਼ਿਰੋਜ਼ਪੁਰ", lat: 30.92, lon: 74.61, type: "outside", at: "b" },
  { name: "Ludhiana", pa: "ਲੁਧਿਆਣਾ", lat: 30.90, lon: 75.85, type: "outside", at: "b", when: "Treaty of Amritsar · 1809",
    note: "A British frontier post. The Treaty of Amritsar in 1809 made the Sutlej the border between Ranjit Singh's empire and the East India Company." },
  { name: "Patiala", pa: "ਪਟਿਆਲਾ", lat: 30.34, lon: 76.39, type: "outside", at: "r", when: "Cis-Sutlej state",
    note: "A Sikh kingdom south of the Sutlej, ruled by the Phulkian house and under British protection from 1809." },
  { name: "Shimla", pa: "ਸ਼ਿਮਲਾ", lat: 31.10, lon: 77.17, type: "outside", at: "r" },
  { name: "Delhi", pa: "ਦਿੱਲੀ", lat: 28.61, lon: 77.21, type: "outside", at: "r" },
  { name: "Bahawalpur", pa: "ਬਹਾਵਲਪੁਰ", lat: 29.39, lon: 71.68, type: "outside", at: "b" },
];

/* ---------- geography (lat, lon) ---------- */
const RIVERS = {
  indus:  { en: "Indus", pa: "ਸਿੰਧ", label: [13, 16], pts: [[32.3,79.9],[32.9,79.0],[33.5,78.4],[34.1,77.5],[34.6,76.6],[35.05,76.0],[35.3,75.6],[35.65,74.9],[35.8,74.55],[35.6,73.9],[35.2,73.3],[34.7,72.9],[34.15,72.75],[33.9,72.25],[33.3,71.85],[32.95,71.55],[32.3,71.3],[31.85,70.95],[31.2,70.8],[30.4,70.75],[29.6,70.6],[28.95,70.45],[28.5,70.0],[28.15,69.6]] },
  kabul:  { en: "Kabul", pa: "ਕਾਬੁਲ", label: [1, 3], pts: [[34.53,68.6],[34.45,69.6],[34.43,70.45],[34.2,71.1],[34.02,71.75],[33.9,72.25]] },
  jhelum: { en: "Jhelum", pa: "ਜਿਹਲਮ", label: [9, 12], pts: [[33.55,75.25],[33.85,75.05],[34.08,74.85],[34.3,74.55],[34.2,74.3],[34.15,73.9],[34.37,73.47],[33.8,73.55],[33.3,73.7],[32.93,73.73],[32.55,73.45],[32.1,72.9],[31.6,72.45],[31.15,72.15]] },
  chenab: { en: "Chenab", pa: "ਚਨਾਬ", label: [7, 10], pts: [[32.6,77.0],[33.0,76.3],[33.3,75.8],[33.15,75.4],[33.0,75.0],[32.9,74.73],[32.6,74.35],[32.44,74.12],[32.0,73.5],[31.6,72.75],[31.15,72.15],[30.65,71.85],[30.15,71.35],[29.7,71.2],[29.35,71.1]] },
  ravi:   { en: "Ravi", pa: "ਰਾਵੀ", label: [7, 10], pts: [[32.45,76.6],[32.5,76.1],[32.4,75.75],[32.3,75.5],[32.0,75.05],[31.75,74.65],[31.62,74.28],[31.3,73.75],[31.0,73.2],[30.75,72.5],[30.65,71.85]] },
  beas:   { en: "Beas", pa: "ਬਿਆਸ", label: [2, 4], pts: [[32.35,77.15],[32.0,77.1],[31.7,76.93],[31.85,76.4],[31.9,75.95],[31.6,75.3],[31.15,74.95]] },
  sutlej: { en: "Sutlej", pa: "ਸਤਲੁਜ", label: [11, 14], pts: [[31.6,79.9],[31.55,78.6],[31.45,77.65],[31.35,76.9],[31.2,76.6],[31.05,76.45],[30.97,76.1],[30.95,75.85],[31.0,75.4],[31.15,74.95],[30.98,74.6],[30.7,74.25],[30.4,73.9],[30.1,73.4],[29.85,72.9],[29.55,72.0],[29.35,71.1]] },
  panjnad:{ pts: [[29.35,71.1],[29.15,70.8],[28.95,70.45]] },
};

// the frontier in 1839, clockwise from the Khyber, traced from John Walker's
// map of the Sikh territory at the death of Ranjit Singh (1840s)
const BORDER = [
  [33.93,71.38],[34.06,71.78],[34.64,71.75],[34.71,71.61],[34.71,71.09],[35.67,72.04],[35.86,72.7],
  [35.76,73.46],[35.42,73.82],[35.24,74.51],[35.55,74.62],[35.74,74.74],[35.47,74.98],[35.36,75.36],
  [35.31,75.8],[35.33,76.07],[35.19,76.54],[34.93,76.77],[34.63,77.39],[34.46,77.68],[34.55,77.92],
  [34.52,78.27],[34.32,78.35],[33.58,78.26],[33.1,78.2],[32.5,77.98],[32.05,77.86],[31.5,77.9],
  ...RIVERS.sutlej.pts.slice(2, 8),
  [31.0,75.42],[30.72,75.38],[30.5,75.15],[30.48,74.88],[30.7,74.72],[30.88,74.66],   // the Lahore lands south of the Sutlej
  ...RIVERS.sutlej.pts.slice(11),
  [29.15,70.8],[28.92,70.3],[29.2,69.95],[29.8,69.85],[30.5,69.85],[31.3,69.9],[32.1,69.9],
  [32.83,69.93],[33.5,70.16],[33.83,70.62],
];

const RANGES = [
  { name: "Hindu Kush", at: [36.15, 70.4], rot: 12, pts: [[35.55,69.0],[35.85,70.4],[36.15,71.6],[36.3,72.9]] },
  { name: "Karakoram", at: [36.2, 76.6], rot: -14, pts: [[36.2,73.9],[35.95,75.4],[35.75,76.8],[35.4,78.1],[35.6,79.3]] },
  { name: "Himalaya", at: [33.25, 77.9], rot: -38, pts: [[34.95,73.8],[34.45,75.3],[33.85,76.3],[33.1,77.3],[32.4,78.2],[31.8,79.1]] },
  { name: "Pir Panjal", at: [33.05, 75.25], rot: -28, pts: [[33.95,73.95],[33.6,74.45],[33.35,75.05],[32.95,75.85],[32.55,76.55]] },
  { name: "Sulaiman", at: [30.6, 69.15], rot: -84, pts: [[28.9,69.4],[29.6,69.4],[30.4,69.5],[31.3,69.6],[32.2,69.5],[32.9,69.65]] },
  { name: "Salt Range", at: [32.42, 72.55], rot: 0, small: true, pts: [[32.6,71.85],[32.75,72.6],[32.65,73.3]] },
];

const REGIONS = [
  { t: "KASHMIR", lat: 34.45, lon: 75.75, rot: -8 },
  { t: "LADAKH", lat: 34.7, lon: 77.9, rot: -10 },
  { t: "JAMMU", lat: 33.05, lon: 74.2 },
  { t: "HAZARA", lat: 34.4, lon: 73.2, small: true },
  { t: "SWAT", lat: 35.15, lon: 72.55, small: true },
  { t: "BALTISTAN", lat: 34.95, lon: 76.0, small: true, rot: -10 },
  { t: "DERAJAT", lat: 31.3, lon: 70.5, rot: -80, small: true },
  { t: "MULTAN", lat: 29.85, lon: 71.95, small: true },
  { t: "AFGHANISTAN", lat: 33.15, lon: 69.25, out: true, rot: -70, sub: "Durrani kingdom" },
  { t: "TIBET", lat: 32.2, lon: 79.35, out: true, rot: -70, sub: "Qing" },
  { t: "BRITISH INDIA", lat: 29.65, lon: 75.6, out: true, sub: "East India Company" },
  { t: "BAHAWALPUR", lat: 28.75, lon: 72.4, out: true },
  { t: "SINDH", lat: 28.55, lon: 69.25, out: true },
];

// the five doabs, the lands between the rivers
const DOABS = [
  { t: "Sind Sagar", lat: 32.2, lon: 71.95 }, { t: "Chaj", lat: 32.3, lon: 73.25 },
  { t: "Rachna", lat: 31.62, lon: 73.45 }, { t: "Bari", lat: 30.85, lon: 73.95 },
  { t: "Doaba", lat: 31.58, lon: 76.4 },
];

/* ============================================================
   Drawing
   ============================================================ */
(() => {
  const svg = document.getElementById("map");
  if (!svg) return;
  const W = 1170, H = 990;
  const P = (lat, lon) => [(lon - 68.3) * 100, (36.6 - lat) * 118];
  const f = n => n.toFixed(1);

  // smooth line through points (Catmull-Rom → Bézier)
  function curve(ll, closed = false) {
    const p = ll.map(([a, b]) => P(a, b)), n = p.length;
    const at = i => closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))];
    let d = `M${f(p[0][0])} ${f(p[0][1])}`;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
      d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
    }
    return closed ? d + "Z" : d;
  }

  // a little seeded randomness, so the hand-drawn marks are the same every visit
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  function mountains(r) {
    const p = r.pts.map(([a, b]) => P(a, b));
    const step = r.small ? 16 : 19, s0 = r.small ? 0.65 : 1;
    let d = "", shade = "";
    for (let i = 0; i < p.length - 1; i++) {
      const [x1, y1] = p[i], [x2, y2] = p[i + 1];
      const len = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / len, ny = (x2 - x1) / len;
      for (let t = 0; t < len; t += step) {
        const rows = r.small ? [0] : [-1, 1];
        for (const row of rows) {
          const off = row * 9 + (rnd() - .5) * 8, s = s0 * (0.75 + rnd() * 0.6);
          const x = x1 + (x2 - x1) * t / len + nx * off + (rnd() - .5) * 6;
          const y = y1 + (y2 - y1) * t / len + ny * off;
          d += `M${f(x - 7 * s)} ${f(y)}L${f(x)} ${f(y - 10 * s)}L${f(x + 7 * s)} ${f(y)}`;
          shade += `M${f(x)} ${f(y - 10 * s)}L${f(x + 2.5 * s)} ${f(y)}M${f(x + 1.5 * s)} ${f(y - 6 * s)}L${f(x + 4 * s)} ${f(y)}`;
        }
      }
    }
    return { d, shade };
  }

  const marker = {
    capital: `<circle class="halo" r="22"/><g class="mk"><circle r="16" fill="#c99a45" opacity=".14"/><circle r="9.5" fill="#120d08" stroke="#e6c27a" stroke-width="1.6"/>
      <path d="M0-6.5L1.6-1.6 6.5 0 1.6 1.6 0 6.5-1.6 1.6-6.5 0-1.6-1.6Z" fill="#f3d99a"/></g>`,
    holy: `<circle class="halo" r="18"/><g class="mk"><circle r="8" fill="#120d08" stroke="#c99a45" stroke-width="1.2"/><circle r="4.2" fill="#e6c27a"/></g>`,
    fort: `<circle class="halo" r="16"/><g class="mk"><path d="M-6 5V-3.5H-3.6V-6H-1.2V-3.5H1.2V-6H3.6V-3.5H6V5Z" fill="#c99a45" stroke="#120d08" stroke-width="1"/></g>`,
    city: `<circle class="halo" r="14"/><g class="mk"><circle r="6" fill="#120d08" stroke="#c99a45" stroke-opacity=".75" stroke-width="1"/><circle r="2.8" fill="#f0e4cc"/></g>`,
    outside: `<circle class="halo" r="12"/><g class="mk"><circle r="3.6" fill="#120d08" stroke="rgba(240,228,204,.55)" stroke-width="1.2"/></g>`,
  };

  function label(pl) {
    const big = pl.type === "capital", out = pl.type === "outside";
    const g = big ? 16 : 11, cls = big ? "lbl lbl-capital" : out ? "lbl lbl-out" : "lbl";
    const name = big ? pl.name.toUpperCase() : pl.name;
    let x = 0, y = 0, anchor = "start", lead = big ? 17 : 13;
    if (pl.at === "r") { x = g; y = -1; }
    if (pl.at === "l") { x = -g; y = -1; anchor = "end"; }
    if (pl.at === "t") { y = -g - lead; anchor = "middle"; }
    if (pl.at === "b") { y = g + 12; anchor = "middle"; }
    return `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${name}<tspan class="pa" x="${x}" dy="${lead}">${pl.pa}</tspan></text>`;
  }

  // rivers: text runs left-to-right so it never reads upside down
  function riverLabelPath(r, id) {
    const pts = r.pts.slice(r.label[0], r.label[1] + 1);
    const a = P(...pts[0]), b = P(...pts[pts.length - 1]);
    return `<path id="${id}" d="${curve(a[0] > b[0] ? pts.reverse() : pts)}" fill="none"/>`;
  }

  // graticule + edge ticks
  let grid = "", ticks = "";
  for (let lon = 69; lon <= 79; lon++) {
    const [x] = P(0, lon);
    grid += `M${f(x)} 0V${H}`;
    ticks += `<text class="tick" x="${f(x)}" y="16" text-anchor="middle">${lon}°E</text><text class="tick" x="${f(x)}" y="${H - 8}" text-anchor="middle">${lon}°E</text>`;
  }
  for (let lat = 29; lat <= 36; lat++) {
    const [, y] = P(lat, 0);
    grid += `M0 ${f(y)}H${W}`;
    ticks += `<text class="tick" x="8" y="${f(y - 4)}">${lat}°N</text><text class="tick" x="${W - 8}" y="${f(y - 4)}" text-anchor="end">${lat}°N</text>`;
  }

  const ranges = RANGES.map(r => {
    const m = mountains(r);
    const [x, y] = P(...r.at);
    return `<path d="${m.d}" fill="none" stroke="rgba(240,228,204,.30)" stroke-width="1.1" stroke-linejoin="round"/>
      <path d="${m.shade}" fill="none" stroke="rgba(240,228,204,.14)" stroke-width=".8"/>
      <text class="range" x="${f(x)}" y="${f(y)}" text-anchor="middle" transform="rotate(${r.rot} ${f(x)} ${f(y)})">${r.name.toUpperCase()}</text>`;
  }).join("");

  const border = curve(BORDER, true);

  let rivers = "", riverLabels = "", defsExtra = "", di = 0;
  for (const [key, r] of Object.entries(RIVERS)) {
    const d = curve(r.pts);
    const main = key === "indus";
    rivers += `<path class="draw" pathLength="1" style="--d:${(0.5 + di++ * 0.18).toFixed(2)}s" d="${d}" fill="none" stroke="#7fa9a3" stroke-opacity=".9" stroke-width="${main ? 2.8 : 2}" stroke-linecap="round"/>`;
    if (r.label) {
      defsExtra += riverLabelPath(r, "rl-" + key);
      riverLabels += `<text class="river-lbl" dy="-6"><textPath href="#rl-${key}" startOffset="50%" text-anchor="middle">${r.en.toUpperCase()} <tspan class="pa">${r.pa}</tspan></textPath></text>`;
    }
  }

  const regions = REGIONS.map(r => {
    const [x, y] = P(r.lat, r.lon);
    const rot = r.rot ? ` transform="rotate(${r.rot} ${f(x)} ${f(y)})"` : "";
    const cls = r.out ? "region region-out" : "region";
    const size = r.small ? ` style="font-size:13px;letter-spacing:.4em"` : "";
    const sub = r.sub ? `<tspan class="region-sub" x="${f(x)}" dy="18">${r.sub}</tspan>` : "";
    return `<text class="${cls}" x="${f(x)}" y="${f(y)}" text-anchor="middle"${rot}${size}>${r.t}${sub}</text>`;
  }).join("");

  const doabs = DOABS.map(d => {
    const [x, y] = P(d.lat, d.lon);
    return `<text class="doab" x="${f(x)}" y="${f(y)}" text-anchor="middle">${d.t}</text>`;
  }).join("");

  const places = PLACES.map((pl, i) => {
    const [x, y] = P(pl.lat, pl.lon);
    return `<g class="place fade-in" style="--d:${(1.6 + i * 0.04).toFixed(2)}s" data-i="${i}" transform="translate(${f(x)} ${f(y)})" tabindex="0" role="button" aria-label="${pl.name}">
      <circle r="18" fill="transparent"/>${marker[pl.type] || marker.city}${label(pl)}</g>`;
  }).join("");

  // compass rose
  const cx = 1090, cy = 96;
  const compass = `<g class="fade-in" style="--d:1.2s" transform="translate(${cx} ${cy})">
    <circle r="40" fill="none" stroke="rgba(201,154,69,.45)"/><circle r="34" fill="none" stroke="rgba(201,154,69,.25)" stroke-dasharray="2 4"/>
    <path d="M0-48L6-6 0 0Z M0 48L-6 6 0 0Z M48 0L6 6 0 0Z M-48 0L-6-6 0 0Z" fill="#c99a45"/>
    <path d="M0-48L-6-6 0 0Z M0 48L6 6 0 0Z M48 0L6-6 0 0Z M-48 0L-6 6 0 0Z" fill="#7a5c28"/>
    <path d="M24-24L3-3 0 0Z M-24 24L-3 3 0 0Z M24 24L3 3 0 0Z M-24-24L-3-3 0 0Z" fill="rgba(201,154,69,.55)"/>
    <circle r="3" fill="#120d08" stroke="#c99a45"/>
    <text class="tick" y="-55" text-anchor="middle" style="font-size:13px;fill:#c99a45">N</text>
  </g>`;

  // title cartouche + scale
  const km = 100 / 94.4 * 100; // 100 km in map units at 32°N
  const cartouche = `<g class="fade-in" style="--d:1.4s" transform="translate(1046 790)">
    <rect x="-112" y="-70" width="224" height="140" fill="#120d08" stroke="#c99a45" stroke-opacity=".7"/>
    <rect x="-106" y="-64" width="212" height="128" fill="none" stroke="#c99a45" stroke-opacity=".3"/>
    <path d="M-16-64L0-74 16-64" fill="#120d08" stroke="#c99a45" stroke-opacity=".7"/>
    <text text-anchor="middle" y="-30" style="font-family:var(--pa);font-weight:800;font-size:19px;fill:var(--gold)">ਸਰਕਾਰ-ਏ-ਖ਼ਾਲਸਾ</text>
    <text text-anchor="middle" y="-4" style="font-family:var(--inscription);font-weight:700;font-size:14px;letter-spacing:.24em;fill:var(--ink)">SARKAR-E-KHALSA</text>
    <path d="M-60 10H-8M8 10H60" stroke="#c99a45" stroke-opacity=".5"/><path d="M0 5L5 10 0 15-5 10Z" fill="#c99a45"/>
    <text text-anchor="middle" y="32" style="font-family:var(--serif);font-style:italic;font-size:12.5px;fill:var(--ink-dim)">at the passing of Maharaja Ranjit Singh</text>
    <text text-anchor="middle" y="50" style="font-family:var(--inscription);font-size:11px;letter-spacing:.3em;fill:var(--gold)">27 JUNE 1839</text>
  </g>
  <g class="fade-in" style="--d:1.5s" transform="translate(${f(1046 - km)} 900)">
    <rect width="${f(km / 2)}" height="5" fill="#c99a45" opacity=".8"/><rect x="${f(km / 2)}" width="${f(km / 2)}" height="5" fill="none" stroke="#c99a45" stroke-opacity=".8"/>
    <rect x="${f(km)}" width="${f(km)}" height="5" fill="#c99a45" opacity=".8"/>
    <text class="tick" y="20" text-anchor="middle">0</text><text class="tick" x="${f(km)}" y="20" text-anchor="middle">100</text><text class="tick" x="${f(2 * km)}" y="20" text-anchor="middle">200 KM</text>
  </g>`;

  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.innerHTML = `
    <defs>
      <radialGradient id="paper" cx=".45" cy=".42" r=".75"><stop offset="0" stop-color="#22180e"/><stop offset=".7" stop-color="#150f09"/><stop offset="1" stop-color="#0d0905"/></radialGradient>
      <radialGradient id="land" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#c99a45" stop-opacity=".13"/><stop offset="1" stop-color="#b5653a" stop-opacity=".08"/></radialGradient>
      <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0 0V7" stroke="#c99a45" stroke-opacity=".09" stroke-width="1"/></pattern>
      <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .95  0 0 0 0 .85  0 0 0 0 .6  0 0 0 .07 0"/></filter>
      <filter id="stain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".006" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .38  0 0 0 0 .18  0 0 0 .22 -.04"/></filter>
      <clipPath id="realm"><path d="${border}"/></clipPath>
      ${defsExtra}
    </defs>
    <rect width="${W}" height="${H}" fill="url(#paper)"/>
    <rect width="${W}" height="${H}" filter="url(#stain)"/>
    <rect width="${W}" height="${H}" filter="url(#grain)"/>
    <path d="${grid}" stroke="rgba(201,154,69,.07)" stroke-width="1"/>
    <g class="fade-in" style="--d:.2s">${ranges}</g>
    <g class="fade-in" style="--d:.9s">
      <path d="${border}" fill="url(#land)"/>
      <path d="${border}" fill="url(#hatch)"/>
      <path d="${border}" fill="none" stroke="#c99a45" stroke-opacity=".2" stroke-width="26" clip-path="url(#realm)"/>
    </g>
    <path class="draw" pathLength="1" style="--d:.3s" d="${border}" fill="none" stroke="#d9b26a" stroke-width="1.8" stroke-linejoin="round"/>
    ${rivers}
    <g class="fade-in" style="--d:1.3s">${riverLabels}${doabs}${regions}</g>
    ${places}
    ${compass}
    ${cartouche}
    ${ticks}
  `;

  /* ---------- the story card ---------- */
  const card = document.getElementById("map-card");
  const overview = card.innerHTML;
  const typeName = { capital: "The capital", holy: "Sacred city", fort: "Fort", city: "City", outside: "Beyond the frontier" };
  let selected = null;

  function select(i) {
    if (selected) selected.classList.remove("sel");
    if (i == null) { selected = null; card.innerHTML = overview; return; }
    const pl = PLACES[i];
    selected = svg.querySelector(`.place[data-i="${i}"]`);
    selected.classList.add("sel");
    card.innerHTML = `
      <p class="eyebrow">${typeName[pl.type] || "Place"}</p>
      <h2>${pl.name}</h2>
      <p class="pa-line">${pl.pa}</p>
      <p>${pl.note || (pl.type === "outside" ? "Beyond the frontier of the empire in 1839." : "Part of the Sikh Empire in 1839.")}</p>
      ${pl.when ? `<span class="when">${pl.when}</span><br>` : ""}
      <button class="back" type="button">← Back to the overview</button>`;
    card.querySelector(".back").addEventListener("click", () => select(null));
    if (window.innerWidth <= 1000) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  svg.addEventListener("keydown", e => {
    const g = e.target.closest(".place");
    if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); select(+g.dataset.i); }
  });

  /* ---------- zoom + pan (by moving the viewBox: always sharp) ---------- */
  const hint = document.querySelector(".map-hint");
  const MIN_W = W / 5;
  let view = { x: 0, y: 0, w: W }, goal = { ...view }, raf = 0;
  const clampView = v => {
    v.w = Math.max(MIN_W, Math.min(W, v.w));
    const h = v.w * H / W;
    v.x = Math.max(0, Math.min(W - v.w, v.x));
    v.y = Math.max(0, Math.min(H - h, v.y));
    return v;
  };
  const apply = () => {
    svg.setAttribute("viewBox", `${f(view.x)} ${f(view.y)} ${f(view.w)} ${f(view.w * H / W)}`);
    svg.classList.toggle("zoomed", view.w < W - 1);
  };
  function animate() {
    raf = 0;
    const k = 0.2;
    view.x += (goal.x - view.x) * k; view.y += (goal.y - view.y) * k; view.w += (goal.w - view.w) * k;
    if (Math.abs(goal.w - view.w) < .3 && Math.abs(goal.x - view.x) < .3 && Math.abs(goal.y - view.y) < .3) view = { ...goal };
    apply();
    if (view.w !== goal.w || view.x !== goal.x || view.y !== goal.y) raf = requestAnimationFrame(animate);
  }
  const go = (v, instant) => {
    goal = clampView(v);
    if (instant) { view = { ...goal }; apply(); return; }
    if (!raf) raf = requestAnimationFrame(animate);
  };
  const toMap = (cx, cy) => {
    const r = svg.getBoundingClientRect();
    return [view.x + (cx - r.left) / r.width * view.w, view.y + (cy - r.top) / r.height * view.w * H / W];
  };
  function zoomAt(factor, mx, my, instant) {
    const base = instant ? view : goal;
    const w = Math.max(MIN_W, Math.min(W, base.w / factor)), s = w / base.w;
    go({ w, x: mx - (mx - base.x) * s, y: my - (my - base.y) * s }, instant);
    hint.classList.add("gone");
  }
  document.querySelectorAll(".map-tools button").forEach(b => b.addEventListener("click", () => {
    const cxm = goal.x + goal.w / 2, cym = goal.y + goal.w * H / W / 2;
    if (b.dataset.zoom === "in") zoomAt(1.6, cxm, cym);
    if (b.dataset.zoom === "out") zoomAt(1 / 1.6, cxm, cym);
    if (b.dataset.zoom === "reset") go({ x: 0, y: 0, w: W });
  }));
  svg.addEventListener("wheel", e => {         // trackpad pinch / ctrl + scroll; plain scrolling still scrolls the page
    if (!e.ctrlKey) return;
    e.preventDefault();
    const [mx, my] = toMap(e.clientX, e.clientY);
    zoomAt(Math.exp(-e.deltaY * 0.01), mx, my, true);
    goal = { ...view };
  }, { passive: false });
  svg.addEventListener("dblclick", e => { const [mx, my] = toMap(e.clientX, e.clientY); zoomAt(1.8, mx, my); });

  const pts = new Map();
  let moved = 0, pinch = 0, downOn = null;
  svg.addEventListener("pointerdown", e => {
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    downOn = e.target.closest(".place");
    moved = 0;
    if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      pinch = Math.hypot(a.x - b.x, a.y - b.y);
    }
  });
  svg.addEventListener("pointermove", e => {
    const prev = pts.get(e.pointerId);
    if (!prev) return;
    const now = { x: e.clientX, y: e.clientY };
    pts.set(e.pointerId, now);
    const r = svg.getBoundingClientRect(), scale = view.w / r.width;
    if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch) {
        const [mx, my] = toMap((a.x + b.x) / 2, (a.y + b.y) / 2);
        zoomAt(dist / pinch, mx, my, true); goal = { ...view };
      }
      pinch = dist; moved = 99;
      return;
    }
    moved += Math.abs(now.x - prev.x) + Math.abs(now.y - prev.y);
    if (view.w < W - 1 && moved > 4) {
      if (!svg.hasPointerCapture(e.pointerId)) svg.setPointerCapture(e.pointerId);
      svg.classList.add("dragging");
      go({ w: view.w, x: view.x - (now.x - prev.x) * scale, y: view.y - (now.y - prev.y) * scale }, true);
    }
  });
  const up = e => {
    if (!pts.has(e.pointerId)) return;
    pts.delete(e.pointerId);
    if (pts.size < 2) pinch = 0;
    svg.classList.remove("dragging");
    if (e.type === "pointerup" && moved < 6 && pts.size === 0) {
      if (downOn) select(+downOn.dataset.i);
    }
  };
  svg.addEventListener("pointerup", up);
  svg.addEventListener("pointercancel", up);

  // phones: start closer in, around the heart of the Panjab
  if (svg.clientWidth < 640) {
    const [lx, ly] = P(32.2, 73.6);
    go({ w: W / 2, x: lx - W / 4, y: ly - (W / 2 * H / W) / 2 }, true);
  }
})();

/* ---------- page bits: nav menu + year ---------- */
(() => {
  const nav = document.querySelector(".nav"), toggle = document.querySelector(".nav-toggle");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  document.getElementById("year").textContent = new Date().getFullYear();
})();
