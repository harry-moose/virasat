/* ============================================================
   VIRASAT — phulkari drawings
   Each [data-art] box gets a stitched pattern. Diamonds are split into
   quarters stitched in two directions, so the same silk shows two
   shades, just like real pat on khaddar.
   ============================================================ */
(() => {
  let uid = 0;
  const f = n => +n.toFixed(2);

  function kit() {
    const id = "pk" + uid++;
    const pats = new Map();
    // stitch fills: horizontal or vertical floss in a colour
    const fill = (c, dir = "h") => {
      const key = c + dir;
      if (!pats.has(key)) {
        const pid = `${id}-${pats.size}`;
        const line = dir === "h" ? "M0 1.9H4" : "M1.9 0V4";
        pats.set(key, { pid, svg: `<pattern id="${pid}" width="${dir === "h" ? 4 : 2.2}" height="${dir === "h" ? 2.2 : 4}" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="${c}"/><path d="${line}" stroke="#000" stroke-opacity=".2" stroke-width=".6"/>
          <path d="${dir === "h" ? "M0 .4H4" : "M.4 0V4"}" stroke="#fff" stroke-opacity=".18" stroke-width=".5"/></pattern>` });
      }
      return `url(#${pats.get(key).pid})`;
    };
    // a diamond made of four stitched quarters
    const diamond = (cx, cy, rx, ry, a, b = a) => {
      const N = [cx, cy - ry], E = [cx + rx, cy], S = [cx, cy + ry], W = [cx - rx, cy], C = [cx, cy];
      const tri = (p, q, fl) => `<path d="M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}L${cx} ${cy}Z" fill="${fl}"/>`;
      return tri(N, E, fill(a, "h")) + tri(E, S, fill(b, "v")) + tri(S, W, fill(a, "h")) + tri(W, N, fill(b, "v"));
    };
    const weave = (c, w, h) => `<rect width="${w}" height="${h}" fill="${c}"/><rect width="${w}" height="${h}" fill="url(#${id}-weave)"/>`;
    const defs = () => `<defs><pattern id="${id}-weave" width="3" height="3" patternUnits="userSpaceOnUse">
        <path d="M0 .75H3M.75 0V3" stroke="#000" stroke-opacity=".16" stroke-width=".5"/><path d="M0 2.25H3" stroke="#fff" stroke-opacity=".05" stroke-width=".5"/></pattern>
      <radialGradient id="${id}-mirror"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#b9c2c8"/><stop offset="1" stop-color="#5b646b"/></radialGradient>
      ${[...pats.values()].map(p => p.svg).join("")}</defs>`;
    return { id, fill, diamond, weave, defs };
  }
  const svg = (w, h, k, body) => `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${k.defs()}${body}</svg>`;

  const GOLD = "#e9a935", GOLD2 = "#f6c860", SAFFRON = "#e07a2a", RED = "#7c1d16", CRIMSON = "#a51f3a", PINK = "#d8668a", GREEN = "#3d7a4a", WHITE = "#efe6d4";

  // a bordered garden of diamonds
  function lattice(k, w, h, cell, a, b, eye) {
    let s = "";
    for (let y = 0, row = 0; y <= h + cell; y += cell / 2, row++) {
      for (let x = (row % 2) * cell / 2; x <= w + cell; x += cell) {
        s += k.diamond(x, y, cell / 2 - 1.4, cell / 2 - 1.4, a, b);
        if (eye) s += `<path d="M${x} ${y - cell * .12}L${x + cell * .12} ${y}L${x} ${y + cell * .12}L${x - cell * .12} ${y}Z" fill="${eye}"/>`;
      }
    }
    return s;
  }

  const ART = {
    bagh(w = 200, h = 200) {
      const k = kit(), cell = w / 6;
      let b = k.weave(RED, w, h) + lattice(k, w, h, cell, GOLD, GOLD2, RED);
      return svg(w, h, k, b);
    },
    vari(w = 200, h = 200) {
      const k = kit(), cell = w / 3;
      let b = k.weave(RED, w, h);
      for (let y = 0, row = 0; y <= h + cell; y += cell / 2, row++)
        for (let x = (row % 2) * cell / 2; x <= w + cell; x += cell) {
          b += k.diamond(x, y, cell / 2 - 2, cell / 2 - 2, GOLD, GOLD2);
          b += `<path d="M${x} ${y - cell * .3}L${x + cell * .3} ${y}L${x} ${y + cell * .3}L${x - cell * .3} ${y}Z" fill="${RED}"/>`;
          b += k.diamond(x, y, cell * .22, cell * .22, SAFFRON, GOLD);
          b += `<path d="M${x} ${y - cell * .07}L${x + cell * .07} ${y}L${x} ${y + cell * .07}L${x - cell * .07} ${y}Z" fill="${RED}"/>`;
        }
      return svg(w, h, k, b);
    },
    chope(w = 200, h = 200) {
      const k = kit();
      let b = k.weave(RED, w, h), t = "";
      // double running stitch: dashed outlines, same on both sides
      const run = d => `<path d="${d}" fill="none" stroke="${GOLD2}" stroke-width="1.6" stroke-dasharray="3 1.6" stroke-linecap="round"/>`;
      for (let x = 0; x < w; x += 20) { t += `M${x} 34L${x + 10} 16L${x + 20} 34`; t += `M${x} ${h - 34}L${x + 10} ${h - 16}L${x + 20} ${h - 34}`; }
      b += run(t) + run(`M0 38H${w}M0 ${h - 38}H${w}M0 12H${w}M0 ${h - 12}H${w}`);
      for (let x = 25; x < w; x += 50) b += run(`M${x} 80L${x + 12} 100L${x} 120L${x - 12} 100Z M${x} 88L${x + 6} 100L${x} 112L${x - 6} 100Z`);
      return svg(w, h, k, b);
    },
    thirma(w = 200, h = 200) {
      const k = kit(), cell = 50;
      let b = k.weave(WHITE, w, h);
      for (let y = 25, r = 0; y < h + 25; y += 50, r++)
        for (let x = 25; x < w + 25; x += 50) {
          b += k.diamond(x, y, 17, 17, CRIMSON, PINK);
          b += `<path d="M${x} ${y - 5}L${x + 5} ${y}L${x} ${y + 5}L${x - 5} ${y}Z" fill="${WHITE}"/>`;
          b += `<path d="M${x + 25} ${y + 25 - 6}L${x + 31} ${y + 25}L${x + 25} ${y + 31}L${x + 19} ${y + 25}Z" fill="${k.fill(CRIMSON)}"/>`;
        }
      return svg(w, h, k, b);
    },
    darshan(w = 200, h = 200) {
      const k = kit();
      let b = k.weave("#5a1414", w, h);
      const gate = (x, y, gw, gh) => {
        let s = `<rect x="${x}" y="${y + gh * .3}" width="${gw * .14}" height="${gh * .7}" fill="${k.fill(GOLD, "v")}"/>`;
        s += `<rect x="${x + gw * .86}" y="${y + gh * .3}" width="${gw * .14}" height="${gh * .7}" fill="${k.fill(GOLD, "v")}"/>`;
        s += `<path d="M${x} ${y + gh * .32}Q${x + gw / 2} ${y - gh * .12} ${x + gw} ${y + gh * .32}L${x + gw} ${y + gh * .2}Q${x + gw / 2} ${y - gh * .28} ${x} ${y + gh * .2}Z" fill="${k.fill(GOLD2)}"/>`;
        s += k.diamond(x + gw / 2, y + gh * .02, gw * .1, gw * .14, SAFFRON, GOLD);
        s += `<rect x="${x - gw * .06}" y="${y + gh}" width="${gw * 1.12}" height="${gh * .07}" fill="${k.fill(GOLD2)}"/>`;
        return s;
      };
      for (let row = 0; row < 2; row++) for (let i = 0; i < 3; i++) b += gate(14 + i * 64, 22 + row * 92, 44, 66);
      return svg(w, h, k, b);
    },
    sainchi(w = 200, h = 200) {
      const k = kit();
      let b = k.weave("#8a2a1c", w, h);
      const person = (x, y, c) => `<circle cx="${x}" cy="${y}" r="5" fill="${k.fill(c)}"/><path d="M${x - 8} ${y + 28}L${x} ${y + 6}L${x + 8} ${y + 28}Z" fill="${k.fill(c, "v")}"/><path d="M${x - 10} ${y + 13}H${x + 10}" stroke="${c}" stroke-width="2"/>`;
      const bird = (x, y, c) => `<path d="M${x - 12} ${y}Q${x} ${y - 10} ${x + 10} ${y - 2}L${x + 16} ${y - 6}L${x + 12} ${y + 2}Q${x} ${y + 8} ${x - 12} ${y}Z" fill="${k.fill(c)}"/><path d="M${x - 2} ${y + 4}V${y + 12}M${x + 4} ${y + 4}V${y + 12}" stroke="${c}" stroke-width="1.4"/>`;
      const tree = (x, y) => `<path d="M${x} ${y}V${y + 30}" stroke="${GREEN}" stroke-width="3"/>` + k.diamond(x, y, 12, 16, GREEN, "#5b9a5e");
      b += person(42, 28, GOLD) + person(100, 28, WHITE) + person(158, 28, GOLD);
      b += bird(42, 112, PINK) + tree(100, 98) + bird(160, 112, GOLD2);
      b += `<path d="M10 150H190" stroke="${GOLD}" stroke-width="1.5" stroke-dasharray="3 2"/>`;
      for (let x = 22; x < 200; x += 36) b += k.diamond(x, 172, 9, 9, GOLD, SAFFRON);
      return svg(w, h, k, b);
    },
    sheesha(w = 200, h = 200) {
      const k = kit();
      let b = k.weave("#151110", w, h);
      for (let y = 50; y < h; y += 100) for (let x = 50; x < w; x += 100) {
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4, px = x + Math.cos(a) * 26, py = y + Math.sin(a) * 26;
          b += k.diamond(px, py, 9, 9, i % 2 ? GREEN : GOLD, i % 2 ? "#5b9a5e" : GOLD2);
        }
        b += `<circle cx="${x}" cy="${y}" r="13" fill="${k.fill(SAFFRON)}"/><circle cx="${x}" cy="${y}" r="9" fill="url(#${k.id}-mirror)"/>`;
        b += `<circle cx="${x + 50}" cy="${y + 50}" r="7" fill="${k.fill(GOLD)}"/><circle cx="${x + 50}" cy="${y + 50}" r="4.5" fill="url(#${k.id}-mirror)"/>`;
      }
      return svg(w, h, k, b);
    },
    bawan(w = 200, h = 200) {
      const k = kit(), n = 7, s = w / n, cols = [GOLD, SAFFRON, CRIMSON, GREEN, WHITE, PINK, GOLD2];
      let b = k.weave(RED, w, h);
      let seed = 3; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
        const x = c * s + s / 2, y = r * s + s / 2, col = cols[(r * 3 + c) % cols.length], kind = Math.floor(rnd() * 4);
        b += `<rect x="${c * s + 1}" y="${r * s + 1}" width="${s - 2}" height="${s - 2}" fill="none" stroke="${GOLD}" stroke-opacity=".35" stroke-width=".6"/>`;
        if (kind === 0) b += k.diamond(x, y, s * .38, s * .38, col, GOLD2);
        if (kind === 1) for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b += k.diamond(x + dx * s * .2, y + dy * s * .2, s * .16, s * .16, col);
        if (kind === 2) b += `<rect x="${x - s * .3}" y="${y - s * .3}" width="${s * .6}" height="${s * .6}" fill="${k.fill(col)}"/>` + k.diamond(x, y, s * .2, s * .2, RED);
        if (kind === 3) b += k.diamond(x, y, s * .4, s * .2, col, GOLD) + k.diamond(x, y, s * .2, s * .4, GOLD2, col);
      }
      return svg(w, h, k, b);
    },
    cloth(w = 320, h = 180) {
      const k = kit();
      let b = k.weave("#8f2a1d", w, h);
      b += `<path d="M0 ${h * .62}C${w * .3} ${h * .5} ${w * .6} ${h * .78} ${w} ${h * .6}V${h}H0Z" fill="#6e1f16"/>`;
      b += `<path d="M0 ${h * .62}C${w * .3} ${h * .5} ${w * .6} ${h * .78} ${w} ${h * .6}" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="2"/>`;
      // a fringe of loose threads on the edge
      for (let x = 6; x < w; x += 7) b += `<path d="M${x} ${h}l${(x % 3) - 1} -10" stroke="#a33a2a" stroke-width="1.2"/>`;
      return svg(w, h, k, b);
    },
    thread(w = 320, h = 180) {
      const k = kit();
      let b = `<rect width="${w}" height="${h}" fill="#1a130d"/>`;
      [GOLD, SAFFRON, WHITE, CRIMSON, GREEN, GOLD2].forEach((c, i) => {
        const y = 28 + i * 25;
        for (let j = 0; j < 7; j++) {
          const o = j * 1.6 - 5;
          b += `<path d="M-10 ${y + o}C${w * .25} ${y - 20 + o} ${w * .5} ${y + 22 + o} ${w * .75} ${y + o}S${w + 10} ${y - 8 + o} ${w + 10} ${y + o}" fill="none" stroke="${c}" stroke-opacity="${.55 + (j % 3) * .15}" stroke-width="1.2"/>`;
        }
      });
      return svg(w, h, k, b);
    },
    stitch(w = 320, h = 180) {
      const k = kit();
      let b = k.weave("#7c1d16", w, h);
      const cx = w / 2, cy = h / 2, r = 62;
      // half the diamond stitched (two directions), the rest still to do
      b += `<path d="M${cx} ${cy - r}L${cx + r} ${cy}L${cx} ${cy}Z" fill="${k.fill(GOLD, "h")}"/>`;
      b += `<path d="M${cx + r} ${cy}L${cx} ${cy + r}L${cx} ${cy}Z" fill="${k.fill(GOLD2, "v")}"/>`;
      b += `<path d="M${cx} ${cy - r}L${cx - r} ${cy}L${cx} ${cy + r}" fill="none" stroke="${GOLD2}" stroke-opacity=".45" stroke-dasharray="2 3"/>`;
      for (let i = 0; i < 4; i++) b += `<path d="M${cx - 4 - i * 9} ${cy - 6 - i * 9}H${cx}" stroke="${GOLD2}" stroke-width="1.4" opacity="${1 - i * .2}"/>`;
      // the needle and its thread
      b += `<path d="M${cx - 50} ${cy - 44}L${cx + 80} ${cy - 70}" stroke="#d9dde0" stroke-width="2.2" stroke-linecap="round"/>`;
      b += `<path d="M${cx + 80} ${cy - 70}C${cx + 120} ${cy - 80} ${cx + 110} ${cy - 20} ${cx + 140} ${cy - 30}" fill="none" stroke="${GOLD2}" stroke-width="1.4"/>`;
      return svg(w, h, k, b);
    },
  };

  document.querySelectorAll("[data-art]").forEach(el => {
    const name = el.dataset.art;
    if (el.classList.contains("pk-hero-art")) el.innerHTML = ART[name](400, 500);
    else el.innerHTML = ART[name]();
  });

  // page bits: nav menu + year
  const nav = document.querySelector(".nav"), toggle = document.querySelector(".nav-toggle");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  document.getElementById("year").textContent = new Date().getFullYear();
})();
