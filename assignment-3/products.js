let products = [];

fetch("products.json")
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    products = data;
    showProducts();
    showOneProduct();
  })
  .catch(function () {
    alert("Products could not be loaded");
  });

function showProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) {
    return;
  }
  grid.innerHTML = products.map(function (p) {
    return `
      <div class="col">
        <div class="card">
          <a href="product.html?id=${p.id}"><img src="${p.image}" class="card-img-top" alt="${p.name}"></a>
          <div class="card-body">
            <h5 class="card-title">${p.name}</h5>
            <p>$${p.price.toFixed(2)}</p>
            <button class="btn btn-dark add-btn" onclick="addById(${p.id})">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function addById(id) {
  const product = products.find(function (p) {
    return p.id === id;
  });
  addToCart(product, 1);
}

function showOneProduct() {
  const box = document.getElementById("product-detail");
  if (!box) {
    return;
  }
  const id = Number(new URLSearchParams(window.location.search).get("id")) || 1;
  const p = products.find(function (item) {
    return item.id === id;
  });
  if (!p) {
    box.innerHTML = "<p>Product not found.</p>";
    return;
  }
  document.title = p.name + " - Knotty";
  box.innerHTML = `
    <div class="col-12 col-md-6">
      <img src="${p.image}" class="img-fluid" alt="${p.name}">
    </div>
    <div class="col-12 col-md-6">
      <h1>${p.name}</h1>
      <h3>$${p.price.toFixed(2)}</h3>
      <p>${p.description}</p>
      <label for="q">Quantity</label>
      <input type="number" id="q" class="form-control w-25 mb-3" value="1" min="1">
      <button class="btn btn-dark" id="add-one" onclick="addFromPage(${p.id})">Add to Cart</button>
      <p class="mt-3 text-success" id="added-msg"></p>
    </div>
  `;
}

function addFromPage(id) {
  let qty = parseInt(document.getElementById("q").value);
  if (isNaN(qty) || qty < 1) {
    qty = 1;
  }
  const product = products.find(function (p) {
    return p.id === id;
  });
  addToCart(product, qty);
  document.getElementById("added-msg").textContent = "Added to cart!";
}
