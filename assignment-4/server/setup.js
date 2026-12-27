require("dotenv").config();
const { Client } = require("pg");
const products = require("./seed-products.json");

async function setup() {
  const admin = new Client({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: "postgres"
  });
  await admin.connect();
  const found = await admin.query("SELECT 1 FROM pg_database WHERE datname = $1", [process.env.DB_NAME]);
  if (found.rowCount === 0) {
    await admin.query("CREATE DATABASE " + process.env.DB_NAME);
  }
  await admin.end();

  const pool = require("./db");

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      price NUMERIC(10, 2) NOT NULL,
      image TEXT,
      description TEXT
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS orders (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id),
      total NUMERIC(10, 2) NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS order_items (
      id SERIAL PRIMARY KEY,
      order_id INTEGER NOT NULL REFERENCES orders(id),
      product_id INTEGER NOT NULL REFERENCES products(id),
      quantity INTEGER NOT NULL,
      price NUMERIC(10, 2) NOT NULL
    )
  `);

  const count = await pool.query("SELECT COUNT(*) FROM products");
  if (Number(count.rows[0].count) === 0) {
    for (const p of products) {
      await pool.query(
        "INSERT INTO products (name, price, image, description) VALUES ($1, $2, $3, $4)",
        [p.name, p.price, p.image, p.description]
      );
    }
  }

  console.log("Database is ready");
  await pool.end();
}

setup().catch(function (error) {
  console.log("Setup failed: " + error.message);
  process.exit(1);
});
