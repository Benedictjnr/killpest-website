const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const categoryButtons = document.querySelectorAll(".category-button");

let selectedCategory = "All";

// Show the services that match the search and the chosen category
function displayProducts() {
    if (!productGrid) return;

    const searchTerm = searchInput.value.toLowerCase();

    let filteredProducts = PRODUCTS.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (sortSelect.value === "name") {
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    productGrid.innerHTML = "";

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = "<p class='no-results'>No services found.</p>";
        return;
    }

    filteredProducts.forEach(product => {
        const productCard = document.createElement("div");
        productCard.classList.add("service-card");

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="card-body">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p class="service-price">Request a Quote</p>

                <button class="service-button"
                    onclick="addToCart(${product.id})">
                    Add to Enquiry Cart +
                </button>
            </div>
        `;

        productGrid.appendChild(productCard);
    });
}

// Search
if (searchInput) {
    searchInput.addEventListener("input", displayProducts);
}

// Sorting
if (sortSelect) {
    sortSelect.addEventListener("change", displayProducts);
}

// Category filtering
categoryButtons.forEach(button => {
    button.addEventListener("click", function () {
        selectedCategory = this.dataset.category;

        categoryButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");

        displayProducts();
    });
});

// Show everything when the page opens
displayProducts();