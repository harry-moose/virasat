/* ============================================================
   VIRASAT — edit your details and products here
   ============================================================ */

// Your WhatsApp number with country code, digits only (e.g. "919876543210")
const WHATSAPP_NUMBER = "910000000000";

// Products. To add a shirt, copy one block and change it.
// When you have real photos, add  image: "images/your-photo.jpg"  and it will be used instead of the drawing.
const PRODUCTS = [
  {
    name: "Sarkar-e-Khalsa Polo", pa: "ਸਰਕਾਰ-ਏ-ਖ਼ਾਲਸਾ", category: "history", price: null, isNew: true,
    colour: "Navy with yellow tipping",
    story: "A navy piqué polo with yellow tipping on the collar and sleeves. On the chest, the pennant of the Sarkar-e-Khalsa with the years ੧੭੯੯–੧੮੪੯. On the back, a map of the Kingdom of Lahore in the last years of Sikh rule.",
    details: [["Colour", "Navy · yellow tipping"], ["Style", "Piqué polo, short sleeve"], ["Print", "Chest emblem · back map"]],
    images: [
      { src: "images/products/polo-model-back.jpg", alt: "Sarkar-e-Khalsa polo, back with the map, worn at a fort gateway", ai: true },
      { src: "images/products/polo-model-front.jpg", alt: "Sarkar-e-Khalsa polo worn in a sandstone fort courtyard", ai: true },
      { src: "images/products/polo-flat-back.jpg", alt: "Back of the polo with the Sarkar-e-Khalsa map", ai: true },
      { src: "images/products/polo-flat-front.jpg", alt: "Front of the navy polo with the chest emblem", ai: true },
      { src: "images/products/polo-real-back.jpg", alt: "Real photo: back of the polo" },
      { src: "images/products/polo-real-map.jpg", alt: "Real photo: close-up of the map print" },
      { src: "images/products/polo-real-front.jpg", alt: "Real photo: front of the polo" },
      { src: "images/products/polo-real-chest.jpg", alt: "Real photo: close-up of the chest emblem" },
    ],
  },
  {
    name: "Nishan Pin", pa: "ਨਿਸ਼ਾਨ", category: "accessories", price: null, isNew: true,
    colour: "Gold finish",
    story: "A gold-finish enamel lapel pin in the shape of the pennant flown by Maharaja Ranjit Singh's Sarkar-e-Khalsa, with its inscription and emblem in black. Wear it on a collar, a jacket or a bag.",
    details: [["Finish", "Gold, black enamel"], ["Type", "Lapel pin"], ["Pairs with", "The Sarkar-e-Khalsa Polo"]],
    images: [
      { src: "images/products/pin-velvet.jpg", alt: "Gold Nishan pin on black velvet", ai: true },
      { src: "images/products/pin-on-polo.jpg", alt: "Nishan pin on the navy polo", ai: true },
      { src: "images/products/pin-real.jpg", alt: "Real photo: the Nishan pin" },
    ],
  },
  {
    name: "Panj Aab", pa: "ਪੰਜ ਆਬ", category: "history", price: 799,
    colour: "Black", tee: "#141210", printColour: "#c9a24a",
    story: "Five rivers, five lines — the Jhelum, Chenab, Ravi, Beas and Sutlej drawn as one flowing mark. A tribute to the waters that gave Panjab its name.",
    print: "rivers",
  },
  {
    name: "Painti", pa: "ੳ ਅ ੲ", category: "language", price: 699,
    colour: "Ivory", tee: "#efe7d6", printColour: "#1a1712",
    story: "The opening letters of the Gurmukhi alphabet — the first thing every Panjabi child learns to write. Simple, bold and timeless.",
    print: "text", printText: "ੳ ਅ ੲ", printSize: 52,
  },
  {
    name: "Inquilab", pa: "ਇਨਕਲਾਬ ਜ਼ਿੰਦਾਬਾਦ", category: "history", price: 849,
    colour: "Maroon", tee: "#5a1e1e", printColour: "#f2ebdd",
    story: "“Long live the revolution.” The slogan made immortal by Shaheed Bhagat Singh — a reminder of courage, conviction and sacrifice.",
    print: "stack", printLines: ["ਇਨਕਲਾਬ", "ਜ਼ਿੰਦਾਬਾਦ"], printSize: 30,
  },
  {
    name: "Chardi Kala", pa: "ਚੜ੍ਹਦੀ ਕਲਾ", category: "spirit", price: 749,
    colour: "Mustard", tee: "#c9962e", printColour: "#1a1712",
    story: "Eternal optimism. A rising spirit in good times and bad. Perhaps the most Panjabi idea of all.",
    print: "stack", printLines: ["ਚੜ੍ਹਦੀ", "ਕਲਾ"], printSize: 36,
  },
  {
    name: "Phulkari", pa: "ਫੁਲਕਾਰੀ", category: "folk", price: 899,
    colour: "Black", tee: "#141210", printColour: "#e0802b",
    story: "Diamond motifs borrowed from the hand-embroidered phulkari shawls of Panjab — geometry stitched with generations of patience.",
    print: "phulkari",
  },
  {
    name: "Dhol", pa: "ਢੋਲ", category: "folk", price: 749,
    colour: "Olive", tee: "#4a4a2c", printColour: "#f2ebdd",
    story: "The heartbeat of every Panjabi celebration. When the dhol starts, nobody stays seated.",
    print: "dhol",
  },
  {
    name: "Heer", pa: "ਹੀਰ ਰਾਂਝਾ", category: "folk", price: 799,
    colour: "Ivory", tee: "#efe7d6", printColour: "#5a1e1e",
    story: "Waris Shah’s Heer — the great love story of Panjab, sung across both sides of the border for nearly three centuries.",
    print: "stack", printLines: ["ਹੀਰ", "ਰਾਂਝਾ"], printSize: 38,
  },
  {
    name: "Sher-e-Panjab", pa: "ਸ਼ੇਰ-ਏ-ਪੰਜਾਬ", category: "history", price: 899,
    colour: "Black", tee: "#141210", printColour: "#c9a24a",
    story: "Maharaja Ranjit Singh, the Lion of Panjab, who united the land into a great empire from Lahore. Strength with justice.",
    print: "stack", printLines: ["ਸ਼ੇਰ-ਏ", "ਪੰਜਾਬ"], printSize: 32, ornament: true,
  },
];

const CATEGORY_LABEL = { history: "History", language: "Language", folk: "Folk & Music", spirit: "Spirit", accessories: "Accessories" };

/* ============================================================
   T-shirt drawing (placeholder until real photos are added)
   ============================================================ */
const TEE_PATH = "M104 22 L58 38 L8 84 L44 128 L72 110 L72 306 Q72 312 78 312 L222 312 Q228 312 228 306 L228 110 L256 128 L292 84 L242 38 L196 22 Q150 62 104 22 Z";

function printArt(p) {
  const c = p.printColour;
  const pa = 'font-family="Noto Serif Gurmukhi, serif" font-weight="800"';
  switch (p.print) {
    case "text":
      return `<text x="150" y="${175 + p.printSize / 3}" text-anchor="middle" ${pa} font-size="${p.printSize}" fill="${c}">${p.printText}</text>`;
    case "stack": {
      const s = p.printSize, gap = s * 1.25, start = 170 - ((p.printLines.length - 1) * gap) / 2;
      const lines = p.printLines.map((l, i) =>
        `<text x="150" y="${start + i * gap + s / 3}" text-anchor="middle" ${pa} font-size="${s}" fill="${c}">${l}</text>`).join("");
      const orn = p.ornament
        ? `<path d="M110 ${start - s} L190 ${start - s} M110 ${start + gap + s * .9} L190 ${start + gap + s * .9}" stroke="${c}" stroke-width="1.2"/>
           <circle cx="150" cy="${start - s}" r="3" fill="${c}"/><circle cx="150" cy="${start + gap + s * .9}" r="3" fill="${c}"/>` : "";
      return orn + lines;
    }
    case "rivers": {
      let paths = "";
      for (let i = 0; i < 5; i++) {
        const y = 140 + i * 12;
        paths += `<path d="M100 ${y} C120 ${y - 10}, 135 ${y + 10}, 150 ${y} S180 ${y - 10}, 200 ${y}" stroke="${c}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
      }
      return paths + `<text x="150" y="226" text-anchor="middle" ${pa} font-size="20" fill="${c}">ਪੰਜ ਆਬ</text>`;
    }
    case "phulkari": {
      let d = "";
      const rows = [[150], [128, 172], [106, 150, 194], [128, 172], [150]];
      rows.forEach((xs, r) => xs.forEach(x => {
        const y = 128 + r * 22;
        d += `<path d="M${x} ${y - 11} L${x + 11} ${y} L${x} ${y + 11} L${x - 11} ${y} Z" fill="${c}" opacity="${(r + xs.length) % 2 ? 1 : .55}"/>`;
        d += `<rect x="${x - 2.5}" y="${y - 2.5}" width="5" height="5" fill="#141210" transform="rotate(45 ${x} ${y})"/>`;
      }));
      return d;
    }
    case "dhol":
      return `<g stroke="${c}" stroke-width="2.4" fill="none">
          <ellipse cx="118" cy="168" rx="14" ry="34"/><ellipse cx="182" cy="168" rx="14" ry="34"/>
          <path d="M118 134 L182 134 M118 202 L182 202"/>
          <path d="M122 136 L140 200 L158 136 L176 200" stroke-width="1.4"/>
          <path d="M196 120 L222 100 M104 120 L80 104" stroke-linecap="round"/>
        </g>
        <text x="150" y="240" text-anchor="middle" ${pa} font-size="20" fill="${c}">ਢੋਲ</text>`;
    default:
      return "";
  }
}

function teeSVG(p) {
  const id = "g" + Math.random().toString(36).slice(2, 8);
  return `<svg viewBox="0 0 300 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${p.name} T-shirt in ${p.colour}">
    <defs>
      <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/>
      </linearGradient>
    </defs>
    <path d="${TEE_PATH}" fill="${p.tee}"/>
    <path d="${TEE_PATH}" fill="url(#${id})"/>
    <path d="M104 22 Q150 62 196 22" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="5"/>
    ${printArt(p)}
  </svg>`;
}

const firstPhoto = p => (p.images && p.images[0]) || (p.image && { src: p.image, alt: p.name });
function productVisual(p) {
  const ph = firstPhoto(p);
  return ph ? `<img src="${ph.src}" alt="${ph.alt}" loading="lazy">` : teeSVG(p);
}

/* ============================================================
   Page behaviour
   ============================================================ */
const rupee = n => (n == null ? "Price on request" : "₹" + n.toLocaleString("en-IN"));
const waLink = text => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// Grid
const grid = document.getElementById("product-grid");
grid.innerHTML = PRODUCTS.map((p, i) => `
  <button class="card reveal" data-cat="${p.category}" data-index="${i}" aria-label="View ${p.name}">
    <div class="card-art${firstPhoto(p) ? " photo" : ""}">
      ${productVisual(p)}
      <svg class="arch-line" viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true"><path d="M0 125V48C0 22 32 10 50 0C68 10 100 22 100 48V125" vector-effect="non-scaling-stroke"/></svg>
      <span class="card-tag">${p.isNew ? "New · " : ""}${CATEGORY_LABEL[p.category]}</span>
    </div>
    <div class="card-info">
      <div><div class="card-name">${p.name}</div><div class="card-pa">${p.pa}</div></div>
      <div class="card-price">${rupee(p.price)}</div>
    </div>
  </button>`).join("");

// Filters
document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === chip));
    const f = chip.dataset.filter;
    grid.querySelectorAll(".card").forEach(card => {
      card.classList.toggle("hidden", f !== "all" && card.dataset.cat !== f);
    });
  });
});

// Modal
const modal = document.getElementById("product-modal");
const $ = id => document.getElementById(id);
function openProduct(i) {
  const p = PRODUCTS[i];
  const art = $("modal-art"), photos = p.images || (p.image ? [{ src: p.image, alt: p.name }] : null);
  art.classList.toggle("photo", !!photos);
  if (photos) {
    art.innerHTML = `<figure class="gallery-main"><img alt=""><figcaption></figcaption></figure>
      ${photos.length > 1 ? `<div class="gallery-thumbs">${photos.map((ph, k) =>
        `<button type="button" data-k="${k}" aria-label="Photo ${k + 1}"><img src="${ph.src}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}`;
    const show = k => {
      const ph = photos[k], img = art.querySelector(".gallery-main img");
      img.src = ph.src; img.alt = ph.alt;
      art.querySelector("figcaption").textContent = ph.ai ? "AI-styled photo" : "Real photo";
      art.querySelectorAll(".gallery-thumbs button").forEach((b, j) => b.classList.toggle("on", j === k));
    };
    art.querySelectorAll(".gallery-thumbs button").forEach(b => b.addEventListener("click", () => show(+b.dataset.k)));
    show(0);
  } else {
    art.innerHTML = productVisual(p);
  }
  const rows = p.details || [["Colour", p.colour], ["Fabric", "100% Cotton, 180 GSM"], ["Sizes", "S · M · L · XL · XXL"]];
  $("modal-meta").innerHTML = rows.map(([k, v]) => `<div><span>${k}</span><strong>${v}</strong></div>`).join("");
  $("modal-cat").textContent = CATEGORY_LABEL[p.category];
  $("modal-title").textContent = p.name;
  $("modal-pa").textContent = p.pa;
  $("modal-price").textContent = rupee(p.price);
  $("modal-story").textContent = p.story;
  $("modal-ask").href = waLink(`Hi Virasat! I'd like to know more about the "${p.name}" (${p.colour}).`);
  modal.showModal();
}
window.openProduct = openProduct; // used by the hall's mannequins too
grid.addEventListener("click", e => {
  const card = e.target.closest(".card");
  if (card) openProduct(card.dataset.index);
});
modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

// WhatsApp links
document.querySelectorAll(".js-whatsapp").forEach(a => { a.href = waLink("Hi Virasat!"); });

// Nav
const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav-toggle");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
document.querySelectorAll(".nav-links a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

$("year").textContent = new Date().getFullYear();
