# Server (Node.js + Express + PostgreSQL)

## What it needs
- Node.js
- PostgreSQL running on your computer (you need the password you chose when you installed it)
- The database is called `knotty`. `npm run setup` creates it, the 4 tables (users, products, orders, order_items) and the 8 products.

## How to run
1. Open a terminal in this `server` folder.
2. `npm install`
3. Copy `.env.example` to `.env` and write your PostgreSQL password in `DB_PASSWORD`.
4. `npm run setup`
5. `npm start`
6. Open http://localhost:3000

## API
| Method | Route | Needs login | Status codes |
|---|---|---|---|
| GET | /api/products | no | 200 |
| GET | /api/products/:id | no | 200, 400, 404 |
| POST | /api/auth/register | no | 201, 400, 409 |
| POST | /api/auth/login | no | 200, 400, 401 |
| POST | /api/orders | yes (token) | 201, 400, 401 |

Passwords are hashed with bcrypt. Login gives a JWT token, sent as `Authorization: Bearer <token>`.
Middleware: `logger` (prints every request) and `requireLogin` (checks the token), both in `middleware.js`.
