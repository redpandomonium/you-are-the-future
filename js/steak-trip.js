// Beef page: a bar pinned to the top of the screen. As you scroll down the page,
// the steak moves from the pasture to your plate and the stop it has reached lights up.
(function () {
  const trip = document.getElementById("trip");
  if (!trip) return;
  const now = document.getElementById("trip-now");
  const stops = [...trip.querySelectorAll("[data-stop]")];
  const main = document.querySelector("main");
  let last = -1;

  function update() {
    const start = main.offsetTop;
    const end = main.offsetTop + main.offsetHeight - innerHeight;
    const t = Math.max(0, Math.min(1, (scrollY - start) / Math.max(1, end - start)));
    trip.style.setProperty("--p", t);
    const i = Math.round(t * (stops.length - 1));
    if (i !== last) {
      stops.forEach((s, k) => s.classList.toggle("reached", k <= i));
      now.textContent = stops[i].dataset.stop;
      last = i;
    }
  }
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();

  // The diet bars grow when they scroll into view.
  const chart = document.querySelector(".diet-chart");
  if (chart) new IntersectionObserver((e, o) => {
    if (e[0].isIntersecting) { chart.classList.add("grown"); o.disconnect(); }
  }, { threshold: 0.4 }).observe(chart);
})();
