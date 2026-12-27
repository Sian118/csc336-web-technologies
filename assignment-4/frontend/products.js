let products = [];

const grid = document.getElementById("product-grid");
const box = document.getElementById("product-detail");

if (grid) {
  loadProducts();
}
if (box) {
  loadOneProduct();
}

function loadProducts() {
  fetch("/api/products")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      products = data;
      showProducts();
    })
    .catch(function () {
      grid.innerHTML = "<p>Products could not be loaded.</p>";
    });
}

function showProducts() {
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

function loadOneProduct() {
  const id = Number(new URLSearchParams(window.location.search).get("id")) || 1;
  fetch("/api/products/" + id)
    .then(function (response) {
      if (!response.ok) {
        throw new Error("not found");
      }
      return response.json();
    })
    .then(function (p) {
      products = [p];
      showOneProduct(p);
    })
    .catch(function () {
      box.innerHTML = "<p>Product not found.</p>";
    });
}

function showOneProduct(p) {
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
  addToCart(products[0], qty);
  document.getElementById("added-msg").textContent = "Added to cart!";
}
