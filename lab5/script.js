const patterns = {
  name: /^\p{L}+(['’-]\p{L}+)* \p{Lu}\.\s?\p{Lu}\.$/u,
  birthday: /^(0[1-9]|[12]\d|3[01])\.(0[1-9]|1[0-2])\.(19|20)\d{2}$/,
  address: /^м\. \d{6}$/,
  email: /^[\w.+-]+@[a-z\d-]+(\.[a-z\d-]+)*\.com$/i,
  telegram: /^@\p{L}_\p{L}+$/u,
};

const form = document.getElementById("form");
const result = document.getElementById("result");
const data = document.getElementById("data");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const entries = [];
  let valid = true;

  for (const [id, pattern] of Object.entries(patterns)) {
    const input = document.getElementById(id);
    const value = input.value.trim();
    const matches = pattern.test(value);
    input.closest(".row").classList.toggle("invalid", !matches);
    input.setAttribute("aria-invalid", String(!matches));
    entries.push([input.labels[0].textContent, value]);
    valid &&= matches;
  }

  if (!valid) {
    return;
  }

  data.replaceChildren(
    ...entries.flatMap(([label, value]) => {
      const term = document.createElement("dt");
      const description = document.createElement("dd");
      term.textContent = label;
      description.textContent = value;
      return [term, description];
    }),
  );
  result.showModal();
});

const VARIANT_CELL = 1;

const grid = document.getElementById("grid");
const palette = document.getElementById("palette");
const target = grid.querySelectorAll("td")[VARIANT_CELL - 1];

const randomColor = () => `hsl(${Math.floor(Math.random() * 360)} 70% 70%)`;

const paint = (cell, color) => {
  cell.style.backgroundColor = color;
};

target.addEventListener("mouseenter", () => paint(target, randomColor()));
target.addEventListener("click", () => paint(target, palette.value));
target.addEventListener("dblclick", () => {
  for (const cell of target.parentElement.cells) {
    paint(cell, palette.value);
  }
});
