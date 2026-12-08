/* ============================================================
   VIRASAT — the journey
   One continuous camera move driven by the scroll.

   Part 1 (outside): the wide fort at dusk → the chhatri → the Virasat
   plaque → the jharokha → the gate → through the lit archway.
   Part 2 (inside): the hall with the shirts on mannequins (hall.js).

   Outside, the camera is each layer's SVG viewBox (crisp at any zoom);
   the far layers zoom a little less, for gentle depth. Scroll is
   smoothed (time-based) and styles are written only when they change.
   ============================================================ */
(() => {
  const run = document.querySelector(".fort-run");
  if (!run) return;
  const stage = run.querySelector(".fort-stage");
  const layers = [...run.querySelectorAll(".fort-layer")].map(el => ({ el, k: Number(el.dataset.k), last: "" }));
  const fade = run.querySelector(".fort-fade");
  const cue = run.querySelector(".fort-cue");
  const doors = run.querySelector("#gate-doors");
  const chapterNav = run.querySelector(".fort-chapters");
  const chapters = [...chapterNav.querySelectorAll("button")];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const W0 = 1440;
  const FORT_END = 0.42;    // share of the scroll spent outside; the rest is the hall
  const Hall = window.Hall;

  /* Points of interest, in the drawing's units (1440 × 900).
     fit: "cover" fills the screen, "mix" keeps the subject in frame on phones too.
     framed: nudge the subject up (and right on wide screens) to leave room for the caption.
     low: the subject sits below centre instead, for a caption at the top. */
  const POI = {
    wide:     { x: 720,  y: 450, z: 1,   fit: "cover", wide: true },
    chhatri:  { x: 143,  y: 690, z: 4.2, fit: "mix",   framed: true },
    plaque:   { x: 715,  y: 688, z: 5,   fit: "mix",   framed: true, low: true },
    jharokha: { x: 1309, y: 722, z: 3.6, fit: "mix",   framed: true },
    gate:     { x: 715,  y: 735, z: 2.3, fit: "mix" },
    dive:     { x: 715,  y: 838, z: 40,  fit: "cover" },
  };

  /* Outside progress → where the camera is. Repeated stops are short holds
     that keep drifting in a little so the frame never looks frozen. */
  const TIMELINE = [
    [0.00, "wide", 1], [0.04, "wide", 0.985],
    [0.20, "chhatri", 1], [0.31, "chhatri", 0.95],
    [0.42, "plaque", 1], [0.53, "plaque", 0.95],
    [0.64, "jharokha", 1], [0.75, "jharokha", 0.95],
    [0.84, "gate", 1], [0.88, "gate", 0.96],
    [0.985, "dive", 1], [1.00, "dive", 1],
  ];

  const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
  const smoother = u => u * u * u * (u * (u * 6 - 15) + 10);
  const smooth = u => u * u * (3 - 2 * u);
  const easeOutQuart = u => 1 - Math.pow(1 - u, 4);

  /* ---------- stars, once ---------- */
  const stars = run.querySelector("#stars");
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  let starMarkup = "";
  for (let i = 0; i < 90; i++) {
    const x = -900 + rand() * 3240, y = -1100 + rand() * 1550;
    starMarkup += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(0.6 + rand() * 1.1).toFixed(2)}" opacity="${(0.25 + rand() * 0.6).toFixed(2)}"/>`;
  }
  stars.innerHTML = starMarkup;

  /* ---------- camera keys for the current screen shape ---------- */
  let keys = [];
  let aspect = 1.6;
  function buildKeys() {
    aspect = stage.clientWidth / Math.max(1, stage.clientHeight);
    keys = TIMELINE.map(([p, name, drift]) => {
      const poi = POI[name];
      const z = poi.wide && aspect < 0.8 ? 0.8 : poi.z;
      const sw = 1440 / z, sh = 900 / z;            // the subject's box
      const coverW = aspect >= 1.6 ? sw : sh * aspect;
      const meetW = aspect >= 1.6 ? sh * aspect : sw;
      let w = poi.fit === "cover" ? coverW : Math.sqrt(coverW * meetW);
      w *= drift;
      const h = w / aspect;
      let x = poi.x, y = poi.y;
      if (poi.wide) y = 900 - h / 2;                 // horizon sits on the bottom edge
      if (poi.framed) {
        y += poi.low ? -h * 0.14 : h * 0.09;
        if (aspect > 1.1) x -= w * 0.18;
      }
      return { p, x, y, lw: Math.log(w) };
    });
  }

  function cameraAt(p) {
    let i = 0;
    while (i < keys.length - 2 && p > keys[i + 1].p) i++;
    const a = keys[i], b = keys[i + 1];
    const e = smoother(clamp((p - a.p) / Math.max(1e-6, b.p - a.p)));
    // long pans pull back a little in the middle, like a real camera move
    const dist = Math.hypot(b.x - a.x, b.y - a.y);
    const avgW = Math.exp((a.lw + b.lw) / 2);
    const dip = Math.log(1 + 0.9 * Math.min(1, dist / avgW));
    return {
      x: a.x + (b.x - a.x) * e,
      y: a.y + (b.y - a.y) * e,
      lw: a.lw + (b.lw - a.lw) * e + dip * Math.sin(Math.PI * e),
    };
  }

  /* ---------- captions: words flip up out of focus, leave by going soft ---------- */
  function splitWords(el) {
    el.innerHTML = el.textContent.trim().split(/\s+/)
      .map(w => `<span class="w">${w}</span>`).join(" ");
  }
  const beats = [...stage.querySelectorAll(".fort-intro, .fort-beat")].map(el => {
    el.querySelectorAll("[data-split]").forEach(splitWords);
    const [a, b] = el.dataset.in.split(",").map(Number);
    const [c, d] = el.dataset.out.split(",").map(Number);
    return { el, a, b, c, d, label: el.querySelector(".fort-label"), words: [...el.querySelectorAll(".w")] };
  });

  const cache = new WeakMap();
  function put(el, prop, value) {
    let c = cache.get(el);
    if (!c) cache.set(el, (c = {}));
    if (c[prop] === value) return;
    c[prop] = value;
    el.style.setProperty(prop, value);
  }

  function renderOutside(p) {
    const cam = cameraAt(p);
    for (const L of layers) {
      const w = Math.exp(L.k * cam.lw + (1 - L.k) * Math.log(W0));
      const h = w / aspect;
      const vb = `${(cam.x - w / 2).toFixed(2)} ${(cam.y - h / 2).toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)}`;
      if (vb !== L.last) { L.el.setAttribute("viewBox", vb); L.last = vb; }
    }

    for (const b of beats) {
      const span = b.b - b.a;
      let shown = 0;
      if (b.label) {
        const e = easeOutQuart(clamp((p - b.a) / span));
        shown = Math.max(shown, e);
        put(b.label, "opacity", e.toFixed(3));
        put(b.label, "letter-spacing", `${(0.26 + 0.3 * (1 - e)).toFixed(3)}em`);
      }
      b.words.forEach((w, i) => {
        const e = easeOutQuart(clamp((p - b.a - 0.012 - i * 0.0035) / span));
        shown = Math.max(shown, e);
        const inv = 1 - e;
        put(w, "opacity", Math.pow(e, 1.25).toFixed(3));
        put(w, "transform", inv < 0.001 ? "none" : `translate3d(0, ${(0.3 * inv).toFixed(3)}em, 0)`);
        put(w, "filter", inv * 10 < 0.05 ? "none" : `blur(${(inv * 10).toFixed(2)}px)`);
      });
      if (!b.label && !b.words.length) shown = 1;
      const x = smooth(clamp((p - b.c) / (b.d - b.c)));
      const op = 1 - x;
      put(b.el, "opacity", op.toFixed(3));
      put(b.el, "filter", x < 0.02 || op < 0.01 ? "none" : `blur(${(x * 8).toFixed(2)}px)`);
      put(b.el, "transform", x < 0.001 ? "none" : `translate3d(0, ${(-x * 12).toFixed(2)}px, 0)`);
      put(b.el, "visibility", op < 0.003 || shown < 0.003 ? "hidden" : "visible");
    }

    put(doors, "opacity", (1 - smooth(clamp((p - 0.885) / 0.05))).toFixed(3)); // the doors open into light
    put(fade, "opacity", smooth(clamp((p - 0.92) / 0.075)).toFixed(3));       // …and the light fills the screen
    put(cue, "opacity", (1 - clamp(p / 0.02)).toFixed(3));
    chapters.forEach((c, i) => {
      const lo = [0.15, 0.37, 0.59, 0.79][i], hi = [0.37, 0.59, 0.79, 0.93][i];
      c.classList.toggle("on", p >= lo && p < hi);
    });
    put(chapterNav, "opacity", (clamp((p - 0.08) / 0.05) * (1 - clamp((p - 0.9) / 0.04))).toFixed(3));
  }

  function render(p) {
    const outside = clamp(p / FORT_END);
    const inside = clamp((p - FORT_END) / (1 - FORT_END));
    stage.classList.toggle("inside", inside > 0.08);   // stop drawing the outside once we're in
    if (inside <= 0.08) renderOutside(outside);
    Hall && Hall.render(inside);
  }

  /* ---------- scroll → progress, smoothed ---------- */
  let cur = 0, target = 0, last = 0, raf = 0, first = true;
  const TAU = 0.18;
  function readTarget() {
    const r = run.getBoundingClientRect();
    const span = Math.max(1, r.height - stage.clientHeight);
    return clamp(-r.top / span);
  }
  function tick(now) {
    raf = 0;
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
    last = now;
    target = readTarget();
    if (first) { cur = target; first = false; }
    cur += (target - cur) * (1 - Math.exp(-dt / TAU));
    if (Math.abs(target - cur) < 5e-5) cur = target;
    render(cur);
    if (cur !== target) raf = requestAnimationFrame(tick);
    else last = 0;
  }
  const wake = () => { if (!raf && !reduce.matches) raf = requestAnimationFrame(tick); };

  chapters.forEach(c => c.addEventListener("click", () => {
    const span = run.offsetHeight - stage.clientHeight;
    window.scrollTo({ top: run.offsetTop + Number(c.dataset.go) * FORT_END * span, behavior: "smooth" });
  }));

  function setup() {
    run.classList.toggle("still", reduce.matches);
    buildKeys();
    Hall && Hall.resize();
    layers.forEach(L => (L.last = ""));
    if (reduce.matches) { render(0); return; }
    wake();
  }
  Hall && Hall.build();
  window.addEventListener("scroll", wake, { passive: true });
  window.addEventListener("resize", setup);
  reduce.addEventListener("change", setup);
  setup();
})();
