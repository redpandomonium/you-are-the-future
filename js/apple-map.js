// The apple's trip: draws the route and moves the apple along it, showing each stop as it passes.
(function () {
  const map = document.getElementById("apple-map");
  if (!map) return;
  const route = map.querySelector(".route");
  const apple = map.querySelector(".traveler");
  const stops = [...map.querySelectorAll(".stop")];
  const replay = document.getElementById("apple-replay");
  const total = route.getTotalLength();
  const DURATION = 7000;
  const SIZE = 44;

  // How far along the route each stop sits.
  const at = stops.map((s) => {
    const x = +s.dataset.x, y = +s.dataset.y;
    let best = 0, bestD = Infinity;
    for (let l = 0; l <= total; l += 2) {
      const p = route.getPointAtLength(l), d = (p.x - x) ** 2 + (p.y - y) ** 2;
      if (d < bestD) { bestD = d; best = l; }
    }
    return best;
  });

  route.style.strokeDasharray = total;
  function place(len) {
    const p = route.getPointAtLength(len);
    apple.setAttribute("x", p.x - SIZE / 2);
    apple.setAttribute("y", p.y - SIZE * 0.8);
    route.style.strokeDashoffset = total - len;
    stops.forEach((s, i) => s.classList.toggle("shown", len >= at[i] - 1));
  }

  let raf;
  function play() {
    cancelAnimationFrame(raf);
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / DURATION);
      const ease = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      place(ease * total);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { place(total); }
  else {
    place(0);
    new IntersectionObserver((entries, obs) => {
      if (entries[0].isIntersecting) { play(); obs.disconnect(); }
    }, { threshold: 0.5 }).observe(map);
  }
  replay.addEventListener("click", play);
})();
