// One loop of the sky is twice as wide as it is tall (the painting plus its mirror image).
(() => {
  const sky = document.querySelector(".sky");
  const fit = () => sky.style.setProperty("--loop", `${sky.offsetHeight * 2}px`);
  new ResizeObserver(fit).observe(sky);
  fit();
})();
