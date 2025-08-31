// Save to localStorage
function addToCart(name) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name: name});
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart!");
}

// Load cart items
function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let container = document.getElementById("cart-container");

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }

  container.innerHTML = "";
  cart.forEach((item, index) => {
    let div = document.createElement("div");
    div.classList.add("book-card");
    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <h3>${item.name}</h3>
      <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
    `;
    container.appendChild(div);
  });
}

// Remove book from cart
function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1); // remove that book
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart(); // reload cart after removing
}

if (document.title === "My Cart") {
  loadCart();
}
