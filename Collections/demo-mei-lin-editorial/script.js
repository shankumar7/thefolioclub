// Filter buttons + a simple lightbox. No dependencies.
const buttons = document.querySelectorAll(".filters button");
const figures = document.querySelectorAll("#grid figure");
buttons.forEach((btn) =>
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.toggle("active", b === btn));
    const f = btn.dataset.filter;
    figures.forEach((fig) => fig.classList.toggle("hide", f !== "all" && fig.dataset.kind !== f));
  })
);

const box = document.getElementById("lightbox");
figures.forEach((fig) =>
  fig.addEventListener("click", () => {
    const ph = box.querySelector(".ph");
    ph.style.cssText = fig.getAttribute("style");
    box.querySelector("p").innerHTML = fig.querySelector("figcaption").innerHTML;
    box.hidden = false;
  })
);
box.addEventListener("click", () => (box.hidden = true));
document.addEventListener("keydown", (e) => e.key === "Escape" && (box.hidden = true));
