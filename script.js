// Aggiunge un prodotto direttamente dal pulsante della homepage
function addToCart(name, price, desc, img) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ name, price, desc, img });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(name + " aggiunto al carrello!");
}

// Aggiorna il contatore del carrello nell'header
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let el = document.getElementById("cart-count");
    if (el) el.innerText = cart.length;
}
updateCartCount();

// Funzioni per product.html
function openProduct(name, price, desc, img) {
    localStorage.setItem("currentProduct",
        JSON.stringify({ name, price, desc, img })
    );
    window.location = "product.html";
}

if (location.pathname.includes("product.html")) {
    let p = JSON.parse(localStorage.getItem("currentProduct"));
    document.getElementById("p-name").innerText = p.name;
    document.getElementById("p-price").innerText = "€" + p.price;
    document.getElementById("p-desc").innerText = p.desc;
    document.getElementById("p-img").src = "images/" + p.img;
}

function addFromProduct() {
    let p = JSON.parse(localStorage.getItem("currentProduct"));
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(p);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(p.name + " aggiunto al carrello!");
}

// Funzioni per cart.html
if (location.pathname.includes("cart.html")) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let list = document.getElementById("cart-items");
    let total = 0;
    cart.forEach(p => {
        let li = document.createElement("li");
        li.innerText = ${p.name} – €${p.price};
        list.appendChild(li);
        total += p.price;
    });
    document.getElementById("total").innerText = "Totale: €" + total.toFixed(2);
    document.getElementById("pay").onclick = () => {
        document.getElementById("payment-box").classList.remove("hidden");
    };
}

function fakePay() {
    document.getElementById("payment-result").innerText =
        "❌ Oh no, non hai abbastanza soldi! Vai a lavorare!";
}