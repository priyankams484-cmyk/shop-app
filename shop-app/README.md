# 🛍 Shop App — Express + MongoDB + React

A full-stack product manager demonstrating:
- Express REST API with full CRUD
- Mongoose schema & MongoDB persistence
- In-memory fallback (works without MongoDB)
- React frontend that fetches, adds, edits, and deletes products

---

## 📁 Project Structure

```
shop-app/
├── backend/
│   ├── server.js        ← Express server + Mongoose + all endpoints
│   └── package.json
└── frontend/
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── main.jsx
        └── App.jsx      ← React UI (fetch / add / edit / delete)
```

---

## 🚀 Setup & Run

### 1. Install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Start the backend

```bash
cd backend
npm start
# or with auto-reload:
npm run dev
```

Server starts on **http://localhost:5000**

> **MongoDB**: If MongoDB is running locally (`mongod`), data persists in the `shop` database.  
> If MongoDB is NOT running, the server falls back to an **in-memory store** automatically.

### 3. Start the frontend

```bash
cd frontend
npm run dev
```

React app starts on **http://localhost:3000**

---

## 🔌 REST API Reference

### Root
| Method | URL | Description |
|--------|-----|-------------|
| GET    | /   | Hello message |

### Products
| Method | URL             | Description              |
|--------|-----------------|--------------------------|
| GET    | /products       | List all products        |
| POST   | /products       | Add a new product        |
| GET    | /products/:id   | Get a single product     |
| PUT    | /products/:id   | Update a product         |
| DELETE | /products/:id   | Delete a product         |

### POST / PUT body (JSON)
```json
{
  "name": "Wireless Mouse",
  "price": 29.99,
  "description": "Ergonomic, 2.4GHz",
  "category": "Electronics",
  "stock": 75
}
```

---

## 🧪 Test the API with curl

```bash
# List products
curl http://localhost:5000/products

# Add a product
curl -X POST http://localhost:5000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"USB Hub","price":24.99,"category":"Electronics","stock":40}'

# Get one product (replace ID)
curl http://localhost:5000/products/<id>

# Update a product
curl -X PUT http://localhost:5000/products/<id> \
  -H "Content-Type: application/json" \
  -d '{"price":19.99,"stock":55}'

# Delete a product
curl -X DELETE http://localhost:5000/products/<id>
```

---

## 🍃 MongoDB (Optional)

Install MongoDB Community Edition from https://www.mongodb.com/try/download/community  
Then start it:

```bash
# macOS (Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

The backend connects automatically to `mongodb://localhost:27017/shop`.

---

## 📦 Key packages

| Package    | Purpose                        |
|------------|-------------------------------|
| express    | HTTP server & routing          |
| mongoose   | MongoDB ODM & schema           |
| cors       | Cross-origin requests          |
| react      | Frontend UI library            |
| vite       | Frontend dev server & bundler  |
