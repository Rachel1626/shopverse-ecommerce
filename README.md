# ShopVerse - E-Commerce Web Application

A full-stack e-commerce platform built with **Node.js**, **Express**, **React (Vite)**, and **MongoDB** (with auto-fallback to in-memory).

## Features

- Product catalog with category filtering
- Shopping cart with quantity management
- Checkout with shipping address
- Order tracking with status updates
- User authentication (JWT)
- Role-based access: **Admin** and **User**
- Admin dashboard: manage products & update order status
- Responsive design

## Quick Start

```bash
# Install dependencies
npm run install-all

# Start both backend and frontend
npm run dev
```

- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000`

> No external MongoDB setup needed — the app auto-starts an in-memory MongoDB and seeds sample data on first run.

## Test Accounts (auto-seeded)

| Role  | Email              | Password |
|-------|--------------------|----------|
| Admin | admin@example.com  | admin123 |
| User  | user@example.com   | user123  |

## API Endpoints

| Method | Endpoint                     | Auth  | Description           |
|--------|------------------------------|-------|-----------------------|
| POST   | /api/auth/register           | -     | Register new user     |
| POST   | /api/auth/login              | -     | Login                 |
| GET    | /api/auth/me                 | JWT   | Get current user      |
| GET    | /api/products                | -     | List products         |
| GET    | /api/products/:id            | -     | Get product by ID     |
| POST   | /api/products                | Admin | Create product        |
| PUT    | /api/products/:id            | Admin | Update product        |
| DELETE | /api/products/:id            | Admin | Delete product        |
| GET    | /api/orders                  | JWT   | List orders (user/admin) |
| POST   | /api/orders                  | JWT   | Place order           |
| PUT    | /api/orders/:id/status       | Admin | Update order status   |

## Project Structure

```
├── server/              # Express backend
│   ├── models/          # Mongoose schemas (User, Product, Order)
│   ├── routes/          # API routes (auth, products, orders)
│   ├── middleware/       # JWT auth & admin guards
│   ├── db.js            # Database connection (MongoDB or in-memory)
│   └── server.js        # Entry point
├── client/              # React frontend (Vite)
│   ├── src/
│   │   ├── context/     # AuthContext & CartContext
│   │   ├── pages/       # Home, Login, Register, Products, Cart, Orders, AdminDashboard
│   │   └── components/  # Navbar, ProductCard, ProtectedRoute
│   └── App.css          # Complete styles
└── package.json         # Root scripts
```

## Tech Stack

- **Frontend:** React 18, React Router 6, Vite
- **Backend:** Node.js, Express
- **Database:** MongoDB / Mongoose (auto in-memory fallback via mongodb-memory-server)
- **Auth:** JSON Web Tokens, bcryptjs
