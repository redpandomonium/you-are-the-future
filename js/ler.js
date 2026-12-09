// LER = the sum, over every crop, of (yield grown together / yield grown alone).
(() => {
  const $ = id => document.getElementById(id);
  const names = LER_DATA.crops;
  const keys = Object.keys(names);
  const pct = x => `${Math.round(x * 100)}%`;
  let choice = null;

  // Squash goes at the back, then corn, with beans climbing in front.
  const art = ["squash", "corn", "beans"].map(k => `<img data-crop="${k}" src="../art/${k}.png" alt="">`).join("");
  $("plot").innerHTML = `<div class="mound">${art}</div>`.repeat(12);

  const options = [...keys.map(k => [k, `${names[k]} alone`]), ["all", "All three together"]];
  const buttons = options.map(([key, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => { choice = key; render(); });
    $("crop-buttons").append(button);
    return [key, button];
  });

  const slider = $("corn-share");
  const { low, high, start } = LER_DATA.cornEstimate;
  Object.assign(slider, { min: low * 100, max: high * 100, step: 1, value: start * 100 });
  slider.addEventListener("input", render);

  function render() {
    buttons.forEach(([key, b]) => b.setAttribute("aria-pressed", key === choice));
    const mix = choice === "all" ? keys : choice ? [choice] : [];
    document.querySelectorAll("#plot img").forEach(img => img.classList.toggle("planted", mix.includes(img.dataset.crop)));
    $("plot").setAttribute("aria-label", mix.length ? `Plot planted with ${mix.map(k => names[k]).join(", ")}` : "Empty plot");
    $("corn-control").hidden = choice !== "all";
    $("ler-math").innerHTML = $("land").innerHTML = "";

    if (!mix.length) {
      $("ler-value").textContent = "–";
      $("ler-meaning").textContent = "Pick a way to plant the field.";
      return;
    }
    if (mix.length === 1) {
      $("ler-value").textContent = "1.00";
      $("ler-meaning").textContent = `${names[choice]} grown by itself is the baseline: it gets the whole field, so its LER is always 1.`;
      return;
    }

    const share = { ...LER_DATA.together, corn: slider.value / 100 };
    $("corn-value").textContent = pct(share.corn);
    const ler = keys.reduce((sum, k) => sum + share[k], 0);
    const shown = ler.toFixed(2);
    $("ler-value").textContent = shown;
    $("ler-meaning").textContent = `Growing the same harvest in separate fields would take ${pct(ler - 1)} more land.`;

    // Land needed for the same harvest, drawn to scale.
    const full = Math.max(1.6, ler);
    const bar = (label, parts) => `<p>${label}</p><div class="bar">${parts.map(([crop, size]) =>
      `<span class="${crop}" style="width:${size / full * 100}%">${names[crop] || "All three"}</span>`).join("")}</div>`;
    $("land").innerHTML =
      bar("Grown together: 1 acre", [["mixed", 1]]) +
      bar(`Grown apart: ${shown} acres`, keys.map(k => [k, share[k]]));

    $("ler-math").innerHTML = keys.map(k =>
      `<p>${names[k]}: grew ${pct(share[k])} of its harvest alone${k === "corn" ? " (estimated)" : ""} = ${share[k].toFixed(2)}</p>`
    ).join("") + `<p><strong>Added together: ${shown}</strong></p>`;
  }

  render();
})();
