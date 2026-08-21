let cart = [];
function addToCart(name, price) {
    cart.push({
        name: name,
        price: price
    });
    localStorage.setItem("freshBiteCart", JSON.stringify(cart));
    alert(name + " added to cart! 🍔");
}
function loadCart() {
    const savedCart = localStorage.getItem("freshBiteCart");
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    displayCart();
}
function displayCart() {
    const cartItems = document.getElementById("cartItems");
    const totalPrice = document.getElementById("totalPrice");
    if (!cartItems || !totalPrice) return;
    cartItems.innerHTML = "";
    let total = 0;
    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty 🛒</p>";
        totalPrice.textContent = "₹0";
        return;
    }
    cart.forEach((item, index) => {
        total += Number(item.price);

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h3>${item.name}</h3>
                    <p>₹${item.price}</p>
                </div>

                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `;
    });
    totalPrice.textContent = "₹" + total;
}
function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem(
        "freshBiteCart",
        JSON.stringify(cart)
    );
    displayCart();
}
function clearCart() {
    cart = [];
    localStorage.removeItem("freshBiteCart");
    displayCart();
}
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Order placed successfully! 🎉🍔");
    clearCart();
}
window.onload = loadCart;
function placeOrder() {
    const name = document.getElementById("customerName").value;
    const email = document.getElementById("customerEmail").value;
    const address = document.getElementById("customerAddress").value;
    const phone = document.getElementById("customerPhone").value;
    const payment = document.getElementById("paymentMethod").value;

    if (!name || !email || !address || !phone || !payment) {
        alert("Please fill all checkout details.");
        return;
    }

    if (cart.length === 0) {
        alert("Please add food to your cart first.");
        return;
    }

    alert(
        "🎉 Order placed successfully!\n\n" +
        "Thank you, " + name + "!\n" +
        "Your FreshBite order is being prepared."
    );

    clearCart();
}

function loginUser() {
    const name = document.getElementById("loginName").value;
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    if (!name || !email || !password) {
        alert("Please enter all login details.");
        return;
    }

    localStorage.setItem("freshBiteUser", name);

    alert("Welcome to FreshBite, " + name + "! 🎉");
}