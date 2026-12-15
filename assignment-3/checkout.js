const cartArea = document.getElementById("cart-area");

function showCart() {
  if (cart.length === 0) {
    cartArea.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }

  const rows = cart.map(function (item) {
    return `
      <tr>
        <td><img src="${item.image}" alt="${item.name}" width="60"> ${item.name}</td>
        <td>$${item.price.toFixed(2)}</td>
        <td><input type="number" class="form-control qty-input" style="width:90px" min="1" value="${item.qty}" onchange="updateQty(${item.id}, this.value)"></td>
        <td>$${(item.price * item.qty).toFixed(2)}</td>
        <td><button class="btn btn-outline-danger btn-sm remove-btn" onclick="deleteItem(${item.id})">Remove</button></td>
      </tr>
    `;
  }).join("");

  const total = cart.reduce(function (sum, item) {
    return sum + item.price * item.qty;
  }, 0);

  cartArea.innerHTML = `
    <table class="table align-middle">
      <thead><tr><th>Product</th><th>Price</th><th>Quantity</th><th>Subtotal</th><th></th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <h3 class="text-end">Total: $${total.toFixed(2)}</h3>
  `;
}

function updateQty(id, value) {
  let qty = parseInt(value);
  if (isNaN(qty) || qty < 1) {
    qty = 1;
  }
  changeQty(id, qty);
  showCart();
}

function deleteItem(id) {
  removeItem(id);
  showCart();
}

function setError(id, text) {
  document.getElementById(id + "-error").textContent = text;
  document.getElementById(id).classList.toggle("is-invalid", text !== "");
}

document.getElementById("checkout-form").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  let valid = true;

  if (/^[A-Za-z ]{3,}$/.test(name)) {
    setError("name", "");
  } else {
    setError("name", "Name must be at least 3 letters.");
    valid = false;
  }

  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError("email", "");
  } else {
    setError("email", "Enter a valid email, like name@example.com.");
    valid = false;
  }

  if (/^\+?[0-9]{10,13}$/.test(phone)) {
    setError("phone", "");
  } else {
    setError("phone", "Phone must be 10 to 13 digits, like 03001234567.");
    valid = false;
  }

  if (/^.{10,}$/.test(address)) {
    setError("address", "");
  } else {
    setError("address", "Address must be at least 10 characters.");
    valid = false;
  }

  const message = document.getElementById("form-message");
  if (!valid) {
    message.innerHTML = "";
    return;
  }
  if (cart.length === 0) {
    message.innerHTML = '<div class="alert alert-warning">Your cart is empty.</div>';
    return;
  }

  message.innerHTML = '<div class="alert alert-success">Thank you, ' + name + '! Your order has been placed.</div>';
  cart = [];
  saveCart();
  showCart();
  document.getElementById("checkout-form").reset();
});

showCart();
