// Dairy page.
// The scale: each loan condition the visitor clicks drops a weight on the farmers' side and tips the beam.
// The cartons: hover or tap one to see where the money goes.
(function () {
  const box = document.getElementById("scale");
  if (box) {
    const load = document.getElementById("farm-load");
    const note = document.getElementById("scale-note");
    const buttons = [...box.querySelectorAll(".conditions button")];
    const tilt = (n) => box.style.setProperty("--tilt", `${-12 + n * 8}deg`);
    tilt(0);
    buttons.forEach((b) => b.addEventListener("click", () => {
      b.disabled = true;
      const w = document.createElement("span");
      w.className = "weight";
      w.textContent = b.dataset.cond;
      load.append(w);
      const n = load.children.length;
      tilt(n);
      note.textContent = n === buttons.length
        ? `${b.dataset.why} All three conditions now weigh on Jamaican farmers, and Jamaica still paid back far more than it borrowed.`
        : b.dataset.why;
    }));
  }

  document.querySelectorAll(".carton").forEach((c) => {
    const set = (on) => c.setAttribute("aria-expanded", on);
    c.addEventListener("click", () => set(c.getAttribute("aria-expanded") !== "true"));
    c.addEventListener("mouseenter", () => set(true));
    c.addEventListener("mouseleave", () => set(false));
  });
})();
