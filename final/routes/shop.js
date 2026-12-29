const express = require("express");
const Product = require("../models/Product");
const { MAX_QTY } = require("../config");
const router = express.Router();

router.get("/", async function (req, res, next) {
  try {
    const products = await Product.find();
    res.render("index", { title: "Home", products: products });
  } catch (error) {
    next(error);
  }
});

router.get("/products/:id", async function (req, res, next) {
  try {
    const id = req.params.id;
    let product = null;
    if (/^[0-9a-fA-F]{24}$/.test(id)) {
      product = await Product.findById(id);
    }
    if (!product) {
      return res.status(404).render("404", { title: "Product not found", message: "Product not found" });
    }
    res.render("product", { title: product.name, product: product, maxQty: MAX_QTY });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
