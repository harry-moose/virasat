/* ============================================================
   VIRASAT — the hall inside the fort
   After the camera goes through the gate, you walk down a lamp-lit
   sandstone hall. The shirts stand on mannequins in pairs — one on the
   left, one on the right — and each scroll walks you to the next pair.
   At the end of the hall: a wall that leads to the full collection.

   Built from flat planes (floor, walls, arches, mannequins), each given
   its own perspective transform from one shared camera. Nothing relies
   on the browser's 3D depth sorting: planes are stacked by distance
   (floor and walls underneath, standing things on top), which renders
   the same everywhere. Far things fade into the dark; passed things hide.
   fort.js drives it: Hall.render(progress 0..1).
   ============================================================ */
window.Hall = (() => {
  const SEG = 900;          // depth of one bay of the hall (one pair of mannequins)
  const FLOOR = 330;        // floor height (px below eye level)
  const WALL_X = 760;       // walls at ±WALL_X
  const H = 1250;           // wall height
  const TILE = 300;         // floor/wall tiles, so nothing big ever crosses the camera
  const VIEW = 560;         // the camera stops this far in front of each pair
  const PAIRS = Math.ceil(PRODUCTS.length / 2);
  const END_Z = -PAIRS * SEG - 900;      // on a tile boundary, so nothing intersects

  const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
  const smooth = u => u * u * (3 - 2 * u);
  const smoother = u => u * u * u * (u * (u * 6 - 15) + 10);

  let hall, world, amber, intro, captions = [], items = [], mannequins = [];
  let s = 1, side = 470, ready = false, shown = null;

  /* Camera path through the hall: progress → camera z (keys with short holds). */
  const views = Array.from({ length: PAIRS }, (_, i) => -i * SEG - SEG / 2 + VIEW);
  const KEYS = [[0, 1150], [0.07, 1100]];
  const bay = 0.78 / PAIRS;
  views.forEach((v, i) => {
    const t = 0.09 + bay * (i + 1);
    KEYS.push([t - bay * 0.28, v], [t, v - 40]); // arrive, then linger
  });
  KEYS.push([0.96, END_Z + 1150], [1, END_Z + 1100]);

  function cameraZ(p) {
    let i = 0;
    while (i < KEYS.length - 2 && p > KEYS[i + 1][0]) i++;
    const [p0, z0] = KEYS[i], [p1, z1] = KEYS[i + 1];
    return z0 + (z1 - z0) * smoother(clamp((p - p0) / Math.max(1e-6, p1 - p0)));
  }

  /* ---------- building the world ---------- */
  function add(cls, w, h, x, y, z, rot = "", html = "") {
    const el = document.createElement("div");
    el.className = cls;
    Object.assign(el.style, { width: w + "px", height: h + "px", marginLeft: -w / 2 + "px", marginTop: -h / 2 + "px" });
    if (html) el.innerHTML = html;
    el.style.zIndex = (cls.startsWith("hall-floor") || cls.startsWith("hall-ceil") || cls.startsWith("hall-wall") ? 0 : 2) * 10000 + 6000 + Math.round(z);
    world.appendChild(el);
    const it = { el, x, y, z, rot, layer: 2, half: 0, solid: false, fadeAt: 330, vis: "", op: "", tf: "", zi: -1 };
    items.push(it);
    return it;
  }

  // arches fill exactly the hall's cross-section (wall to wall, floor to ceiling)
  const ARCH = "M130 1250V541.6C130 302.4 526.8 192 750 100C973.2 192 1370 302.4 1370 541.6V1250";
  const ARCH_FRAME = `M0 0H1500V1250H0Z ${ARCH}Z`;
  const ARCH_LINE = "M160 1250V548C160 320 538 214 750 136C962 214 1340 320 1340 548V1250";
  const portalSVG = `<svg viewBox="0 0 1500 1250" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="hall-stone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a10"/><stop offset="1" stop-color="#4a2e1a"/></linearGradient></defs>
      <path d="${ARCH_FRAME}" fill="url(#hall-stone)" fill-rule="evenodd"/>
      <path d="${ARCH_LINE}" fill="none" stroke="#c99a45" stroke-opacity=".55" stroke-width="5"/>
      <path d="${ARCH}" fill="none" stroke="#120b06" stroke-width="14"/>
      <circle cx="750" cy="60" r="14" fill="#c99a45" opacity=".7"/>
    </svg>`;

  function mannequinSVG(p) {
    const tee = teeSVG(p).replace("<svg ", '<svg x="20" y="30" width="260" height="277" ');
    return `<svg class="mq-art" viewBox="0 0 300 560" aria-hidden="true">
      <defs><linearGradient id="mq-brass" x1="0" x2="1"><stop offset="0" stop-color="#7a5626"/><stop offset=".5" stop-color="#d9ae5c"/><stop offset="1" stop-color="#7a5626"/></linearGradient></defs>
      <rect x="146" y="290" width="8" height="176" fill="url(#mq-brass)"/>
      <rect x="134" y="16" width="32" height="40" rx="8" fill="#d8c7a3"/>
      <ellipse cx="150" cy="16" rx="16" ry="5" fill="#b9a47c"/>
      <path d="M95 282Q150 302 205 282L198 314Q150 328 102 314Z" fill="#cbb994"/>
      ${tee}
      <rect x="44" y="462" width="212" height="14" fill="#5a3a22"/>
      <rect x="52" y="476" width="196" height="84" fill="#24170d"/>
      <rect x="60" y="484" width="180" height="68" fill="none" stroke="#c99a45" stroke-opacity=".5"/>
    </svg>`;
  }

  function build() {
    hall = document.querySelector(".hall");
    if (!hall) return;
    hall.innerHTML = `
      <div class="hall-world"></div>
      <div class="hall-intro"><p class="pa">ਅੰਦਰ ਆਓ</p><h2>Come inside.</h2></div>
      <div class="hall-captions"></div>
      <div class="hall-amber" aria-hidden="true"></div>`;
    world = hall.querySelector(".hall-world");
    amber = hall.querySelector(".hall-amber");
    intro = hall.querySelector(".hall-intro");
    const capWrap = hall.querySelector(".hall-captions");

    const depth = -END_Z + 600;
    // floor (with a runner carpet), ceiling and walls, in tiles
    // tile boundaries line up with the arches (every 300 px), and tiles overlap by 2 px
    // so no plane ever cuts through another — that is what keeps the 3D clean
    const solid = it => { it.half = TILE / 2; it.solid = true; it.layer = 0; };
    for (let z = 600; z > END_Z; z -= TILE) {
      const zc = z - TILE / 2;
      solid(add("hall-floor", WALL_X * 2 - 20, TILE + 2, 0, FLOOR, zc, "rotateX(90deg)"));
      solid(add("hall-ceil", WALL_X * 2 - 20, TILE + 2, 0, FLOOR - H, zc, "rotateX(-90deg)"));
      solid(add("hall-wall", TILE + 2, H, -WALL_X, FLOOR - H / 2, zc, "rotateY(90deg)"));
      solid(add("hall-wall", TILE + 2, H, WALL_X, FLOOR - H / 2, zc, "rotateY(-90deg)"));
    }
    // arches between the bays, with lanterns on the walls
    for (let i = 0; i <= PAIRS; i++) {
      const z = -i * SEG;
      add("hall-portal", WALL_X * 2 - 20, H, 0, FLOOR - H / 2, z, "", portalSVG);
      if (i < PAIRS) {
        for (const sign of [-1, 1]) {
          add("hall-lamp", 240, 300, sign * (WALL_X - 120), FLOOR - 820, z - 120, "", '<span class="flame"></span>');
        }
      }
    }
    // the mannequins, a pair per bay
    PRODUCTS.forEach((p, i) => {
      const bayI = Math.floor(i / 2), sign = i % 2 ? 1 : -1;
      const z = -bayI * SEG - SEG / 2;
      const glow = add("hall-pool", 560, 380, 0, FLOOR - 1, z, "rotateX(90deg)");
      glow.layer = 1;
      const halo = add("hall-halo", 560, 820, 0, FLOOR - 424, z - 40);
      const mq = add("hall-mq", 340, 635, 0, FLOOR - 322, z, "",
        `${mannequinSVG(p)}<span class="mq-plate"><span class="mq-name">${p.name}</span><span class="mq-meta">${p.pa} · ${rupee(p.price)}</span></span>`);
      mq.el.setAttribute("role", "button");
      mq.el.setAttribute("tabindex", "-1");
      mq.el.setAttribute("aria-label", `View ${p.name}`);
      mq.el.addEventListener("click", () => window.openProduct && window.openProduct(i));
      [glow, halo, mq].forEach(it => (it.fadeAt = -300)); // pairs you have walked past fade away
      mannequins.push({ sign, parts: [glow, halo, mq] });
    });
    // end of the hall
    add("hall-end", WALL_X * 2 - 20, H, 0, FLOOR - H / 2, END_Z, "",
      `<div class="hall-end-inner">
         <p class="pa">ਵਿਰਾਸਤ</p>
         <h3>Every design,<br>all in one place.</h3>
         <a href="#collection" class="btn btn-gold">See the full collection</a>
       </div>`);

    // 2D captions for each pair (readable on every screen)
    for (let b = 0; b < PAIRS; b++) {
      const L = PRODUCTS[b * 2], R = PRODUCTS[b * 2 + 1];
      const cap = document.createElement("div");
      cap.className = "hall-cap";
      const one = (p, idx, dir) => p ? `<button class="hall-pick ${dir}" data-i="${idx}">
          <span class="hp-pa">${p.pa}</span><span class="hp-name">${p.name}</span><span class="hp-price">${rupee(p.price)} · View</span></button>` : "<span></span>";
      cap.innerHTML = one(L, b * 2, "l") + `<span class="hall-bay">${String(b + 1).padStart(2, "0")} / ${String(PAIRS).padStart(2, "0")}</span>` + one(R, b * 2 + 1, "r");
      cap.querySelectorAll(".hall-pick").forEach(btn => btn.addEventListener("click", () => window.openProduct(btn.dataset.i)));
      capWrap.appendChild(cap);
      captions.push(cap);
    }
    ready = true;
    resize();
  }

  function resize() {
    if (!ready) return;
    const w = hall.clientWidth || window.innerWidth, h = hall.clientHeight || window.innerHeight;
    const aspect = w / Math.max(1, h);
    s = aspect < 1 ? 0.62 : clamp(h / 900, 0.72, 1.15);
    side = aspect < 1 ? 300 : 470;
    for (const m of mannequins) {
      const [glow, halo, mq] = m.parts;
      glow.x = halo.x = mq.x = m.sign * side;
      mq.rot = `rotateY(${-m.sign * 24}deg)`;
      halo.rot = mq.rot;
    }
    items.forEach(it => (it.tf = ""));
  }

  const set = (it, vis, op) => {
    if (it.vis !== vis) { it.el.style.visibility = vis; it.vis = vis; }
    if (it.op !== op) { it.el.style.opacity = op; it.op = op; }
  };

  /* Draw the hall once, invisibly, just before the gate — so the first steps
     inside don't stutter while the browser prepares every surface. */
  let warmed = false;
  function prewarm() {
    if (!ready || warmed || shown) return;
    warmed = true;
    Object.assign(hall.style, { opacity: "0.01", visibility: "visible", pointerEvents: "none" });
    draw(0);
  }
  function cool() {
    if (!warmed || shown) return;
    warmed = false;
    hall.style.visibility = "hidden";
  }

  function render(p) {
    if (!ready) return;
    const on = p > 0;
    if (on !== shown) {
      hall.style.visibility = on || warmed ? "visible" : "hidden";
      hall.style.opacity = on ? "1" : warmed ? "0.01" : "1";
      hall.style.pointerEvents = on ? "auto" : "none";
      shown = on;
    }
    if (!on) return;
    draw(p);
  }

  function draw(p) {
    const cz = cameraZ(p);
    const sway = Math.sin(cz / 700) * 14;
    const bob = Math.sin(cz / 330) * 3;

    for (const it of items) {
      const zs = (it.z - cz) * s;                 // distance in front of the eye (negative = ahead)
      const near = zs + it.half * s;              // nearest edge
      if (near > (it.solid ? 860 : 640)) { set(it, "hidden", "0"); continue; }
      const far = clamp(1 - (-zs - 1300) / 1600);  // fog into the dark (also keeps the surface count low)
      const close = it.solid ? 1 : 1 - smooth(clamp((near - it.fadeAt) / 280));
      const op = far * close;
      if (op < 0.01) { set(it, "hidden", "0"); continue; }
      set(it, "visible", op.toFixed(3));
      // each plane gets its own projection from the shared camera…
      const tf = `perspective(900px) scale3d(${s}, ${s}, ${s}) translate3d(${(it.x - sway).toFixed(1)}px, ${(it.y + bob).toFixed(1)}px, ${(it.z - cz).toFixed(1)}px) ${it.rot}`;
      if (tf !== it.tf) { it.el.style.transform = tf; it.tf = tf; }
      // …and is stacked by distance: floor/walls, then light pools, then standing things
    }

    amber.style.opacity = (1 - smooth(clamp(p / 0.07))).toFixed(3);
    const introOp = smooth(clamp((p - 0.03) / 0.05)) * (1 - smooth(clamp((p - 0.12) / 0.05)));
    intro.style.opacity = introOp.toFixed(3);
    intro.style.visibility = introOp < 0.01 ? "hidden" : "visible";

    captions.forEach((c, i) => {
      const d = Math.abs(cz - views[i]);
      const op = 1 - smooth(clamp((d - 140) / 260));
      c.style.opacity = op.toFixed(3);
      c.style.visibility = op < 0.01 ? "hidden" : "visible";
      c.style.transform = `translate3d(0, ${((1 - op) * 14).toFixed(1)}px, 0)`;
    });
  }

  return { build, resize, render, prewarm, cool };
})();
