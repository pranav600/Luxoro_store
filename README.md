<div align="center">

<img src="https://img.shields.io/badge/Luxoro-Fashion%20Store-gold?style=for-the-badge&logo=shopify&logoColor=white" alt="Luxoro" />

# LUXORO — Fashion E-Commerce Platform

**A modern, full-stack fashion store built with AI-assisted engineering.**

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![Cloudinary](https://img.shields.io/badge/Cloudinary-Images-3448C5?style=flat-square&logo=cloudinary&logoColor=white)](https://cloudinary.com/)
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?style=flat-square&logo=vercel)](https://vercel.com/)

<br/>

🌐 **[Live Demo](https://luxoro-store.vercel.app/)** &nbsp;•&nbsp; 👨‍💻 **[Portfolio](https://www.joshipranav.dev)**

</div>

---

## 📌 Overview

**Luxoro** is a production-grade fashion e-commerce platform designed for a premium shopping experience. The project features a fully separated frontend and backend architecture, real REST API communication, cloud image storage, and is deployed to production.

The application was developed using an **AI-assisted engineering workflow** — using AI agents as development partners while keeping all architectural decisions, validation, testing, and final implementation under developer control.

### Product Categories

| Category | Description |
|---|---|
| 👑 Royal | Exclusive premium fashion collection |
| ☀️ Summer | Lightweight seasonal styles |
| ❄️ Winter | Cold weather fashion essentials |
| 💎 Accessories | Curated fashion accessories |

---

## 🧰 Tech Stack

<table>
<tr>
<td valign="top" width="33%">

**Frontend**
- Next.js 15 (App Router)
- React 19
- TypeScript 5
- Tailwind CSS 4
- Framer Motion (animations)
- Axios (HTTP client)
- React Toastify (notifications)
- Lucide React (icons)
- Keen Slider / React Slick (carousels)

</td>
<td valign="top" width="33%">

**Backend**
- Node.js
- Express.js 5
- Mongoose 8 (ODM)
- JWT (authentication)
- bcryptjs (password hashing)
- Multer (file uploads)
- Nodemailer (email)
- Cloudinary SDK (image storage)

</td>
<td valign="top" width="33%">

**Infrastructure**
- MongoDB Atlas (database)
- Cloudinary (image CDN)
- Vercel (frontend host)
- Render (backend host)

**Dev & AI Tools**
- Antigravity (AI coding env)
- Gemini / Claude / ChatGPT
- Git & GitHub
- VS Code

</td>
</tr>
</table>

---

## 🏗️ Architecture

Luxoro follows a clean **separated frontend and backend** architecture, with each layer deployed independently.

```
                    ┌──────────────────────┐
                    │      Luxoro User      │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │   Next.js Frontend   │
                    │   (Vercel — Global)  │
                    └──────────┬───────────┘
                               │
                         REST API Calls
                               │
                               ▼
                    ┌──────────────────────┐
                    │  Node.js + Express   │
                    │  Backend (Render)    │
                    └───────┬───────┬──────┘
                            │       │
                            ▼       ▼
                  ┌──────────────┐ ┌─────────────┐
                  │ MongoDB Atlas │ │  Cloudinary │
                  │   Database   │ │  Image CDN  │
                  └──────────────┘ └─────────────┘
```

---

## 📁 Project Structure

```
luxoro_store/
│
├── frontend/                     # Next.js Application (TypeScript)
│   ├── src/
│   │   ├── app/                  # Next.js App Router pages
│   │   │   ├── cart/             # Shopping cart page
│   │   │   ├── checkout/         # Checkout flow
│   │   │   ├── login/            # Authentication
│   │   │   ├── signup/           # User registration
│   │   │   ├── product/          # Product detail page
│   │   │   ├── profile/          # User profile & orders
│   │   │   ├── search/           # Product search
│   │   │   ├── order-success/    # Post-order confirmation
│   │   │   └── user_category/    # Category browsing
│   │   ├── components/           # Reusable UI components
│   │   │   ├── auth/             # Auth-related components
│   │   │   ├── home/             # Homepage sections
│   │   │   ├── layout/           # Navbar, Footer, etc.
│   │   │   ├── product/          # Product cards & lists
│   │   │   ├── profile/          # Profile UI
│   │   │   └── ui/               # Base UI primitives
│   │   ├── context/              # React context (global state)
│   │   └── lib/                  # Utility functions & API helpers
│   ├── public/                   # Static assets
│   ├── tailwind.config.js
│   ├── next.config.ts
│   └── package.json
│
├── backend/                      # Node.js + Express API
│   ├── controllers/
│   │   ├── productController.js  # Product CRUD logic
│   │   └── orderController.js    # Order management logic
│   ├── models/
│   │   ├── user.js               # User schema
│   │   ├── cart.js               # Cart schema
│   │   ├── order.js              # Order schema
│   │   ├── royal.js              # Royal products schema
│   │   ├── summer.js             # Summer products schema
│   │   ├── winter.js             # Winter products schema
│   │   └── accessories.js        # Accessories schema
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints (login/register)
│   │   ├── productRoutes.js      # Product endpoints
│   │   ├── cartRoutes.js         # Cart endpoints
│   │   ├── orderRoutes.js        # Order endpoints
│   │   └── userRoutes.js         # User profile endpoints
│   ├── middleware/               # Auth guards, error handlers
│   ├── cloudinaryConfig.js       # Cloudinary setup
│   ├── server.js                 # Express app entry point
│   └── package.json
│
└── README.md
```

---

## ✨ Features

- **Product Browsing** — Browse products across 4 fashion categories
- **Product Detail Pages** — Full product information with image gallery
- **Search** — Debounced, real-time product search
- **Shopping Cart** — Add, update, and remove items
- **Checkout Flow** — End-to-end purchase flow
- **User Authentication** — JWT-based login and registration
- **User Profile** — View profile and order history
- **Order Management** — Place and track orders
- **Admin Product Management** — Add and manage products with image uploads
- **Cloudinary Image Storage** — Optimized cloud image hosting
- **Responsive UI** — Mobile-first, fully responsive design
- **Animations** — Smooth transitions powered by Framer Motion

---

## 🚀 Getting Started

### Prerequisites

- Node.js `v18+`
- npm or yarn
- MongoDB Atlas account
- Cloudinary account

### Environment Variables

Create `.env` files before starting each service.

**`backend/.env`**
```env
PORT=5000
MONGO_URL=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

**`frontend/.env.local`**
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000
```

> **Never commit real credentials or API keys to version control.**

### Run Locally

**Backend**

```bash
cd backend
npm install
npm run dev        # Development with nodemon
# or
npm start          # Production
```

**Frontend**

```bash
cd frontend
npm install
npm run frontend   # Next.js dev server with Turbopack
```

The frontend will be available at `http://localhost:3000`.

---

## 🌐 Deployment

| Service | Platform | Notes |
|---|---|---|
| **Frontend** | [Vercel](https://vercel.com/) | Auto-deploys from `main` branch |
| **Backend** | [Render](https://render.com/) | Node.js web service |
| **Database** | [MongoDB Atlas](https://www.mongodb.com/atlas) | Cloud hosted cluster |
| **Images** | [Cloudinary](https://cloudinary.com/) | CDN image delivery |

---

## 🤖 AI-Assisted Engineering Workflow

One of the primary goals of this project was to explore how AI coding agents can be integrated into a real software development lifecycle — not as a code autocomplete tool, but as an active **engineering partner**.

```
                 ┌───────────────────────┐
                 │       Problem         │
                 └───────────┬───────────┘
                             │
                             ▼
                 ┌───────────────────────┐
                 │     Antigravity       │
                 │   AI Coding Agent     │
                 └───────────┬───────────┘
                             │
             ┌───────────────┼───────────────┐
             ▼               ▼               ▼
        ┌─────────┐    ┌──────────┐    ┌──────────┐
        │ Gemini  │    │  Claude  │    │ ChatGPT  │
        └────┬────┘    └────┬─────┘    └─────┬────┘
             │              │                │
             └──────────────┼────────────────┘
                            ▼
                  Analysis & Suggestions
                            │
                            ▼
                  Developer Validation
                            │
                            ▼
                      Implementation
                            │
                            ▼
                          Testing
                            │
                            ▼
                       Final Decision
```

### AI Tools & Their Roles

| Tool | Primary Usage |
|---|---|
| **Antigravity** | Primary AI development environment — codebase exploration, debugging, architecture |
| **Gemini** | Code analysis, implementation suggestions, debugging assistance |
| **Claude** | Codebase reasoning, refactoring discussions, architecture analysis |
| **ChatGPT** | Technical explanations, problem decomposition, documentation |

---

## 🧠 Development Process

> **The goal was not to generate the maximum amount of code. The goal was to use AI to improve engineering velocity without removing engineering judgment.**

### Core Workflow

```
Identify Problem
      ↓
Provide AI with full context
      ↓
Ask for multiple approaches
      ↓
Evaluate trade-offs
      ↓
Choose and implement solution
      ↓
Test & validate
      ↓
Iterate if needed
```

### AI vs Developer Responsibilities

| AI Was Used For | Developer Remained Responsible For |
|---|---|
| Codebase exploration | Understanding the problem |
| Debugging hypotheses | Choosing the architecture |
| Generating implementation ideas | Evaluating all AI suggestions |
| Explaining unfamiliar code | Reviewing and testing changes |
| Refactoring strategy proposals | Rejecting incorrect approaches |
| Edge-case analysis | Security and configuration decisions |
| Architecture trade-off discussions | Final implementation decisions |

> **AI as Copilot. Engineer as Pilot.**

---

## 🐛 Debugging Workflow

Production issues were approached systematically rather than applying AI-generated fixes blindly.

```
Production Error
      ↓
Reproduce the issue locally
      ↓
Collect error messages and logs
      ↓
Analyze code and configuration
      ↓
Ask AI for hypotheses
      ↓
Test each hypothesis independently
      ↓
Reject incorrect suggestions
      ↓
Implement the verified solution
      ↓
Retest in production
      ↓
Deploy
```

---

## ♻️ Refactoring Approach

Larger components and duplicated logic were refactored using AI-assisted responsibility analysis.

**Before — monolithic structure:**
```
ProductPage
 ├── API logic
 ├── Product listing
 ├── Product card
 ├── Filtering
 ├── Search
 └── UI state management
```

**After — separated responsibilities:**
```
ProductPage
│
├── ProductList
├── ProductCard
├── ProductFilters
├── SearchBar
└── useProducts (API/Hook Layer)
```

Refactoring decisions were always driven by **maintainability**, not abstraction for its own sake.

---

## 🧪 Validation Process

AI-assisted changes were never considered complete simply because the code compiled.

```
AI-suggested change
      ↓
Code review
      ↓
Run the application
      ↓
Test expected behaviour
      ↓
Test edge cases
      ↓
Verify existing functionality is unbroken
      ↓
Fix any regressions
      ↓
Final validation
```

---

## 💡 Key Learnings

1. **AI is strongest when given context** — better context produces better suggestions.
2. **AI suggestions always need validation** — AI can identify useful possibilities but can make incorrect assumptions about your specific architecture.
3. **Debugging is about understanding, not just fixing** — knowing *why* an error happened is more valuable than removing the error message.
4. **Don't over-engineer** — AI can propose sophisticated abstractions that may not suit the actual project requirements. Evaluate before adopting.
5. **AI changes the question you ask** — instead of *"How do I write this?"*, the workflow becomes *"What is actually happening, what are the solutions, and which is appropriate for this context?"*

---

## 📊 Impact Summary

| Area | Traditional Approach | AI-Assisted Approach |
|---|---|---|
| Debugging | Manual investigation across all layers | AI hypotheses + developer validation |
| Code understanding | Manually navigating large codebases | AI-assisted codebase analysis |
| Refactoring | Hard to identify component boundaries | AI-assisted responsibility analysis |
| Feature planning | Ambiguous requirements | Break into concrete engineering tasks |
| Architecture | Evaluate options manually | AI trade-off analysis + developer decision |
| Error handling | Investigate symptoms from scratch | Combine logs, code analysis, and AI hypotheses |

---

## 🔗 Links

- 🌐 **Live Project:** [https://luxoro-store.vercel.app/](https://luxoro-store.vercel.app/)
- 👨‍💻 **Portfolio:** [https://www.joshipranav.dev](https://www.joshipranav.dev)

---

<div align="center">

## 👨‍💻 Developer

**Pranav Joshi**

*Full-Stack Developer*

`React.js` • `Next.js` • `Node.js` • `MongoDB` • `AI-Assisted Development`

<br/>

*Built with an AI-assisted engineering workflow using Antigravity, Gemini, Claude, and ChatGPT.*

> **Understand → Investigate → Reason → Implement → Validate → Improve**

</div>
