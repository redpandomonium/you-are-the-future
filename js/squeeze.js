// Chicken page: the Great Squeeze loop. "Next step" moves the chicken around the loop forever;
// after one full lap, "Break the cycle" appears and lets the visitor out.
(function () {
  const box = document.getElementById("squeeze");
  if (!box) return;
  const steps = [...box.querySelectorAll(".loop-steps li")];
  const bird = box.querySelector(".loop-bird");
  const laps = document.getElementById("loop-laps");
  const next = document.getElementById("loop-next");
  const brk = document.getElementById("loop-break");
  const out = document.getElementById("loop-out");
  let at = 0, lap = 0;

  function show() {
    steps.forEach((li, i) => li.classList.toggle("here", i === at));
    box.style.setProperty("--at", at);
    laps.textContent = lap;
  }
  next.addEventListener("click", () => {
    at = (at + 1) % steps.length;
    if (at === 0) lap++;
    if (lap >= 1) brk.hidden = false;
    show();
  });
  brk.addEventListener("click", () => {
    box.classList.add("broken");
    next.hidden = brk.hidden = true;
    out.hidden = false;
    out.focus();
  });
  out.tabIndex = -1;
  show();
})();
