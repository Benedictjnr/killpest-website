// Show the services on the home page, using the PRODUCTS list in products.js
function renderServices() {
  const container = document.getElementById("service-container");

  if (!container) {
    console.error("service-container not found");
    return;
  }

  container.innerHTML = PRODUCTS.map(p => `
    <div class="service-card">
      <img src="${p.image}" alt="${p.name}">
      <div class="card-body">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <a href="shop.html">Explore Service →</a>
      </div>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", renderServices);