<h1 align="center">
  <img src="https://luxoro-store.vercel.app/favicon.ico" width="32" height="32" />
  Luxoro Store
</h1>

<p align="center">
  A full-stack luxury e-commerce platform built with <strong>Next.js 15</strong>, <strong>Node.js</strong>, <strong>Express</strong>, and <strong>MongoDB</strong>.
  <br />
  Browse curated collections — Royal, Summer, Winter &amp; Accessories — with a seamless shopping experience.
</p>

<p align="center">
  <a href="https://luxoro-store.vercel.app" target="_blank">
    <img alt="Live Demo" src="https://img.shields.io/badge/Live%20Demo-luxoro--store.vercel.app-blueviolet?style=for-the-badge&logo=vercel" />
  </a>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript" />
  <img alt="MongoDB" src="https://img.shields.io/badge/MongoDB-Atlas-green?style=for-the-badge&logo=mongodb" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/TailwindCSS-4-38bdf8?style=for-the-badge&logo=tailwindcss" />
</p>

---

## ✨ Features

- 🛍️ **Product Catalogue** — Royal, Summer, Winter & Accessories categories
- 🔐 **Authentication** — JWT-based signup / login with secure bcrypt password hashing
- 🛒 **Cart & Checkout** — Add to cart, quantity management, and order placement
- 📦 **Order Management** — Full order history and order-success confirmation page
- 🔍 **Search** — Real-time product search with debounce
- 🖼️ **Image Uploads** — Cloudinary integration for product images
- 📱 **Responsive Design** — Mobile-first layout with Tailwind CSS v4
- 🎨 **Animations** — Smooth transitions powered by Framer Motion
- 📧 **Email Notifications** — Nodemailer for transactional emails
- 📲 **SMS Integration** — Twilio for order notifications

---

## 🗂️ Project Structure

```
luxoro_store/
├── frontend/                  # Next.js 15 + TypeScript app
│   ├── src/
│   │   ├── app/               # App Router pages
│   │   │   ├── cart/          # Shopping cart page
│   │   │   ├── checkout/      # Checkout flow
│   │   │   ├── login/         # Authentication
│   │   │   ├── signup/        # User registration
│   │   │   ├── product/       # Product detail page
│   │   │   ├── profile/       # User profile
│   │   │   ├── search/        # Search results
│   │   │   ├── order-success/ # Post-order confirmation
│   │   │   └── user_category/ # Royal / Summer / Winter / Accessories
│   │   ├── components/        # Reusable UI components
│   │   ├── context/           # React Context (Auth, Cart, etc.)
│   │   ├── config/            # Axios instance & API config
│   │   └── lib/               # Utility helpers
│   └── package.json
│
└── backend/                   # Node.js + Express REST API
    ├── controllers/           # Route controllers (auth, products, orders…)
    ├── middleware/            # JWT auth middleware
    ├── models/                # Mongoose schemas
    │   ├── user.js
    │   ├── cart.js
    │   ├── order.js
    │   ├── royal.js
    │   ├── summer.js
    │   ├── winter.js
    │   └── accessories.js
    ├── routes/                # Express routers
    ├── cloudinaryConfig.js    # Cloudinary setup
    └── server.js              # App entry point
```

---

## 🛠️ Tech Stack

| Layer      | Technology                                          |
| ---------- | --------------------------------------------------- |
| Frontend   | Next.js 15, React 19, TypeScript 5                  |
| Styling    | Tailwind CSS v4, Framer Motion                      |
| UI         | Lucide React, React Icons, React Toastify           |
| Carousel   | Keen Slider, React Slick                            |
| Backend    | Node.js, Express 5                                  |
| Database   | MongoDB Atlas (Mongoose ODM)                        |
| Auth       | JSON Web Tokens (JWT), bcryptjs                     |
| Media      | Cloudinary, Multer                                  |
| Email/SMS  | Nodemailer, Twilio                                  |
| Deployment | Vercel (Frontend), Render (Backend)                 |

---

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9
- A MongoDB Atlas cluster
- Cloudinary account
- (Optional) Twilio & SMTP credentials for notifications

### 1. Clone the repository

```bash
git clone https://github.com/pranav600/Luxoro_store.git
cd Luxoro_store/luxoro_store
```

### 2. Configure environment variables

**Frontend** — create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:7000
```

**Backend** — create `backend/.env`:

```env
PORT=7000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_app_password
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_PHONE_NUMBER=your_twilio_number
```

### 3. Install dependencies & run

```bash
# Backend
cd backend
npm install
npm run dev          # Starts on http://localhost:7000

# Frontend (new terminal)
cd ../frontend
npm install
npm run frontend     # Starts on http://localhost:3000
```

---

## 📡 API Endpoints

| Method | Endpoint              | Description                  | Auth Required |
| ------ | --------------------- | ---------------------------- | ------------- |
| POST   | `/api/auth/signup`    | Register a new user          | ❌            |
| POST   | `/api/auth/login`     | Login & receive JWT token    | ❌            |
| GET    | `/api/products`       | Fetch all products           | ❌            |
| GET    | `/api/users/:id`      | Get user profile             | ✅            |
| GET    | `/api/cart`           | Get user's cart              | ✅            |
| POST   | `/api/cart`           | Add item to cart             | ✅            |
| DELETE | `/api/cart/:id`       | Remove item from cart        | ✅            |
| POST   | `/api/orders`         | Place a new order            | ✅            |
| GET    | `/api/orders`         | Get user's order history     | ✅            |

---

## 🌐 Deployment

| Service  | URL                                                          |
| -------- | ------------------------------------------------------------ |
| Frontend | [luxoro-store.vercel.app](https://luxoro-store.vercel.app)  |
| Backend  | Hosted on Render                                             |

The frontend is deployed on **Vercel** with automatic deployments on every push to `main`.  
The backend is hosted on **Render** as a web service.

---

## 🤝 Contributing

Contributions, issues and feature requests are welcome!

1. Fork the repository
2. Create your feature branch: `git checkout -b feat/amazing-feature`
3. Commit your changes: `git commit -m "feat: add amazing feature"`
4. Push to the branch: `git push origin feat/amazing-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **ISC License**.

---

<p align="center">Made with ❤️ by <a href="https://github.com/pranav600">Pranav Joshi</a></p>
