const express = require("express");
const pool = require("../db");
const router = express.Router();

router.get("/", async function (req, res, next) {
  try {
    const result = await pool.query("SELECT * FROM products ORDER BY id");
    res.status(200).json(result.rows);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async function (req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: "Product id must be a number" });
    }
    const result = await pool.query("SELECT * FROM products WHERE id = $1", [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
