
// Shopping Cart
let cart = [];

// Add Product to Cart
function addToCart(name, price) {

    let product = {
        name: name,
        price: price
    };

    cart.push(product);

    updateCart();

    alert(name + " added to cart successfully!");
}

// Update Cart Count
function updateCart() {

    document.getElementById("cartCount").innerText =
        cart.length;
}

// Search Products
function searchProducts() {

    let input = document
        .getElementById("search")
        .value.toLowerCase();

    let products = document.querySelectorAll(".product");

    products.forEach(function(product) {

        let name = product
            .querySelector("h3")
            .innerText.toLowerCase();

        if (name.includes(input)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });
}

// View Cart
function viewCart() {

    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    let message = "YOUR SHOPPING CART\n\n";
    let total = 0;

    cart.forEach(function(item, index) {

        message += (index + 1) + ". " +
            item.name + " - ₹" + item.price + "\n";

        total += item.price;

    });

    message += "\nTotal Amount: ₹" + total;

    alert(message);
}

// Clear Cart
function clearCart() {

    cart = [];

    updateCart();

    alert("Shopping cart cleared!");
}
