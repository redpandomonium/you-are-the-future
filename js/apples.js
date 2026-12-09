// Hangs apples in the trees. Click one and it falls, bounces and stays on the ground.
(() => {
  // Positions are percentages of each tree: [from the left, from the top].
  const spots = {
    left:  [[16, 9], [54, 15], [28, 25], [72, 33], [34, 42]],
    right: [[62, 8], [26, 17], [58, 27], [12, 35], [50, 44]]
  };
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  function drop(apple) {
    if (apple.classList.contains("fallen")) return;
    const before = apple.getBoundingClientRect().top;
    apple.classList.add("fallen");
    apple.setAttribute("aria-disabled", "true");
    if (still.matches) return;

    // It already sits on the ground now, so animate it from where it was.
    const height = apple.getBoundingClientRect().top - before;
    const at = (up, turn, offset, easing) => ({ transform: `translateY(${-up}px) rotate(${turn}deg)`, offset, easing });
    apple.animate([
      at(height, 0, 0, "cubic-bezier(.5, 0, 1, .6)"),
      at(0, 50, .5, "cubic-bezier(0, .5, .5, 1)"),
      at(height * .16, 30, .67, "cubic-bezier(.5, 0, 1, .5)"),
      at(0, 12, .83, "cubic-bezier(0, .5, .5, 1)"),
      at(height * .03, 4, .92, "cubic-bezier(.5, 0, 1, .5)"),
      at(0, 0, 1)
    ], { duration: 500 + Math.sqrt(Math.max(height, 0)) * 38 });
  }

  for (const [side, list] of Object.entries(spots)) {
    const tree = document.querySelector(`.tree.${side}`);
    for (const [x, y] of list) {
      const apple = document.createElement("button");
      apple.type = "button";
      apple.className = "apple";
      apple.setAttribute("aria-label", "Drop an apple");
      apple.style.setProperty("--x", `${x}%`);
      apple.style.setProperty("--y", `${y}%`);
      apple.innerHTML = '<img src="art/apple.png" alt="">';
      apple.addEventListener("click", () => drop(apple));
      tree.append(apple);
    }

    // Each ring is centred a little below the apple's middle, so more leaves cover the stem.
    // An apple is var(--apple)% of the tree wide, and the tree is 2.4 times taller than wide.
    const leaves = document.createElement("div");
    leaves.className = "leaves";
    leaves.style.mask = list.map(([x, y]) =>
      `radial-gradient(calc(var(--apple) * .62%) calc(var(--apple) * .3%) at calc(${x}% + var(--apple) * .5%) calc(${y}% + var(--apple) * .3%),` +
      " transparent 62%, #000 84%, #000 99%, transparent 100%)"
    ).join(", ");
    tree.append(leaves);
  }
})();
