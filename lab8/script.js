const slides = document.querySelector(".slides");

let current = 0;

function move(direction) {
  const count = slides.children.length;
  current = (current + direction + count) % count;
  slides.scrollTo({ left: current * slides.clientWidth });
}

slides.addEventListener("scrollend", () => {
  current = Math.round(slides.scrollLeft / slides.clientWidth);
});

document.querySelector(".prev").addEventListener("click", () => move(-1));
document.querySelector(".next").addEventListener("click", () => move(1));

const menu = document.getElementById("menu");
menu.addEventListener("click", (event) => {
  if (event.target.closest("a") && menu.matches(":popover-open")) {
    menu.hidePopover();
  }
});

const quote = document.getElementById("quote");
quote.addEventListener("submit", (event) => {
  event.preventDefault();
  quote.querySelector("output").textContent =
    "Thank you! This is a demo form, so nothing was sent.";
  quote.reset();
});
