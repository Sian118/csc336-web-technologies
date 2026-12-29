# Lab Final - Serve Your E-commerce Site from Express and MongoDB

Name: Sian Ahmed Asif
Roll No: FA24-BCS-118
N = 18
P = (18 mod 5) + 8 = 11 products
Q = (18 mod 5) + 3 = 6 (largest quantity of one product in a cart)
T = 18 x 100 = Rs. 1800 (free shipping from this subtotal)

Same reference site as Assignment 2 (Knotty).

## How to run
1. Copy `.env.example` to `.env` and fill in the values:
   - PORT (optional, default 3000)
   - MONGO_URI (for example mongodb://127.0.0.1:27017/knotty)
   - SESSION_SECRET (any long random text)
2. `npm install`
3. `npm run seed`
4. `npm start`
5. Open http://localhost:3000

## Routes
- GET / - home page, products from the database
- GET /products/:id - product page (404 page for a wrong or missing id)
- POST /cart/add/:id - add a product to the session cart
- GET /cart - cart page with subtotal, shipping and total
- POST /cart/update/:id - change the quantity (0 or less removes the item)
- POST /cart/remove/:id - remove one item
- POST /cart/clear - empty the cart
- any other URL - styled 404 page; errors give a styled 500 page

## Files
- app.js, config.js, middleware.js, seed.js, package.json, .env.example, .gitignore
- models/Product.js
- routes/shop.js, routes/cart.js
- views/index.ejs, product.ejs, cart.ejs, 404.ejs, 500.ejs
- views/partials/header.ejs, footer.ejs
- public/style.css (my Assignment 2 CSS)

## AI tools used
Claude
