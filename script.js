
// =================================
// 1. SHOPPING CART
// =================================

// Create an empty shopping cart
let cart = [];

// Select HTML elements
const buttons = document.querySelectorAll(".add-to-cart");
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// =================================
// 2. ADD FOOD TO CART
// =================================

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        // Check whether food already exists
        const existingFood = cart.find(function(item) {
            return item.name === name;
        });

        if (existingFood) {

            existingFood.quantity++;

        } else {

            cart.push({
                name: name,
                price: price,
                quantity: 1
            });

        }

        // Update the shopping cart
        displayCart();

    });

});

// =================================
// 3. DISPLAY CART
// =================================

function displayCart() {

    // Calculate total number of items
    let totalItems = 0;

    cart.forEach(function(item) {
        totalItems += item.quantity;
    });

    cartCount.textContent = totalItems;

    // Check whether cart is empty
    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is currently empty.
            </p>
        `;

    } else {

        cartItems.innerHTML = cart.map(function(item) {

            return `
                <div class="cart-product">

                    <div>
                        <h3>${item.name}</h3>
                        <p>KSh ${item.price.toLocaleString()}</p>
                    </div>

                    <div class="quantity-controls">

                        <button data-action="decrease"
                            data-name="${item.name}">-</button>

                        <span>${item.quantity}</span>

                        <button data-action="increase"
                            data-name="${item.name}">+</button>

                    </div>

                    <button class="remove-btn"
                        data-action="remove"
                        data-name="${item.name}">
                        Remove
                    </button>

                </div>
            `;

        }).join("");

    }

    // Calculate total price
    let total = 0;

    cart.forEach(function(item) {
        total += item.price * item.quantity;
    });

    cartTotal.textContent = "KSh " + total.toLocaleString();

}

// =================================
// 4. CART BUTTON FUNCTIONALITY
// =================================

cartItems.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const action = button.dataset.action;
    const name = button.dataset.name;

    const item = cart.find(function(food) {
        return food.name === name;
    });

    if (!item) return;

    if (action === "increase") {

        item.quantity++;

    }

    if (action === "decrease") {

        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(function(food) {
                return food.name !== name;
            });
        }

    }

    if (action === "remove") {

        cart = cart.filter(function(food) {
            return food.name !== name;
        });

    }

    displayCart();

});

// =================================
// 5. CHECKOUT BUTTON
// =================================

const checkoutButton = document.getElementById("checkout-btn");

checkoutButton.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

    } else {

        alert("Your cart is ready for checkout!");

    }

});

// =================================
// 6. MENU CATEGORY FILTERS
// =================================

const filterButtons = document.querySelectorAll(".filter-btn");
const foodCards = document.querySelectorAll(".menu-item");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedCategory = button.dataset.filter;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        foodCards.forEach(function(card) {

            const category = card.dataset.category;

            if (selectedCategory === "all" ||
                selectedCategory === category) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});

