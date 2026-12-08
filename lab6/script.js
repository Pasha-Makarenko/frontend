const URL_API = "https://randomuser.me/api";

const button = document.getElementById("load");
const status = document.getElementById("status");
const card = document.getElementById("card");
const image = new Image(128, 128);
card.prepend(image);

const setText = (id, value) => {
  document.getElementById(id).textContent = value;
};

function show({ picture, location, name }) {
  const fullName = `${name.first} ${name.last}`;
  image.src = picture.large;
  image.alt = fullName;
  setText("city", location.city);
  setText("country", location.country);
  setText("name", fullName);
  setText("postcode", location.postcode);
  card.hidden = false;
}

button.addEventListener("click", () => {
  button.disabled = true;
  status.textContent = "Завантаження...";

  fetch(URL_API)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    })
    .then(({ results }) => {
      show(results[0]);
      status.textContent = "";
    })
    .catch((error) => {
      status.textContent = `Не вдалося отримати дані: ${error.message}`;
    })
    .finally(() => {
      button.disabled = false;
    });
});
