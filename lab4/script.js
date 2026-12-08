const STEP = 80;
const MIN_WIDTH = 160;
const MAX_WIDTH = 960;

const first = document.getElementById("full-name");
const second = document.querySelector("main p");

first.addEventListener("click", () => first.classList.toggle("highlight"));
second.addEventListener("click", () =>
  second.classList.toggle("highlight-next"),
);

const gallery = document.getElementById("gallery");
const template = gallery.firstElementChild.cloneNode(true);

const buttons = {
  add: document.getElementById("add"),
  grow: document.getElementById("grow"),
  shrink: document.getElementById("shrink"),
  remove: document.getElementById("remove"),
};

const lastImage = () => gallery.lastElementChild?.querySelector("img");

function update() {
  const image = lastImage();
  buttons.grow.disabled = !image || image.width >= MAX_WIDTH;
  buttons.shrink.disabled = !image || image.width <= MIN_WIDTH;
  buttons.remove.disabled = !image;
}

function resize(delta) {
  const image = lastImage();
  const width = Number(image.getAttribute("width")) + delta;
  image.width = Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, width));
  update();
}

buttons.add.addEventListener("click", () => {
  gallery.append(template.cloneNode(true));
  update();
});
buttons.grow.addEventListener("click", () => resize(STEP));
buttons.shrink.addEventListener("click", () => resize(-STEP));
buttons.remove.addEventListener("click", () => {
  gallery.lastElementChild.remove();
  update();
});

update();
