/* ============================================================
   VIRASAT — edit your details and products here
   ============================================================ */

// Your WhatsApp number with country code, digits only (e.g. "919876543210")
const WHATSAPP_NUMBER = "910000000000";

// Products. To add one, copy a block and change it.
// When you have real photos, add  image: "images/your-photo.jpg"  and it will be used instead of the drawing.
const PRODUCTS = [
  {
    name: "Sarkar-e-Khalsa Polo", pa: "ਸਰਕਾਰ-ਏ-ਖ਼ਾਲਸਾ", category: "history", isNew: true,
    // price by size (₹)
    sizes: [["26", 600], ["28", 600], ["30", 600], ["32", 700], ["34", 700], ["36", 700], ["38", 700], ["40", 800], ["42", 800], ["44", 800]],
    colour: "Navy with yellow tipping",
    story: "A navy piqué polo with yellow tipping on the collar and sleeves. On the chest, the pennant of the Sarkar-e-Khalsa with the years ੧੭੯੯–੧੮੪੯. On the back, a map of the Kingdom of Lahore in the last years of Sikh rule.",
    details: [["Colour", "Navy · yellow tipping"], ["Style", "Piqué polo, short sleeve"], ["Print", "Chest emblem · back map"], ["Sizes", "26 – 44"]],
    images: [
      { src: "images/products/polo-7-emblem.jpg", bg: "#f3f5ea", full: true, alt: "Close-up of the chest emblem and collar tipping" },
      { src: "images/products/polo-1-front.jpg", bg: "#f9fcf1", alt: "Sarkar-e-Khalsa polo, front, worn by our model" },
      { src: "images/products/polo-2-back.jpg", bg: "#e6eee1", alt: "Back of the polo with the Sarkar-e-Khalsa map" },
      { src: "images/products/polo-3-arms.jpg", bg: "#f4f8eb", alt: "The polo worn with arms crossed" },
      { src: "images/products/polo-4-side.jpg", bg: "#ecf0e3", alt: "Side view of the polo and its chest emblem" },
      { src: "images/products/polo-5-profile.jpg", bg: "#f4f7ea", alt: "Profile view of the polo" },
      { src: "images/products/polo-6-back-turban.jpg", bg: "#d5d7cc", alt: "Back of the polo, the map print in movement" },
      { src: "images/products/polo-real-map.jpg", bg: "#1a203a", alt: "Close-up of the Sarkar-e-Khalsa map print" },
      { src: "images/products/polo-8-flat-back.jpg", bg: "#fefffd", alt: "The polo laid flat, back" },
      { src: "images/products/polo-9-flat-front.jpg", bg: "#fefffd", alt: "The polo on a hanger, front" },
    ],
  },
  {
    name: "Nishan Pin", pa: "ਨਿਸ਼ਾਨ", category: "accessories", price: 200, isNew: true,
    colour: "Pure brass",
    story: "A lapel pin in pure brass, engraved with the flag of the Sarkar-e-Khalsa: the pennant flown by Maharaja Ranjit Singh, with its inscription and emblem. Wear it on a collar, a jacket or a bag.",
    details: [["Material", "Pure brass"], ["Design", "Engraved Sarkar-e-Khalsa flag"], ["Type", "Lapel pin"], ["Pairs with", "The Sarkar-e-Khalsa Polo"]],
    images: [
      { src: "images/products/pin-velvet.jpg", bg: "#130f0a", alt: "Gold Nishan pin on black velvet", ai: true },
      { src: "images/products/pin-on-polo.jpg", bg: "#e9e4dc", alt: "Nishan pin on the navy polo", ai: true },
      { src: "images/products/pin-real.jpg", bg: "#bcb1a8", alt: "Real photo: the Nishan pin" },
    ],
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
  return ph ? `<img src="${ph.src}" alt="${ph.alt}" loading="lazy"${ph.full ? ` class="full"` : ""}>` : teeSVG(p);
}
function photoBg(p) {
  const ph = firstPhoto(p);
  return ph && ph.bg ? ` style="background:${ph.bg}"` : "";
}

/* ============================================================
   Page behaviour
   ============================================================ */
const rupee = n => (n == null ? "Price on request" : "₹" + n.toLocaleString("en-IN"));
const priceRange = p => {
  if (!p.sizes) return { card: rupee(p.price), full: rupee(p.price) };
  const ps = p.sizes.map(s => s[1]), lo = Math.min(...ps), hi = Math.max(...ps);
  return { card: "From " + rupee(lo), full: lo === hi ? rupee(lo) : `${rupee(lo)} – ${rupee(hi)}` };
};
const waLink = text => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// Grid
const grid = document.getElementById("product-grid");
grid.innerHTML = PRODUCTS.map((p, i) => `
  <button class="card reveal" data-cat="${p.category}" data-index="${i}" aria-label="View ${p.name}">
    <div class="card-art${firstPhoto(p) ? " photo" : ""}"${photoBg(p)}>
      ${productVisual(p)}
      <svg class="arch-line" viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true"><path d="M0 125V48C0 22 32 10 50 0C68 10 100 22 100 48V125" vector-effect="non-scaling-stroke"/></svg>
      <span class="card-tag">${p.isNew ? "New · " : ""}${CATEGORY_LABEL[p.category]}</span>
    </div>
    <div class="card-info">
      <div><div class="card-name">${p.name}</div><div class="card-pa">${p.pa}</div></div>
      <div class="card-price">${priceRange(p).card}</div>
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
        `<button type="button" data-k="${k}" aria-label="Photo ${k + 1}" style="background:${ph.bg || "transparent"}"><img src="${ph.src}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}`;
    const show = k => {
      const ph = photos[k], img = art.querySelector(".gallery-main img");
      img.src = ph.src; img.alt = ph.alt;
      art.querySelector(".gallery-main").style.background = ph.bg || "";
      img.classList.toggle("full", !!ph.full);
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
  $("modal-price").textContent = priceRange(p).full;
  const sz = $("modal-sizes");
  sz.hidden = !p.sizes;
  sz.innerHTML = p.sizes ? `<p class="eyebrow">Price by size</p><div class="size-grid">${p.sizes.map(([k, v]) =>
    `<div><span>${k}</span><strong>${rupee(v)}</strong></div>`).join("")}</div>` : "";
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
