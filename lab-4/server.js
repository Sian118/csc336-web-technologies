const express = require("express");
const path = require("path");

const app = express();

const products = [
  { id: 1, name: "Ceramic Mug", price: 18.0 },
  { id: 2, name: "Silver Ring", price: 32.0 },
  { id: 3, name: "Soy Candle", price: 14.5 },
  { id: 4, name: "Woven Basket", price: 27.0 },
  { id: 5, name: "Leather Wallet", price: 45.0 },
  { id: 6, name: "Wall Art Print", price: 22.0 }
];

app.get("/api/products", function (req, res) {
  res.status(200).json(products);
});

app.use(express.static(path.join(__dirname, "public")));

app.listen(3000, function () {
  console.log("Server running at http://localhost:3000");
});
