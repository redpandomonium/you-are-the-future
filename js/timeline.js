// Timeline: each drawing on the line grows when you hover over it or tap it, and its text opens below.
// Hovering previews an event; tapping or clicking keeps it open.
(function () {
  document.querySelectorAll(".timeline").forEach((line) => {
    line.classList.add("js");
    const wrap = document.createElement("div");
    wrap.className = "tl-wrap";
    line.before(wrap);
    wrap.append(line);
    const items = [...line.children];
    let pinned = 0;
    const show = (n) => items.forEach((li, i) => {
      li.classList.toggle("open", i === n);
      li.querySelector(".tl-point").setAttribute("aria-expanded", i === n);
    });
    items.forEach((li, i) => {
      const b = li.querySelector(".tl-point");
      b.addEventListener("click", () => { pinned = i; show(i); li.scrollIntoView({ block: "nearest", inline: "nearest" }); });
      li.addEventListener("mouseenter", () => show(i));
      li.addEventListener("mouseleave", () => show(pinned));
      b.addEventListener("keydown", (e) => {
        const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!k) return;
        e.preventDefault();
        const n = Math.max(0, Math.min(items.length - 1, i + k));
        pinned = n; show(n);
        items[n].querySelector(".tl-point").focus();
        items[n].scrollIntoView({ block: "nearest", inline: "center" });
      });
    });
    show(0);
  });
})();
