// === Futuristic Menu Data ===
const menu = [
  { name: "Quantum Milk Tea", price: 120, img: "https://i.imgur.com/7zu8tM8.png" },
  { name: "Galaxy Taro Blast", price: 130, img: "https://i.imgur.com/GHYvXZB.png" },
  { name: "Neon Matcha Fusion", price: 140, img: "https://i.imgur.com/hXJpBMT.png" },
  { name: "Cosmic Brown Sugar", price: 150, img: "https://i.imgur.com/qXrKZrL.png" },
];

// === Display Menu ===
const menuContainer = document.getElementById("menu-items");

menu.forEach(item => {
  const div = document.createElement("div");
  div.classList.add("menu-item");
  div.innerHTML = `
    <img src="${item.img}" alt="${item.name}">
    <h3>${item.name}</h3>
    <p>₱${item.price}</p>
    <button class="add-btn">Add to Cart</button>
  `;
  menuContainer.appendChild(div);
});

// === Cart System ===
const cartDiv = document.getElementById("cart");
let cart = [];

document.querySelectorAll(".add-btn").forEach((btn, i) => {
  btn.addEventListener("click", () => {
    cart.push(menu[i]);
    updateCart();
  });
});

function updateCart() {
  if (cart.length === 0) {
    cartDiv.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }

  cartDiv.innerHTML = cart
    .map(item => `<p>${item.name} - ₱${item.price}</p>`)
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartDiv.innerHTML += `<hr><strong>Total: ₱${total}</strong>`;
}

// === Checkout ===
document.getElementById("checkout").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert("Thank you for ordering from Quantum Bubble Labs! 💜");
  cart = [];
  updateCart();
});
