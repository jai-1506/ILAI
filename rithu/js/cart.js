
const cartItems = JSON.parse(localStorage.getItem("ilaiCart")) || [];

const cartContainer = document.getElementById("cartItems");
const totalElement = document.getElementById("cartTotal");

// Save cart to localStorage
function saveCart() {
    localStorage.setItem("ilaiCart", JSON.stringify(cartItems));
}

// Update cart count in navigation
function updateCartCount() {
    const countElement = document.getElementById("cartCount");

    if (countElement) {
        const count = cartItems.reduce(
            (sum, item) => sum + Number(item.quantity), 0
        );

        countElement.textContent = count;
    }
}

// Render shopping cart
function renderCart() {
    if (!cartContainer || !totalElement) return;

    if (cartItems.length === 0) {
        cartContainer.innerHTML = `
            <p class="empty-cart">
                Your cart is empty. Add something delicious!
            </p>
            <a href="menu.html" class="checkout-button">
                Explore Menu
            </a>
        `;

        totalElement.textContent = "0";
        updateCartCount();
        return;
    }

    cartContainer.innerHTML = cartItems.map(item => `
        <div class="cart-item">

            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p>₹${item.price} × ${item.quantity}</p>
            </div>

            <div class="cart-controls">

                <button
                    type="button"
                    class="quantity-btn"
                    data-minus="${item.id}">
                    −
                </button>

                <span class="quantity">
                    ${item.quantity}
                </span>

                <button
                    type="button"
                    class="quantity-btn"
                    data-plus="${item.id}">
                    +
                </button>

                <button
                    type="button"
                    class="remove-btn"
                    data-remove="${item.id}">
                    Remove
                </button>

            </div>
        </div>
    `).join("");

    // Calculate total price
    const total = cartItems.reduce(
        (sum, item) =>
            sum + Number(item.price) * Number(item.quantity),
        0
    );

    totalElement.textContent = total;

    updateCartCount();
}

// Handle cart button clicks
cartContainer?.addEventListener("click", event => {

    const plus = event.target.closest("[data-plus]");
    const minus = event.target.closest("[data-minus]");
    const remove = event.target.closest("[data-remove]");

    if (plus) {
        const item = cartItems.find(
            i => String(i.id) === plus.dataset.plus
        );

        if (item) {
            item.quantity++;
        }
    }

    if (minus) {
        const item = cartItems.find(
            i => String(i.id) === minus.dataset.minus
        );

        if (item) {
            item.quantity--;

            if (item.quantity <= 0) {
                const index = cartItems.indexOf(item);
                cartItems.splice(index, 1);
            }
        }
    }

    if (remove) {
        const index = cartItems.findIndex(
            i => String(i.id) === remove.dataset.remove
        );

        if (index !== -1) {
            cartItems.splice(index, 1);
        }
    }

    saveCart();
    renderCart();
});

// Initial cart display
renderCart();
