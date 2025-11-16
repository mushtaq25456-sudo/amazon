// Product Section Open
function openProduct(name) {
    document.getElementById("product-detail").style.display = "block";
    document.getElementById("product-title").innerText = name + " Details";
    document.getElementById("product-img").src = "box1.jpg"; // example image
    document.getElementById("product-desc").innerText = "This is the detail of " + name + ".";
}

// Close Product
function closeProduct() {
    document.getElementById("product-detail").style.display = "none";
}

// Cart Functions
let cartItems = [];

function addToCart() {
    const title = document.getElementById("product-title").innerText;
    cartItems.push(title);
    alert(title + " added to cart!");
}

function openCart() {
    document.getElementById("cart").style.display = "block";
    let cartList = document.getElementById("cart-items");
    cartList.innerHTML = "";
    cartItems.forEach(item => {
        let li = document.createElement("li");
        li.innerText = item;
        cartList.appendChild(li);
    });
}

function closeCart() {
    document.getElementById("cart").style.display = "none";
}

// Login Modal
function openLogin() {
    document.getElementById("login-modal").style.display = "flex";
}

function closeLogin() {
    document.getElementById("login-modal").style.display = "none";
}
