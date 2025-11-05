# MERN Ecommerce Project

A full-stack **Ecommerce web application** built using the **MERN stack** (MongoDB, Express.js, React.js, and Node.js).  
This project allows users to browse products, add them to cart, make secure payments, and manage orders.

---

## Features

### User
- Register and log in with JWT authentication
- Update profile, change password
- View products and product details
- Add products to cart and checkout
- Make payments via Stripe
- View order history

### Backend
- Built with Node.js, Express, and MongoDB
- JWT Authentication & Authorization middleware
- Error handling with custom middleware
- Secure API routes

### Frontend
- Built with React, Redux, and React Router
- Product listing, search, filters, and pagination
- Cart and checkout pages
- Responsive UI with modern design

---

## Project Structure

```
ecommerce/
│
├── backend/                # Node + Express + MongoDB server
│   ├── config/            # Config files (env, database)
│   ├── controllers/       # Business logic
│   ├── middleware/        # Authentication & error handlers
│   ├── models/            # MongoDB models
│   ├── routes/            # Express routes
│   ├── utils/             # Helper utilities
│   ├── app.js             # Express app setup
│   └── server.js          # Server entry point
│
├── frontend/              # React app (client)
│   ├── public/            # Static assets
│   ├── src/               # React components, Redux, actions, etc.
│   └── package.json       # Frontend dependencies
│
├── package.json           # Root package (optional scripts)
└── README.md
```

---

## Prerequisites

Before running this project, ensure you have installed:
- [Node.js](https://nodejs.org/) (v16 or v18 recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) (local or Atlas cloud)
- npm (comes with Node.js)

---

## Environment Configuration

Create a file at `backend/config/config.env` and add the following keys:

```env
# Server Configuration
PORT=4000
NODE_ENV=development

# Database Configuration
# Local MongoDB
DB_URI=mongodb://127.0.0.1:27017/ecommerce
# or use MongoDB Atlas
# DB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/ecommerce

# JWT Authentication
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRE=5d
COOKIE_EXPIRE=5

# Cloudinary (for image uploads)
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

---

## Installation and Running

### 1️ Clone the Repository

```bash
git clone <your-repository-url>
cd ecommerce
```

### 2️ Install Dependencies

**Backend:**

```bash
cd backend
npm install
```

**Frontend:**

```bash
cd ../frontend
npm install
```

### 3️ Run the Project

**Start Backend Server (Terminal 1):**

```bash
cd backend
npm run dev
```

- Uses nodemon to auto-restart when files change
- Runs at `http://localhost:4000`

**Start Frontend React App (Terminal 2):**

```bash
cd frontend
npm start
```

- Runs at `http://localhost:3000`

### 4️ Alternative (if root has concurrently)

If the root `package.json` includes a script like this:

```json
"scripts": {
  "dev": "concurrently \"npm run dev --prefix backend\" \"npm start --prefix frontend\""
}
```

Then you can simply run:

```bash
npm run dev
```

This will launch both servers simultaneously.

---

## Useful Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Starts backend in dev mode with nodemon |
| `npm start` | Runs frontend development server |
| `npm install` | Installs dependencies |

---

## Tech Stack

**Frontend:** React, Redux, Axios, React Router, CSS  
**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, Cloudinary

---
