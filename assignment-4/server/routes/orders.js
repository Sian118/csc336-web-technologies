const express = require("express");
const pool = require("../db");
const { requireLogin } = require("../middleware");
const router = express.Router();

router.post("/", requireLogin, async function (req, res, next) {
  try {
    const items = req.body.items;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "The cart is empty" });
    }

    let total = 0;
    const prices = [];

    for (const item of items) {
      if (!Number.isInteger(item.id) || !Number.isInteger(item.qty) || item.qty < 1) {
        return res.status(400).json({ error: "Each item needs a product id and a quantity of at least 1" });
      }
      const result = await pool.query("SELECT price FROM products WHERE id = $1", [item.id]);
      if (result.rowCount === 0) {
        return res.status(400).json({ error: "Product " + item.id + " does not exist" });
      }
      prices.push(result.rows[0].price);
      total = total + result.rows[0].price * item.qty;
    }

    total = Math.round(total * 100) / 100;

    const order = await pool.query(
      "INSERT INTO orders (user_id, total) VALUES ($1, $2) RETURNING id",
      [req.user.id, total]
    );
    const orderId = order.rows[0].id;

    for (let i = 0; i < items.length; i++) {
      await pool.query(
        "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1, $2, $3, $4)",
        [orderId, items[i].id, items[i].qty, prices[i]]
      );
    }

    res.status(201).json({ orderId: orderId, total: total });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
