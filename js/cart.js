// Get the saved cart from the browser
let cart = JSON.parse(localStorage.getItem("killpestCart")) || [];

// Save the cart in the browser
function saveCart() {
    localStorage.setItem("killpestCart", JSON.stringify(cart));
}

// Show a small notification message
function showToast(message) {
    let toast = document.getElementById("cart-toast");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "cart-toast";
        toast.className = "toast";
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// Add a service to the cart
function addToCart(productId) {
    const product = PRODUCTS.find(item => item.id === productId);

    if (!product) return;

    const alreadyExists = cart.some(item => item.id === productId);

    if (alreadyExists) {
        showToast("This service is already in your enquiry cart.");
        return;
    }

    cart.push(product);
    saveCart();

    updateCartCount();
    displayCart();

    showToast(product.name + " added to your enquiry cart!");
}

// Remove a service from the cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);

    saveCart();
    displayCart();
    updateCartCount();
}

// Update the cart number in the navbar
function updateCartCount() {
    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

// Display the selected services in the cart
function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your enquiry cart is empty.</p>";
    }

    cart.forEach(item => {
        const cartItem = document.createElement("div");
        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `
            <h4>${item.name}</h4>
            <button onclick="removeFromCart(${item.id})">Remove </button>
        `;

        cartItems.appendChild(cartItem);
    });

    if (cartTotal) {
        cartTotal.textContent =
            cart.length + (cart.length === 1 ? " selected service" : " selected services");
    }
}

// Load the cart when the page opens
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    displayCart();
});

// Send the enquiry through WhatsApp
const submitEnquiryButton = document.getElementById("submit-enquiry");

if (submitEnquiryButton) {
    submitEnquiryButton.addEventListener("click", function () {
        if (cart.length === 0) {
            showToast("Please add at least one service first.");
            return;
        }

        const selectedServices = cart
            .map(item => item.name)
            .join("\n- ");

        const message =
            "Hello Kill-Pest Services Limited,\n\nI would like to enquire about the following services:\n\n- "
            + selectedServices
            + "\n\nPlease provide more information. Thank you.";

        const whatsappNumber = "233204116982";

        const whatsappURL = "https://wa.me/" + whatsappNumber
            + "?text=" + encodeURIComponent(message);

        window.open(whatsappURL, "_blank");
    });
}