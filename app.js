const API = "http://localhost:3001/products";
const list = document.getElementById("list");
const statusEl = document.getElementById("status");
const reloadBtn = document.getElementById("reload");

async function fetchProducts() {
  try {
    statusEl.textContent = "Hämtar data...";
    const res = await fetch(API);
    const data = await res.json();

    list.innerHTML = data
      .map(
        (p) => `
      <li>
        <strong>${p.name}</strong><br>
        Pris: ${p.price} kr<br>
        I lager: ${p.inStock ? "Ja" : "Nej"}
      </li>`
      )
      .join("");

    statusEl.textContent = `Klar (${data.length} produkter)`;
  } catch (error) {
    statusEl.textContent = "Kunde inte hämta data. Är API igång?";
  }
}

reloadBtn.addEventListener("click", fetchProducts);
fetchProducts();
