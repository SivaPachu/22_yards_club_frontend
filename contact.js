// ================================
// SIDE NAVBAR SECTION
// ================================

const menuIcon = document.getElementById("menuicon");
const sideNav = document.getElementById("sidenav");
const closeNav = document.getElementById("closenav");
const sideLinks = sideNav ? sideNav.querySelectorAll("a") : [];

if (menuIcon && sideNav) {
    menuIcon.addEventListener("click", function () {
        sideNav.classList.add("active");
    });
}

if (closeNav && sideNav) {
    closeNav.addEventListener("click", function () {
        sideNav.classList.remove("active");
    });
}

sideLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        sideNav.classList.remove("active");
    });
});


// ================================
// CONTACT FORM VALIDATION
// ================================

var contactForm = document.getElementById("contactForm");

var nameInput = document.getElementById("name");
var email = document.getElementById("email");
var phone = document.getElementById("phone");
var message = document.getElementById("message");

var nameError = document.getElementById("nameError");
var emailError = document.getElementById("emailError");
var phoneError = document.getElementById("phoneError");
var messageError = document.getElementById("messageError");


// ================================
// REGEX PATTERNS
// ================================

// Name: only letters and spaces
var nameRegex = /^[A-Za-z ]+$/;

// Email: Gmail, Outlook or Yahoo
var emailRegex = /^[A-Za-z0-9._%+-]+@(gmail|outlook|yahoo)\.com$/;

// Phone: exactly 10 digits
var phoneRegex = /^[0-9]{10}$/;

// Message: at least one character
var messageRegex = /^(?=.*[A-Za-z0-9]).+$/;


// ================================
// FORM CHECK FUNCTION
// ================================

function checkForm() {

    var nameValue = nameInput.value.trim();
    var emailValue = email.value.trim();
    var phoneValue = phone.value.trim();
    var messageValue = message.value.trim();


    // ================================
    // NAME VALIDATION
    // ================================

    if (nameValue === "") {

        nameError.textContent = "Name is required";
        nameError.classList.remove("hidden");

    }
    else if (!nameRegex.test(nameValue)) {

        nameError.textContent =
            "Name should contain only letters";

        nameError.classList.remove("hidden");

    }
    else {

        nameError.textContent = "";
        nameError.classList.add("hidden");

    }


    // ================================
    // EMAIL VALIDATION
    // ================================

    if (emailValue === "") {

        emailError.textContent = "Email is required";
        emailError.classList.remove("hidden");

    }
    else if (!emailRegex.test(emailValue)) {

        emailError.textContent =
            "Please enter a valid Gmail, Outlook, or Yahoo email";

        emailError.classList.remove("hidden");

    }
    else {

        emailError.textContent = "";
        emailError.classList.add("hidden");

    }


    // ================================
    // PHONE VALIDATION
    // ================================

    if (phoneValue === "") {

        phoneError.textContent = "Phone number is required";
        phoneError.classList.remove("hidden");

    }
    else if (!phoneRegex.test(phoneValue)) {

        phoneError.textContent =
            "Phone number must contain exactly 10 digits";

        phoneError.classList.remove("hidden");

    }
    else {

        phoneError.textContent = "";
        phoneError.classList.add("hidden");

    }


    // ================================
    // MESSAGE VALIDATION
    // ================================

    if (messageValue === "") {

        messageError.textContent = "Message is required";
        messageError.classList.remove("hidden");

    }
    else if (!messageRegex.test(messageValue)) {

        messageError.textContent =
            "Please enter a valid message";

        messageError.classList.remove("hidden");

    }
    else {

        messageError.textContent = "";
        messageError.classList.add("hidden");

    }


    // ================================
    // RETURN FORM STATUS
    // ================================

    return (
        nameValue !== "" &&
        nameRegex.test(nameValue) &&
        emailValue !== "" &&
        emailRegex.test(emailValue) &&
        phoneValue !== "" &&
        phoneRegex.test(phoneValue) &&
        messageValue !== "" &&
        messageRegex.test(messageValue)
    );
}


// ================================
// CHECK WHILE TYPING
// ================================

nameInput.addEventListener("input", checkForm);
email.addEventListener("input", checkForm);
phone.addEventListener("input", checkForm);
message.addEventListener("input", checkForm);


// ================================
// FORM SUBMIT
// ================================

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (checkForm()) {

        alert("Your Response is saved! Thanks for contacting us!");

        contactForm.reset();

        nameError.classList.add("hidden");
        emailError.classList.add("hidden");
        phoneError.classList.add("hidden");
        messageError.classList.add("hidden");
    }

});


// ================================
// ADD TO CART FUNCTIONALITY
// ================================

const addCartButtons = document.querySelectorAll(".add-cart-btn");
const cartCount = document.getElementById("cart-count");

// Get cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];


// ================================
// UPDATE CART COUNT
// ================================

function updateCartCount() {

    let totalItems = 0;

    cart.forEach(product => {
        totalItems += product.quantity;
    });

    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}


// ================================
// ADD PRODUCT TO CART
// ================================

addCartButtons.forEach(button => {

    button.addEventListener("click", function () {

        const name = this.dataset.name;
        const price = Number(this.dataset.price);
        const image = this.dataset.image;

        // Check whether product already exists
        const existingProduct = cart.find(
            product => product.name === name
        );

        if (existingProduct) {

            existingProduct.quantity++;

        }
        else {

            cart.push({
                name: name,
                price: price,
                image: image,
                quantity: 1
            });

        }

        // Save cart
        localStorage.setItem("cart", JSON.stringify(cart));

        // Update count
        updateCartCount();

        // Button message
        this.innerHTML =
            '<i class="fa-solid fa-check"></i> Added';

        setTimeout(() => {

            this.innerHTML =
                '<i class="fa-solid fa-cart-plus"></i> Add to Cart';

        }, 1000);

    });

});


// ================================
// UPDATE CART COUNT ON PAGE LOAD
// ================================

updateCartCount();