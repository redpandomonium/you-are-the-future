// The path through the site: each food unlocks in this order, then the plate.
// To change the order, reorder this list.
const ORDER = ["vegetable", "fruit", "beef", "chicken", "dairy"];
const NAMES = { vegetable: "the vegetable", fruit: "the fruit", beef: "the beef", chicken: "the chicken", dairy: "the dairy" };
// What leaves the background along with each food. The sky also darkens one step per food.
const SCENERY = { vegetable: ".corn-ground", fruit: ".tree", beef: ".ground" };
const SAVED = "you-are-the-future";   // remembers finished foods in this browser
const JUST = "you-are-the-future:just"; // the food that was just finished, so it can disappear

const finished = () => new Set(JSON.parse(localStorage.getItem(SAVED) || "[]"));

// Section pages: the button at the bottom clears that food from the plate.
document.querySelectorAll("[data-finish]").forEach(link => link.addEventListener("click", () => {
  const done = finished();
  done.add(link.dataset.finish);
  localStorage.setItem(SAVED, JSON.stringify([...done]));
  sessionStorage.setItem(JUST, link.dataset.finish);
}));
document.querySelectorAll("[data-restart], #restart a").forEach(link => link.addEventListener("click", () => {
  localStorage.removeItem(SAVED);
  sessionStorage.removeItem(JUST);
}));

// Home page: dim what's not reached yet, pulse what's next, remove what's done.
const table = document.querySelector(".table");
if (table) {
  const done = finished();
  const just = sessionStorage.getItem(JUST);
  sessionStorage.removeItem(JUST);
  const next = ORDER.find(k => !done.has(k));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const lock = link => {
    link.classList.add("locked");
    link.setAttribute("aria-disabled", "true");
    link.tabIndex = -1;
    link.addEventListener("click", event => event.preventDefault());
  };

  const fadeOut = (el, delay) => el.animate([{ opacity: 1 }, { opacity: 0 }],
    { duration: 1400, delay, easing: "ease-in-out", fill: "forwards" }).finished.then(() => el.classList.add("gone"));

  for (const key of ORDER) {
    const food = table.querySelector(`.food.${key}`);
    const scenery = SCENERY[key] ? [...document.querySelectorAll(SCENERY[key])] : [];
    if (done.has(key)) {
      if (key === just && !still) {
        food.animate(
          [{ opacity: 1, transform: "translate(-50%, -50%)" },
           { opacity: 0, transform: "translate(-50%, -90%) scale(.6)" }],
          { duration: 900, delay: 300, easing: "ease-in", fill: "forwards" }
        ).finished.then(() => food.classList.add("gone"));
        scenery.forEach(el => fadeOut(el, 700));
      } else {
        food.classList.add("gone");
        scenery.forEach(el => el.classList.add("gone"));
      }
    } else if (key === next) {
      food.classList.add("up-next");
    } else {
      lock(food);
    }
  }

  // The sky darkens a step with each finished food, until only black is left.
  const sky = document.querySelector(".sky");
  const light = n => `brightness(${1 - n / ORDER.length})`;
  sky.style.filter = light(done.size);
  if (just && !still) sky.animate([{ filter: light(done.size - 1) }, { filter: light(done.size) }], { duration: 1800, delay: 500, easing: "ease-in-out", fill: "backwards" });

  const plate = table.querySelector(".platter");
  if (next) lock(plate); else plate.classList.add("up-next");

  // The reveal: once the plate is empty, the title appears.
  if (!next) {
    const show = () => {
      document.getElementById("reveal").classList.add("shown");
      document.title = "You are the future.";
    };
    if (just && !still) setTimeout(show, 1400); else show();
  }

  document.getElementById("hint").textContent =
    !done.size ? `Start with ${NAMES[next]}.` :
    next ? `Next: ${NAMES[next]}.` :
    "Select your destiny.";
  document.getElementById("restart").hidden = !done.size;
}
