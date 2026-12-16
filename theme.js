/* ============================================================
   VIRASAT — day / night switch
   Loaded in <head> so the saved theme applies before the page paints.
   Night is the default; the choice is remembered on this device.
   ============================================================ */
(() => {
  const KEY = "virasat-theme";
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  // a link can ask for a theme: virasatpanjab.com/?theme=day
  const asked = new URLSearchParams(location.search).get("theme");
  if (asked === "day" || asked === "night") {
    saved = asked;
    try { localStorage.setItem(KEY, asked); } catch (e) {}
  }
  if (saved === "day") root.dataset.theme = "day";

  function sync() {
    const day = root.dataset.theme === "day";
    document.querySelectorAll(".theme-toggle").forEach(b => {
      b.setAttribute("aria-pressed", day);
      b.setAttribute("aria-label", day ? "Switch to night theme" : "Switch to day theme");
      b.title = day ? "Night" : "Day";
    });
  }
  function toggle() {
    const day = root.dataset.theme !== "day";
    root.classList.add("theme-anim");                    // a soft fade between the two
    if (day) root.dataset.theme = "day"; else delete root.dataset.theme;
    try { localStorage.setItem(KEY, day ? "day" : "night"); } catch (e) {}
    sync();
    clearTimeout(toggle.t);
    toggle.t = setTimeout(() => root.classList.remove("theme-anim"), 700);
  }
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".theme-toggle").forEach(b => b.addEventListener("click", toggle));
    sync();
  });
})();
