const express = require("express");
const Product = require("../models/Product");
const { MAX_QTY, FREE_SHIPPING_FROM, SHIPPING_COST } = require("../config");
const router = express.Router();

function findProduct(id) {
  if (!/^[0-9a-fA-F]{24}$/.test(id)) {
    return Promise.resolve(null);
  }
  return Product.findById(id);
}

function limitMessage(product) {
  const limit = Math.min(MAX_QTY, product.stock);
  const reason = product.stock < MAX_QTY ? "only " + product.stock + " in stock" : "the limit is " + MAX_QTY + " per product";
  return "You can have at most " + limit + " of " + product.name + " in your cart (" + reason + ")";
}

router.post("/add/:id", async function (req, res, next) {
  try {
    const back = req.get("Referer") || "/";
    const product = await findProduct(req.params.id);
    if (!product) {
      req.flash("error", "Product not found");
      return res.redirect(back);
    }
    if (product.stock < 1) {
      req.flash("error", product.name + " is out of stock");
      return res.redirect(back);
    }

    let qty = parseInt(req.body.qty);
    if (isNaN(qty) || qty < 1) {
      qty = 1;
    }

    const cart = req.session.cart || [];
    const item = cart.find(function (i) {
      return i.productId === String(product._id);
    });
    const already = item ? item.qty : 0;

    if (already + qty > Math.min(MAX_QTY, product.stock)) {
      req.flash("error", limitMessage(product));
      return res.redirect(back);
    }

    if (item) {
      item.qty = already + qty;
    } else {
      cart.push({ productId: String(product._id), qty: qty });
    }
    req.session.cart = cart;
    req.flash("success", product.name + " added to cart");
    res.redirect(back);
  } catch (error) {
    next(error);
  }
});

router.get("/", async function (req, res, next) {
  try {
    const cart = req.session.cart || [];
    const ids = cart.map(function (entry) {
      return entry.productId;
    });
    const products = await Product.find({ _id: { $in: ids } });

    const items = [];
    const kept = [];
    cart.forEach(function (entry) {
      const product = products.find(function (p) {
        return String(p._id) === entry.productId;
      });
      if (product) {
        items.push({ product: product, qty: entry.qty, lineTotal: product.price * entry.qty });
        kept.push(entry);
      }
    });

    if (kept.length !== cart.length) {
      req.session.cart = kept;
      req.flash("error", "An item was removed from your cart because the product no longer exists");
      return res.redirect("/cart");
    }

    const subtotal = items.reduce(function (sum, item) {
      return sum + item.lineTotal;
    }, 0);
    const freeShipping = subtotal >= FREE_SHIPPING_FROM;
    const shipping = freeShipping ? 0 : SHIPPING_COST;

    res.render("cart", {
      title: "Your Cart",
      items: items,
      subtotal: subtotal,
      freeShipping: freeShipping,
      shipping: shipping,
      total: subtotal + shipping,
      remaining: FREE_SHIPPING_FROM - subtotal,
      maxQty: MAX_QTY
    });
  } catch (error) {
    next(error);
  }
});

router.post("/update/:id", async function (req, res, next) {
  try {
    const cart = req.session.cart || [];
    const item = cart.find(function (i) {
      return i.productId === req.params.id;
    });
    if (!item) {
      req.flash("error", "That item is not in your cart");
      return res.redirect("/cart");
    }

    const qty = parseInt(req.body.qty);
    if (isNaN(qty)) {
      req.flash("error", "Please enter a valid quantity");
      return res.redirect("/cart");
    }

    if (qty <= 0) {
      req.session.cart = cart.filter(function (i) {
        return i.productId !== req.params.id;
      });
      req.flash("success", "Item removed from cart");
      return res.redirect("/cart");
    }

    const product = await findProduct(req.params.id);
    if (!product) {
      req.session.cart = cart.filter(function (i) {
        return i.productId !== req.params.id;
      });
      req.flash("error", "An item was removed from your cart because the product no longer exists");
      return res.redirect("/cart");
    }

    if (qty > Math.min(MAX_QTY, product.stock)) {
      req.flash("error", limitMessage(product));
      return res.redirect("/cart");
    }

    item.qty = qty;
    req.session.cart = cart;
    req.flash("success", "Cart updated");
    res.redirect("/cart");
  } catch (error) {
    next(error);
  }
});

router.post("/remove/:id", function (req, res) {
  const cart = req.session.cart || [];
  req.session.cart = cart.filter(function (i) {
    return i.productId !== req.params.id;
  });
  req.flash("success", "Item removed from cart");
  res.redirect("/cart");
});

router.post("/clear", function (req, res) {
  req.session.cart = [];
  req.flash("success", "Cart cleared");
  res.redirect("/cart");
});

module.exports = router;
