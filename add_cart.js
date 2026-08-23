const cartStorageKey = "cart";
const products = [
    { name: "Club Training Bat", price: 3800, image: "./images/sales/bat/MRF.jpg", category: "bats" },
    { name: "Premium Batting Gloves", price: 2200, image: "./images/sales/Gloves/batting_gloves.png", category: "gloves" },
    { name: "Pro Cricket Helmet", price: 3500, image: "./images/sales/Protection/cricket_helmet.png", category: "protection" }
];

let cart = JSON.parse(localStorage.getItem(cartStorageKey)) || [];
const productList = document.getElementById("add-cart-product-list");
const cartItems = document.getElementById("add-cart-items");
const cartEmpty = document.getElementById("add-cart-empty");
const cartTotal = document.getElementById("add-cart-total");
const cartCount = document.getElementById("add-cart-count");
const cartCountLabel = document.getElementById("add-cart-count-label");
const menuButton = document.getElementById("add-cart-menu");
const sideNav = document.getElementById("add-cart-sidenav");
const closeMenuButton = document.getElementById("close-add-cart-menu");

function saveCart() {
    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
    renderCart();
}

function updateCartCount() {
    const count = cart.reduce((total, product) => total + Number(product.quantity || 0), 0);
    cartCount.textContent = count;
    cartCountLabel.textContent = `(${count})`;
}

function addProduct(product) {
    const existingProduct = cart.find(item => item.name === product.name);
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();
}

function renderProducts() {
    productList.innerHTML = products.map((product, index) => `
        <article class="add-cart-product">
            <img src="${product.image}" alt="${product.name}">
            <div>
                <p class="shop__category">${product.category}</p>
                <h3>${product.name}</h3>
                <p class="add-cart-product-price">₹${product.price.toLocaleString("en-IN")}</p>
                <button class="shop__cart" type="button" data-product-index="${index}">Add to Cart</button>
            </div>
        </article>
    `).join("");
}

function renderCart() {
    let total = 0;
    cartItems.innerHTML = cart.map((product, index) => {
        const price = Number(String(product.price).replace(/[₹,\s]/g, ""));
        total += price * product.quantity;
        return `
            <article class="add-cart-item">
                <div><h3>${product.name}</h3><p>₹${price.toLocaleString("en-IN")}</p></div>
                <div class="add-cart-quantity">
                    <button type="button" data-action="decrease" data-index="${index}" aria-label="Decrease quantity">-</button>
                    <span>${product.quantity}</span>
                    <button type="button" data-action="increase" data-index="${index}" aria-label="Increase quantity">+</button>
                </div>
                <button class="add-cart-remove" type="button" data-action="remove" data-index="${index}">Remove</button>
            </article>
        `;
    }).join("");
    cartEmpty.hidden = cart.length > 0;
    cartTotal.textContent = total.toLocaleString("en-IN");
    updateCartCount();
}

productList.addEventListener("click", event => {
    const button = event.target.closest("[data-product-index]");
    if (!button) return;
    addProduct(products[Number(button.dataset.productIndex)]);
    button.textContent = "Added";
    setTimeout(() => { button.textContent = "Add to Cart"; }, 1000);
});

cartItems.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const index = Number(button.dataset.index);
    const action = button.dataset.action;
    if (action === "increase") cart[index].quantity += 1;
    if (action === "decrease") cart[index].quantity > 1 ? cart[index].quantity -= 1 : cart.splice(index, 1);
    if (action === "remove") cart.splice(index, 1);
    saveCart();
});

menuButton.addEventListener("click", () => sideNav.classList.add("active"));
closeMenuButton.addEventListener("click", () => sideNav.classList.remove("active"));
sideNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => sideNav.classList.remove("active")));
document.getElementById("add-cart-checkout").addEventListener("click", () => {
    alert(cart.length ? "Checkout is ready for the next step." : "Your cart is empty.");
});

renderProducts();
renderCart();
