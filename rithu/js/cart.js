
const cartItems = JSON.parse(localStorage.getItem("ilaiCart")) || [];

const cartContainer = document.getElementById("cartItems");
const totalElement = document.getElementById("cartTotal");

function saveCart() {
  localStorage.setItem("ilaiCart", JSON.stringify(cartItems));
}

function renderCart() {
  if (!cartContainer || !totalElement) return;

  if (cartItems.length === 0) {
    cartContainer.innerHTML = `
      <p class="empty-cart">Your cart is empty. Add something delicious!</p>
      <a href="menu.html" class="checkout-button">Explore Menu</a>
    `;
    totalElement.textContent = "0";
    return;
  }

  cartContainer.innerHTML = cartItems.map(item => `
    <div class="cart-item">
      <div>
        <h3>${item.name}</h3>
        <p>₹${item.price} × ${item.quantity}</p>
      </div>

      <div class="cart-quantity">
        <button data-minus="${item.id}">−</button>
        <span>${item.quantity}</span>
        <button data-plus="${item.id}">+</button>
        <button data-remove="${item.id}">Remove</button>
      </div>
    </div>
  `).join("");

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  totalElement.textContent = total;
}

cartContainer?.addEventListener("click", event => {
  const plus = event.target.closest("[data-plus]");
  const minus = event.target.closest("[data-minus]");
  const remove = event.target.closest("[data-remove]");

  if (plus) {
    const item = cartItems.find(i => i.id === plus.dataset.plus);
    if (item) item.quantity++;
  }

  if (minus) {
    const item = cartItems.find(i => i.id === minus.dataset.minus);
    if (item) {
      item.quantity--;
      if (item.quantity <= 0) {
        cartItems.splice(cartItems.indexOf(item), 1);
      }
    }
  }

  if (remove) {
    const index = cartItems.findIndex(
      i => i.id === remove.dataset.remove
    );
    if (index !== -1) cartItems.splice(index, 1);
  }

  saveCart();
  renderCart();
});

renderCart();
function updateCartCount() {
  const countElement = document.getElementById("cartCount");

  if (countElement) {
    const count = cartItems.reduce(
      (sum, item) => sum + item.quantity, 0
    );

    countElement.textContent = count;
  }
}

updateCartCount();