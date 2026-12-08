/* ============================================================
   VIRASAT — the footer: the fort doors swing shut as you reach the
   end of the page, and the footer appears on the closed gate.
   ============================================================ */
(() => {
  const run = document.querySelector(".door-run");
  if (!run) return;
  const left = run.querySelector(".door-left");
  const right = run.querySelector(".door-right");
  const info = run.querySelector(".footer-info");
  const gate = run.querySelector(".door-gate");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
  const smooth = u => u * u * (3 - 2 * u);
  let raf = 0;

  function frame() {
    raf = 0;
    const r = run.getBoundingClientRect();
    const span = Math.max(1, r.height - window.innerHeight);
    const q = clamp(-r.top / span);
    const e = reduce.matches ? 1 : smooth(clamp((q - 0.08) / 0.72));
    const angle = (1 - e) * 100;                 // open: swung inward, out of sight
    left.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
    right.style.transform = `rotateY(${(-angle).toFixed(2)}deg)`;
    info.style.opacity = reduce.matches ? 1 : clamp((q - 0.72) / 0.22).toFixed(3);
    gate.classList.toggle("shut", e > 0.995);
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
  window.addEventListener("scroll", wake, { passive: true });
  window.addEventListener("resize", wake);
  frame();
})();
