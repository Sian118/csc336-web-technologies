let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  showCount();
}

function showCount() {
  const total = cart.reduce(function (sum, item) {
    return sum + item.qty;
  }, 0);
  const badge = document.getElementById("cart-count");
  if (badge) {
    badge.textContent = total;
  }
}

function addToCart(product, qty) {
  const item = cart.find(function (i) {
    return i.id === product.id;
  });
  if (item) {
    item.qty = item.qty + qty;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty: qty });
  }
  saveCart();
}

function removeItem(id) {
  cart = cart.filter(function (i) {
    return i.id !== id;
  });
  saveCart();
}

function changeQty(id, qty) {
  const item = cart.find(function (i) {
    return i.id === id;
  });
  item.qty = qty;
  saveCart();
}

showCount();
