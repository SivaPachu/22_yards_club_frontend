// Top Ad Banner Section
const adBanner = document.getElementById("adbanner");
const closeAdBtn = document.getElementById("closead");

if (closeAdBtn && adBanner) {
    closeAdBtn.addEventListener("click", () => {
        adBanner.style.display = "none";
    });
}


// Side Navbar Section
const menuIcon = document.getElementById("menuicon");
const sideNav = document.getElementById("sidenav");
const closeNav = document.getElementById("closenav");
const sideLinks = sideNav ? sideNav.querySelectorAll("a") : [];

if (menuIcon && sideNav) {
    menuIcon.addEventListener("click", function () {
        sideNav.style.left = "0"; 
    });
}

if (closeNav && sideNav) {
    closeNav.addEventListener("click", function () {
        sideNav.style.left = "-100%"; 
    });
}

sideLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        sideNav.style.left = "-100%";
    });
});


// Slider Banner Section
const slider = document.getElementById("slider");
const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

if (slider && slides.length > 0 && prevBtn && nextBtn) {
    let currentIndex = 0;

    function updateSlider() {
        slider.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    nextBtn.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlider();
    });

    prevBtn.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateSlider();
    });

    setInterval(() => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlider();
    }, 5000);
}


const cartStorageKey = "cart";
let cart = JSON.parse(localStorage.getItem(cartStorageKey)) || [];
const cartCount = document.getElementById("cart-count");

function updateCartCount() {
    if (cartCount) {
        cartCount.textContent = cart.reduce((total, product) => {
            return total + Number(product.quantity || 0);
        }, 0);
    }
}

function saveCart() {
    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
    updateCartCount();
}

function addProductToCart(product) {
    const existingProduct = cart.find(item => item.name === product.name);

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
}

function bindLikeButtons() {
    const heartButtons = document.querySelectorAll(".like__btn");

    heartButtons.forEach(btn => {
        btn.addEventListener("click", function() {
            this.classList.toggle("active");
            const icon = this.querySelector("i");

            if (icon) {
                if (this.classList.contains("active")) {
                    icon.classList.remove("fa-regular");
                    icon.classList.add("fa-solid");
                } else {
                    icon.classList.remove("fa-solid");
                    icon.classList.add("fa-regular");
                }
            }
        });
    });
}

const saleProducts = [
    { name: "Pro English Willow Bat", price: 11500, image: "images/sales/willow_bat.png", category: "bats", badge: "30% OFF" },
    { name: "Match Leather Balls (6)", price: 2800, image: "images/sales/leather_balls.png", category: "balls", badge: "SALE" },
    { name: "Premium Batting Gloves", price: 2200, image: "images/sales/batting_gloves.png", category: "gloves", badge: "20% OFF" },
    { name: "All-Terrain Spikes", price: 4800, image: "images/sales/terrain_spikes.png", category: "shoes", badge: "SALE" },
    { name: "Pro Cricket Helmet", price: 3500, image: "images/sales/cricket_helmet.png", category: "protection", badge: "15% OFF" },
    { name: "Wicket Keeping Gloves", price: 2500, image: "images/sales/wicket_keepin_gloves.png", category: "gloves", badge: "SALE" },
    { name: "Master Blaster Kit Bag", price: 3000, image: "images/sales/kit_bag.png", category: "bags", badge: "40% OFF" },
    { name: "Pro Batting Leg Guards", price: 3800, image: "images/sales/leg_guard.png", category: "protection", badge: "SALE" },
    { name: "Ash Wood Stumps Set", price: 1500, image: "images/sales/stumps_set.png", category: "equipment", badge: "25% OFF" },
    { name: "Inner Thigh Guard", price: 800, image: "images/sales/thigh_guard.png", category: "protection", badge: "SALE" }
];

const saleContainer = document.querySelector("#sale__section .scroller__container");

if (saleContainer) {
    saleContainer.innerHTML = saleProducts.map(product => `
        <div class="scroller__item">
            <span class="sale__badge">${product.badge}</span>
            <img src="${product.image}" alt="${product.name}">
            <h3 style="margin-top:10px;">${product.name}</h3>
            <div class="item__details">
                <p class="price">₹${product.price.toLocaleString("en-IN")} <del>₹${(product.price * 1.4).toLocaleString("en-IN")}</del></p>
                <div class="item__actions">
                    <button class="like__btn" type="button" aria-label="Save ${product.name} to wishlist">
                        <i class="fa-regular fa-heart"></i>
                    </button>
                </div>
            </div>
            <button class="sale__add-cart" type="button" data-product-name="${product.name}" data-product-price="${product.price}" data-product-image="${product.image}" data-product-category="${product.category}">Add to Cart</button>
        </div>
    `).join("");

    saleContainer.querySelectorAll(".sale__add-cart").forEach(button => {
        button.addEventListener("click", function () {
            const product = {
                name: this.dataset.productName,
                price: Number(this.dataset.productPrice),
                image: this.dataset.productImage,
                category: this.dataset.productCategory
            };

            addProductToCart(product);

            const originalText = this.textContent;
            this.textContent = "Added ✓";
            this.classList.add("added");

            setTimeout(() => {
                this.textContent = originalText;
                this.classList.remove("added");
            }, 1200);
        });
    });

    bindLikeButtons();
}

updateCartCount();