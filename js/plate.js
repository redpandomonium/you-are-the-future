// Plate page.
// Pledges: count the things the visitor checks off (remembered on this device).
// Build a better plate: tap a food to swap it for a better choice; swap all five to finish.
(function () {
  const KEY = "you-are-the-future:pledges";
  const boxes = [...document.querySelectorAll("[data-pledge]")];
  const count = document.getElementById("pledge-count");
  if (boxes.length) {
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
    const update = () => {
      const on = boxes.filter((b) => b.checked);
      count.textContent = on.length === boxes.length
        ? `All ${boxes.length} picked. That’s a whole new plate.`
        : `${on.length} of ${boxes.length} picked`;
      try { localStorage.setItem(KEY, JSON.stringify(on.map((b) => b.dataset.pledge))); } catch (e) {}
    };
    boxes.forEach((b) => { b.checked = saved.includes(b.dataset.pledge); b.addEventListener("change", update); });
    update();
  }

  const plate = document.getElementById("build-plate");
  if (plate) {
    const note = document.getElementById("bp-note");
    const swaps = [...plate.querySelectorAll(".swap")];
    swaps.forEach((b) => b.addEventListener("click", () => {
      if (b.getAttribute("aria-pressed") === "true") return;
      const img = b.querySelector("img");
      b.setAttribute("aria-pressed", "true");
      b.classList.add("flip");
      setTimeout(() => {
        img.src = img.dataset.newSrc;
        b.querySelector(".swap-label").textContent = b.dataset.new;
        b.classList.remove("flip");
      }, 200);
      const done = swaps.filter((s) => s.getAttribute("aria-pressed") === "true").length;
      note.textContent = done === swaps.length
        ? "Every food is swapped. You are the future."
        : `${b.dataset.why} (${done} of ${swaps.length} swapped)`;
      plate.classList.toggle("complete", done === swaps.length);
    }));
  }
})();
