let isAdmin = false;
let sweets = [
    { id: 1, name: "Chocolate Bar", category: "Chocolate", price: 50, qty: 10 },
    { id: 2, name: "Lollipop", category: "Candy", price: 10, qty: 0 },
    { id: 3, name: "Cupcake", category: "Bakery", price: 40, qty: 5 }
];

// AUTH
function login() {
    const email = document.getElementById("email").value;
    const pass = document.getElementById("password").value;

    if (email === "admin@sweet.com") isAdmin = true;

    document.getElementById("auth-section").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");

    if (isAdmin) {
        document.getElementById("admin-panel").classList.remove("hidden");
    }

    renderSweets();
}

function logout() {
    location.reload();
}

// SWEETS
function renderSweets() {
    const search = document.getElementById("search").value.toLowerCase();
    const category = document.getElementById("categoryFilter").value;

    const list = document.getElementById("sweet-list");
    list.innerHTML = "";

    sweets
        .filter(s =>
            s.name.toLowerCase().includes(search) &&
            (category === "" || s.category === category)
        )
        .forEach(s => {
            const card = document.createElement("div");
            card.className = "sweet-card";

            card.innerHTML = `
                <h3>${s.name}</h3>
                <p>Category: ${s.category}</p>
                <p>₹${s.price}</p>
                <p>Stock: ${s.qty}</p>
                <button ${s.qty === 0 ? "disabled" : ""} onclick="purchase(${s.id})">
                    Purchase
                </button>
                ${isAdmin ? `<button onclick="deleteSweet(${s.id})">Delete</button>` : ""}
            `;
            list.appendChild(card);
        });
}

function purchase(id) {
    const sweet = sweets.find(s => s.id === id);
    if (sweet.qty > 0) sweet.qty--;
    renderSweets();
}

// ADMIN
function addSweet() {
    const name = document.getElementById("s-name").value;
    const category = document.getElementById("s-category").value;
    const price = +document.getElementById("s-price").value;
    const qty = +document.getElementById("s-qty").value;

    sweets.push({
        id: Date.now(),
        name,
        category,
        price,
        qty
    });

    renderSweets();
}

function deleteSweet(id) {
    sweets = sweets.filter(s => s.id !== id);
    renderSweets();
}
