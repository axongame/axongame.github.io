// Pictures open over the page; without this script each one opens as its own file.
const view = document.getElementById("view");
const big = view.querySelector("img");
const shots = [...document.querySelectorAll(".shot")];
let at = 0;

function show(i) {
  at = (i + shots.length) % shots.length;
  big.src = shots[at].href;
  big.alt = shots[at].querySelector("img").alt;
}

shots.forEach((shot, i) => shot.addEventListener("click", e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  show(i);
  view.showModal();
}));
view.addEventListener("click", e => {
  const step = e.target.dataset.step;
  if (step) show(at + Number(step));
  else view.close();
});
view.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") show(at - 1);
  if (e.key === "ArrowRight") show(at + 1);
});
