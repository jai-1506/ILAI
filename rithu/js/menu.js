
// ==========================================
// ILAI – PAATI'S KITCHEN
// Complete Menu – 30 Items
// ==========================================

// Individual food photographs for each dish
const foodImages = {
  "kambu-idli": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=85",
  "ragi-dosa": "https://commons.wikimedia.org/wiki/Special:FilePath/Dosa%20of%20Salem.jpg?width=1000",
  "thinai-pongal": "https://commons.wikimedia.org/wiki/Special:FilePath/Thinai%20pongal%20%28fox-millet%20pongal%29%2C%20Tamil%20Nadu.jpg?width=1000",
  "egg-dosa": "https://commons.wikimedia.org/wiki/Special:FilePath/Masala%20Dosa%202.jpg?width=1000",
  "chicken-dosa": "https://commons.wikimedia.org/wiki/Special:FilePath/Kari%20dosai.JPG?width=1000",
  "idli-mutton": "https://commons.wikimedia.org/wiki/Special:FilePath/Grandmas%20Delight-Idli%20with%20Chicken%20Kulambu%28Gravy%29.jpg?width=1000",

  "samai-meals": "https://commons.wikimedia.org/wiki/Special:FilePath/Lunch%20Meals.jpg?width=1000",
  "vegetable-millet-biryani": "https://commons.wikimedia.org/wiki/Special:FilePath/A%20Simple%20Tamilian%20meal.jpg?width=1000",
  "keerai-rice": "https://commons.wikimedia.org/wiki/Special:FilePath/Indian%20village%20diet%20food.jpg?width=1000",
  "chicken-millet-biryani": "https://commons.wikimedia.org/wiki/Special:FilePath/Chicken%20briyani.jpg?width=1000",
  "mutton-biryani": "https://commons.wikimedia.org/wiki/Special:FilePath/%E0%AE%AE%E0%AE%9F%E0%AF%8D%E0%AE%9F%E0%AE%A9%E0%AF%8D%20%E0%AE%AA%E0%AE%BF%E0%AE%B0%E0%AE%BF%E0%AE%AF%E0%AE%BE%E0%AE%A3%E0%AE%BF.jpg?width=1000",
  "fish-meals": "https://commons.wikimedia.org/wiki/Special:FilePath/South%20Indian%20Fish%20Curry%20with%20Steamed%20Rice-Chennai-TamilNadu-DSC0001.jpg?width=1000",

  "millet-adai": "https://commons.wikimedia.org/wiki/Special:FilePath/Murungai%20keerai%20Paruppu%20Adai.jpg?width=1000",
  "kambu-dosa": "https://commons.wikimedia.org/wiki/Special:FilePath/Chola%20Dosai.jpg?width=1000",
  "kal-dosa-kurma": "https://commons.wikimedia.org/wiki/Special:FilePath/Dosa%20of%20Salem.jpg?width=1000",
  "egg-kal-dosa": "https://commons.wikimedia.org/wiki/Special:FilePath/Kari%20dosai.JPG?width=1000",
  "chicken-chukka-dosa": "https://commons.wikimedia.org/wiki/Special:FilePath/Chappathi%20mutton%20leg%20curry.jpg?width=1000",
  "mutton-kulambu-dosa": "https://commons.wikimedia.org/wiki/Special:FilePath/Chickengravy-Komarapalayam-Tamilnadu-7307.jpg?width=1000",

  "millet-paniyaram": "https://commons.wikimedia.org/wiki/Special:FilePath/Kulipaniaram.jpg?width=1000",
  "kollu-sundal": "https://commons.wikimedia.org/wiki/Special:FilePath/Horsegram%20thuvaiyal-Home%20made-Tamilnadu-IMG%2020210316%20081945%20%281%29.jpg?width=1000",
  "ragi-murukku": "https://commons.wikimedia.org/wiki/Special:FilePath/Murukku.jpg?width=1000",
  "chicken-65": "https://commons.wikimedia.org/wiki/Special:FilePath/Chicken%2065%201.jpg?width=1000",
  "chicken-cutlet": "https://commons.wikimedia.org/wiki/Special:FilePath/Chicken%20Nuggets%202.jpg?width=1000",
  "egg-paniyaram": "https://commons.wikimedia.org/wiki/Special:FilePath/Kulipaniaram.jpg?width=1000",

  "ragi-malt": "https://commons.wikimedia.org/wiki/Special:FilePath/Jowar%20Kanji%20by%20Preeti%20Tamilarasan.jpg?width=1000",
  "sukku-coffee": "https://commons.wikimedia.org/wiki/Special:FilePath/Madras%20Kappi.jpg?width=1000",
  "spiced-buttermilk": "https://commons.wikimedia.org/wiki/Special:FilePath/Buttermilk%20Rasam.jpg?width=1000",
  "tea": "https://commons.wikimedia.org/wiki/Special:FilePath/Tea%20shop%20at%20omalur.jpg?width=1000",
  "filter-coffee": "https://commons.wikimedia.org/wiki/Special:FilePath/Kumbakonam%20Degree%20Coffee%20%2821693278089%29.jpg?width=1000",
  "lassi": "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=1000&q=85"
};

// Get the image belonging to each dish
function foodImage(id) {
  return foodImages[id] || "";
}

// Helper to create menu items
function makeDish(id, name, category, type, price, description, keywords, label, included) {
  return {
    id,
    name,
    category,
    type,
    price,
    description,
    image: foodImage(id),
    keywords,
    label,
    tags: [
      type === "Veg" ? "Vegetarian" : "Non-Vegetarian",
      category === "Drinks" ? "Beverage" : "Freshly prepared"
    ],
    included,
    packaging: "Packed carefully in food-grade takeaway packaging.",
    allergens: "Please contact the kitchen for ingredient, allergen and cross-contact information before ordering."
  };
}


// ==========================================
// MENU ITEMS
// ==========================================

const dishes = [

  // BREAKFAST – VEG

  makeDish("kambu-idli", "Kambu Idli", "Breakfast", "Veg", 50,
    "Soft and wholesome pearl millet idlis, inspired by traditional South Indian cooking.",
    "southindian,idli,food", "Millet special",
    [["Kambu Idli", "3 pieces"], ["Coconut chutney", "40g"], ["Sambar", "100ml"]]),

  makeDish("ragi-dosa", "Ragi Dosa", "Breakfast", "Veg", 70,
    "A delicious finger millet dosa with a crisp texture.",
    "ragi,dosa,indianfood", "Healthy favourite",
    [["Ragi dosa", "2 medium"], ["Chutney", "40g"], ["Sambar", "100ml"]]),

  makeDish("thinai-pongal", "Thinai Pongal", "Breakfast", "Veg", 70,
    "Comforting foxtail millet pongal seasoned with traditional spices.",
    "southindian,pongal,food", "Paati's special",
    [["Thinai pongal", "250g"], ["Coconut chutney", "40g"], ["Sambar", "100ml"]]),

  // BREAKFAST – NON-VEG

  makeDish("egg-dosa", "Egg Dosa", "Breakfast", "Non-Veg", 80,
    "Traditional dosa topped with a flavourful egg preparation.",
    "egg,dosa,indianfood", "Breakfast favourite",
    [["Egg dosa", "1 large"], ["Egg", "1"], ["Onion chutney", "40g"], ["Sambar", "100ml"]]),

  makeDish("chicken-dosa", "Chicken Dosa", "Breakfast", "Non-Veg", 120,
    "A savoury dosa served with a delicious chicken filling.",
    "chicken,dosa,indianfood", "Special dosa",
    [["Chicken dosa", "1 large"], ["Chicken masala", "100g"], ["Mint chutney", "40g"]]),

  makeDish("idli-mutton", "Idli with Mutton Kulambu", "Breakfast", "Non-Veg", 150,
    "Soft idlis served with traditional homemade-style mutton kulambu.",
    "idli,muttoncurry,indianfood", "Traditional special",
    [["Idli", "3 pieces"], ["Mutton kulambu", "150ml"], ["Mutton pieces", "2–3 pieces"]]),

  // LUNCH – VEG

  makeDish("samai-meals", "Samai Millet Meals", "Lunch", "Veg", 130,
    "Nutritious little millet served with traditional South Indian accompaniments.",
    "southindian,meals,banana,leaf", "Millet special",
    [["Samai rice", "250g"], ["Sambar", "100ml"], ["Rasam", "100ml"], ["Poriyal", "75g"], ["Curd", "75g"], ["Pickle", "1 portion"]]),

  makeDish("vegetable-millet-biryani", "Vegetable Millet Biryani", "Lunch", "Veg", 120,
    "Aromatic millet biryani prepared with vegetables and traditional spices.",
    "vegetable,biryani,indianfood", "Healthy favourite",
    [["Vegetable millet biryani", "300g"], ["Onion raita", "100g"]]),

  makeDish("keerai-rice", "Keerai Rice", "Lunch", "Veg", 90,
    "Homestyle rice prepared with greens and traditional seasoning.",
    "spinachrice,keerairice,indianfood", "Homestyle classic",
    [["Keerai rice", "250g"], ["Curd", "100g"], ["Appalam", "1 piece"]]),

  // LUNCH – NON-VEG

  makeDish("chicken-millet-biryani", "Chicken Millet Biryani", "Lunch", "Non-Veg", 170,
    "Aromatic millet biryani prepared with chicken and traditional spices.",
    "chicken,biryani,indianfood", "Millet special",
    [["Chicken millet biryani", "300g"], ["Chicken pieces", "3 pieces"], ["Onion raita", "100g"], ["Brinjal gravy", "75ml"]]),

  makeDish("mutton-biryani", "Mutton Biryani", "Lunch", "Non-Veg", 220,
    "Traditional flavourful biryani prepared with tender mutton.",
    "mutton,biryani,indianfood", "Signature special",
    [["Mutton biryani", "300g"], ["Mutton pieces", "3 pieces"], ["Onion raita", "100g"], ["Brinjal gravy", "75ml"]]),

  makeDish("fish-meals", "Fish Meals", "Lunch", "Non-Veg", 180,
    "A traditional lunch served with fish and South Indian accompaniments.",
    "southindian,fish,meals", "Lunch favourite",
    [["Rice", "250g"], ["Fish curry", "100ml"], ["Fish fry", "1 piece"], ["Poriyal", "75g"], ["Rasam", "100ml"], ["Curd", "75g"]]),

  // DINNER – VEG

  makeDish("millet-adai", "Millet Adai", "Dinner", "Veg", 80,
    "A wholesome millet and lentil adai with traditional flavours.",
    "adai,southindian,food", "Millet special",
    [["Millet adai", "2 medium"], ["Avial", "100g"], ["Jaggery", "20g"]]),

  makeDish("kambu-dosa", "Kambu Dosa", "Dinner", "Veg", 70,
    "Pearl millet dosa prepared for a satisfying traditional dinner.",
    "kambudosa,indianfood", "Healthy favourite",
    [["Kambu dosa", "2 medium"], ["Chutney", "40g"], ["Sambar", "100ml"]]),

  makeDish("kal-dosa-kurma", "Kal Dosa with Vegetable Kurma", "Dinner", "Veg", 90,
    "Soft kal dosa served with flavourful vegetable kurma.",
    "kaldosa,vegetablekurma,indianfood", "Paati's favourite",
    [["Kal dosa", "3 small"], ["Vegetable kurma", "150ml"]]),

  // DINNER – NON-VEG

  makeDish("egg-kal-dosa", "Egg Kal Dosa", "Dinner", "Non-Veg", 90,
    "Soft kal dosa topped with a seasoned egg preparation.",
    "egg,kaldosa,indianfood", "Dinner favourite",
    [["Egg kal dosa", "2 pieces"], ["Eggs", "2"], ["Onion chutney", "40g"]]),

  makeDish("chicken-chukka-dosa", "Chicken Chukka with Millet Dosa", "Dinner", "Non-Veg", 150,
    "Millet dosa served with spicy South Indian chicken chukka.",
    "chickenchukka,milletdosa,indianfood", "Special combination",
    [["Millet dosa", "2 pieces"], ["Chicken chukka", "150g"]]),

  makeDish("mutton-kulambu-dosa", "Mutton Kulambu with Millet Dosa", "Dinner", "Non-Veg", 180,
    "Millet dosa paired with traditional mutton kulambu.",
    "muttoncurry,milletdosa,indianfood", "Traditional special",
    [["Millet dosa", "2 pieces"], ["Mutton kulambu", "150ml"], ["Mutton pieces", "3 pieces"]]),

  // SNACKS – VEG

  makeDish("millet-paniyaram", "Millet Paniyaram", "Snacks", "Veg", 50,
    "Golden bite-sized paniyaram prepared using millet batter.",
    "paniyaram,southindianfood", "Millet snack",
    [["Millet paniyaram", "6 pieces"], ["Coconut chutney", "40g"]]),

  makeDish("kollu-sundal", "Kollu Sundal", "Snacks", "Veg", 40,
    "Traditional horse gram sundal with a simple South Indian seasoning.",
    "sundal,indianfood", "Healthy snack",
    [["Kollu sundal", "150g"]]),

  makeDish("ragi-murukku", "Ragi Murukku", "Snacks", "Veg", 40,
    "Crunchy traditional murukku made with finger millet.",
    "murukku,southindian,snack", "Homemade favourite",
    [["Ragi murukku", "4 medium pieces"]]),

  // SNACKS – NON-VEG

  makeDish("chicken-65", "Chicken 65", "Snacks", "Non-Veg", 100,
    "A popular spicy chicken snack with a crispy finish.",
    "chicken65,indianfood", "Crispy favourite",
    [["Chicken 65", "8 pieces"], ["Curry leaves", "Garnish"]]),

  makeDish("chicken-cutlet", "Chicken Cutlet", "Snacks", "Non-Veg", 50,
    "A savoury chicken cutlet prepared as a tasty snack.",
    "chickencutlet,indianfood", "Tea-time snack",
    [["Chicken cutlet", "2 medium pieces"]]),

  makeDish("egg-paniyaram", "Egg Paniyaram", "Snacks", "Non-Veg", 60,
    "A savoury paniyaram with egg and traditional seasoning.",
    "eggpaniyaram,southindianfood", "Special snack",
    [["Egg paniyaram", "6 pieces"]]),

  // DRINKS

  makeDish("ragi-malt", "Ragi Malt", "Drinks", "Veg", 40,
    "A traditional finger millet drink served as a wholesome refreshment.",
    "ragimalt,indian,drink", "Healthy drink",
    [["Ragi malt", "250ml"]]),

  makeDish("sukku-coffee", "Sukku Coffee", "Drinks", "Veg", 30,
    "Traditional dry ginger coffee with a warming aroma.",
    "sukkucoffee,indian,coffee", "Traditional drink",
    [["Sukku coffee", "150ml"]]),

  makeDish("spiced-buttermilk", "Spiced Buttermilk", "Drinks", "Veg", 25,
    "Refreshing buttermilk with traditional spices.",
    "spicedbuttermilk,indian,drink", "Refreshing",
    [["Spiced buttermilk", "250ml"]]),

  makeDish("tea", "Tea", "Drinks", "Veg", 15,
    "A comforting cup of freshly prepared tea.",
    "indiantea,chai,drink", "Everyday favourite",
    [["Tea", "150ml"]]),

  makeDish("filter-coffee", "Degree Filter Coffee", "Drinks", "Veg", 30,
    "Classic South Indian filter coffee with a rich aroma.",
    "southindian,filtercoffee", "Paati's favourite",
    [["Filter coffee", "150ml"]]),

  makeDish("lassi", "Lassi", "Drinks", "Veg", 40,
    "A creamy, refreshing traditional yoghurt-based drink.",
    "lassi,yogurtdrink,indian", "Refreshing drink",
    [["Lassi", "250ml"]])
];

// ==========================================
// PAGE ELEMENTS
// ==========================================

const menuGrid = document.querySelector("#menuGrid");
const searchInput = document.querySelector("#menuSearch");
const filterButtons = document.querySelectorAll(".category-btn");
const resultCount = document.querySelector("#resultCount");
const modal = document.querySelector("#dishModal");

let activeCategory = "All";
let activeType = "All";

// ==========================================
// DISPLAY MENU
// ==========================================

function renderMenu() {
  if (!menuGrid) return;

  const term = (searchInput?.value || "").trim().toLowerCase();

  const filtered = dishes.filter(dish => {
    const categoryMatch =
      activeCategory === "All" || dish.category === activeCategory;

    const typeMatch =
      activeType === "All" || dish.type === activeType;

    const textMatch =
      `${dish.name} ${dish.description} ${dish.category} ${dish.type}`
        .toLowerCase()
        .includes(term);

    return categoryMatch && typeMatch && textMatch;
  });

  if (resultCount) {
    resultCount.textContent =
      `${filtered.length} ${filtered.length === 1 ? "item" : "items"}`;
  }

  if (!filtered.length) {
    menuGrid.innerHTML =
      '<div class="empty-state">No dishes found. Try another search.</div>';
    return;
  }

  menuGrid.innerHTML = filtered.map(dish => `
    <article class="menu-card">
      <div class="menu-card-photo"
           style="background-image:url('${dish.image}')">
        <span class="menu-card-label">${dish.label}</span>
      </div>

      <div class="menu-card-body">
        <div class="menu-card-top">
          <h3>${dish.name}</h3>
          <span class="menu-card-price">₹${dish.price}</span>
        </div>

        <p class="menu-card-desc">${dish.description}</p>

        <div class="menu-card-footer">
          <span>${dish.type === "Veg" ? "🟢 Veg" : "🔴 Non-Veg"} · ${dish.category}</span>
          <div class="menu-actions">
  <button class="details-btn" data-dish="${dish.id}">
    What's included ↗
  </button>

  <button class="add-cart-btn" data-cart="${dish.id}">
    + Add to Cart
  </button>
</div>
        </div>
      </div>
    </article>
  `).join("");

  menuGrid.querySelectorAll("[data-dish]").forEach(button => {
    button.addEventListener("click", () => {
      openDish(button.dataset.dish);
    });
  });
}

// ==========================================
// OPEN DISH DETAILS
// ==========================================

function openDish(id) {
  const dish = dishes.find(item => item.id === id);
  if (!dish || !modal) return;

  const modalPhoto = document.querySelector("#modalPhoto");
  const modalName = document.querySelector("#modalDishName");
  const modalDescription = document.querySelector("#modalDescription");
  const modalPrice = document.querySelector("#modalPrice");
  const modalTags = document.querySelector("#modalTags");
  const includedList = document.querySelector("#includedList");
  const packagingNote = document.querySelector("#packagingNote");
  const allergenNote = document.querySelector("#allergenNote");

  if (modalPhoto) {
    modalPhoto.style.backgroundImage = `url("${dish.image}")`;
  }

  if (modalName) modalName.textContent = dish.name;
  if (modalDescription) modalDescription.textContent = dish.description;
  if (modalPrice) modalPrice.textContent = `₹${dish.price}`;

  if (modalTags) {
    modalTags.innerHTML = dish.tags.map(tag =>
      `<span>${tag}</span>`
    ).join("");
  }

  if (includedList) {
    includedList.innerHTML = dish.included.map(([name, quantity]) =>
      `<div class="included-row">
        <span>${name}</span>
        <span>${quantity}</span>
      </div>`
    ).join("");
  }

  if (packagingNote) packagingNote.textContent = dish.packaging;
  if (allergenNote) allergenNote.textContent = dish.allergens;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  document.querySelector("#modalClose")?.focus();
}

// ==========================================
// CLOSE DISH DETAILS
// ==========================================

function closeDish() {
  if (!modal) return;

  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// ==========================================
// CATEGORY AND TYPE FILTERS
// ==========================================

filterButtons.forEach(button => {
  button.addEventListener("click", () => {

    if (button.dataset.category !== undefined) {
      activeCategory = button.dataset.category;

      filterButtons.forEach(item => {
        if (item.dataset.category !== undefined) {
          item.classList.remove("active");
        }
      });
    }

    if (button.dataset.type !== undefined) {
      activeType = button.dataset.type;

      filterButtons.forEach(item => {
        if (item.dataset.type !== undefined) {
          item.classList.remove("active");
        }
      });
    }

    button.classList.add("active");
    renderMenu();
  });
});

// ==========================================
// SEARCH
// ==========================================

searchInput?.addEventListener("input", renderMenu);

// ==========================================
// MODAL EVENTS
// ==========================================

document.querySelector("#modalClose")?.addEventListener("click", closeDish);
document.querySelector("#modalDone")?.addEventListener("click", closeDish);

modal?.querySelector("[data-close-modal]")?.addEventListener("click", closeDish);

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal?.classList.contains("open")) {
    closeDish();
  }
});

// ==========================================
// INITIAL MENU DISPLAY
// ==========================================

renderMenu();
// ==========================================
// ADD TO CART
// ==========================================

const cartItems = JSON.parse(localStorage.getItem("ilaiCart")) || [];
function saveCart() {
  localStorage.setItem("ilaiCart", JSON.stringify(cartItems));
}
// Display cart items and calculate total
function renderCart() {
  const cartContainer = document.querySelector("#cartItems");
  const totalElement = document.querySelector("#cartTotal");

  if (!cartContainer || !totalElement) return;

  if (cartItems.length === 0) {
    cartContainer.innerHTML =
      '<p class="empty-cart">Your basket is waiting for something delicious!</p>';
    totalElement.textContent = "₹0";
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
      </div>

      <strong>₹${item.price * item.quantity}</strong>
    </div>
  `).join("");

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  totalElement.textContent = `₹${total}`;
}
menuGrid?.addEventListener("click", event => {
  const button = event.target.closest("[data-cart]");

  if (!button) return;

  const dishId = button.dataset.cart;
  const dish = dishes.find(item => item.id === dishId);

  if (!dish) return;

  let existingItem = cartItems.find(item => item.id === dishId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cartItems.push({
      ...dish,
      quantity: 1
    });
  }
saveCart();
renderCart();

const currentItem = cartItems.find(item => item.id === dishId);

button.textContent = `✓ ${currentItem.quantity} Added`;
});
// ==========================================
// CART QUANTITY CONTROLS
// ==========================================

document.querySelector("#cartItems")?.addEventListener("click", event => {
  const plusButton = event.target.closest("[data-plus]");
  const minusButton = event.target.closest("[data-minus]");

  if (plusButton) {
    const item = cartItems.find(
      dish => dish.id === plusButton.dataset.plus
    );

   if (item) {
  item.quantity++;
  saveCart();
  renderCart();
}
  }

  if (minusButton) {
    const item = cartItems.find(
      dish => dish.id === minusButton.dataset.minus
    );

    if (item) {
  item.quantity--;

  if (item.quantity <= 0) {
    const index = cartItems.indexOf(item);
    cartItems.splice(index, 1);
  }

  saveCart();
  renderCart();
}
  }
});

// Show the empty cart initially
renderCart();

// Show visual confirmation on the clicked button
const quantity = cartItems.find(item => item.id === dishId).quantity;

button.textContent = `✓ ${quantity} Added`;
button.classList.add("added");
// ==========================================
// WHATSAPP CHECKOUT
// ==========================================

const checkoutForm = document.querySelector("#checkoutForm");

checkoutForm?.addEventListener("submit", event => {
  event.preventDefault();

  if (cartItems.length === 0) {
    alert("Please add at least one dish to your cart!");
    return;
  }

  const name = document.querySelector("#customerName").value.trim();
  const phone = document.querySelector("#customerPhone").value.trim();
  const address = document.querySelector("#customerAddress").value.trim();

  if (!name || !phone || !address) {
    alert("Please fill in all your details.");
    return;
  }

  const orderDetails = cartItems.map(item =>
    `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}`
  ).join("\n");

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const message = `
Hello ILAI - Paati's Kitchen!

NEW ORDER

Customer: ${name}
Phone: ${phone}
Address: ${address}

ORDER DETAILS:
${orderDetails}

Total Amount: ₹${total}

Thank you!
  `;

  const whatsappNumber = "917305485270"; // Replace with your WhatsApp number in international format

  const whatsappURL =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
alert("Your order is ready! Opening WhatsApp...");
  window.open(whatsappURL, "_blank");
});
// ==========================================
// LOAD CART ON CHECKOUT PAGE
// ==========================================

if (document.querySelector("#checkoutSection")) {
  renderCart();
}