# 🌿 Nature & Purity – React E-Commerce App
### WEB TECHNOLOGIES (CSC-251) · Assignment 2 · Spring 2026
**Instructor:** Dr. Muhammad Habib &nbsp;|&nbsp; **Due Date:** 19th March, 2026  
**PMAS Arid Agriculture University Rawalpindi – UIIT**

---

## ✅ Assignment Requirements Coverage

| # | Requirement | Status | Where Implemented |
|---|---|---|---|
| 1 | Functional Components | ✅ Done | All `.jsx` files |
| 2 | JSX | ✅ Done | Every component |
| 3 | Props | ✅ Done | `ProductCard`, `ConceptBadge`, `StatCard`, `InfoCard` |
| 4 | State (`useState`) | ✅ Done | Cart, SignUp, Products, Demo pages |
| 5 | Event Handling | ✅ Done | `onClick`, `onChange`, `onSubmit` |
| 6 | Conditional Rendering | ✅ Done | Cart empty state, form success, badges |
| 7 | Lists & Keys | ✅ Done | Products grid, concepts list |
| 8 | `useEffect` Hook | ✅ Done | Live timer, page title update |
| 9 | Form Handling | ✅ Done | SignUp page + Demo form |
| 10 | Component Communication | ✅ Done | CartContext (Context API) |
| 11 | React Router | ✅ Done | 6 routes in `App.jsx` |
| 12 | Reusable Components (3+) | ✅ Done | Header, Footer, ProductCard, ConceptBadge… |
| 13 | Project Structure | ✅ Done | `components/`, `pages/`, `context/`, `data/` |
| 14 | At least 2 pages | ✅ Done | 6 pages total |
| 15 | Dynamic Content Rendering | ✅ Done | Product grid, filtered results, cart items |
| 16 | State Management | ✅ Done | `useState`, `useReducer`, `useContext` |

---

## 📁 Project Structure

```
nature-purity/
├── public/
│   ├── index.html
│   └── images/          ← Product images
├── src/
│   ├── components/      ← Reusable components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── ProductCard.jsx
│   ├── context/
│   │   └── CartContext.jsx    ← Global cart state
│   ├── data/
│   │   └── products.js        ← Product data
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Products.jsx       ← With filters & search
│   │   ├── ProductDetail.jsx
│   │   ├── Cart.jsx           ← Cart with calculations
│   │   ├── SignUp.jsx         ← Form with validation
│   │   └── AssignmentDemo.jsx ← 🎓 Demo of all concepts
│   ├── App.jsx                ← Router setup
│   ├── index.js
│   └── index.css              ← Animations + Tailwind
├── server/
│   └── index.js               ← Node.js + Express API
├── tailwind.config.js
└── package.json
```

---

## 🚀 How to Run

### Frontend (React)
```bash
# Install dependencies
npm install

# Start development server
npm start

# Opens at: http://localhost:3000
```

### Backend (Node.js API) — Optional
```bash
cd server
npm install
npm start

# API runs at: http://localhost:5000
# Test: http://localhost:5000/api/products
```

---

## 📄 Pages & Routes

| Route | Page | Description |
|---|---|---|
| `/` | Home | Hero, benefits, product categories |
| `/products` | Products | Filter by category, price, search |
| `/products/:slug` | Product Detail | Full product info, add to cart |
| `/cart` | Cart | Quantities, totals, promo code |
| `/signup` | Sign Up | Form with validation |
| `/demo` | Assignment Demo | 🎓 Live demo of all React concepts |

---

## 🎯 React Concepts Demonstrated

### Basic React
- **Functional Components** — Every file uses `function ComponentName()` syntax
- **JSX** — HTML-like syntax inside JavaScript throughout
- **Props** — `ProductCard({ product })`, `ConceptBadge({ concept, color })`
- **useState** — Counter, form fields, cart items, filters
- **Event Handling** — `onClick`, `onChange`, `onSubmit` handlers
- **Conditional Rendering** — `{condition && <Component />}` and ternary operators
- **Lists & Keys** — `{products.map(p => <ProductCard key={p.id} ... />)}`

### Advanced React
- **useEffect** — Live timer, `document.title` update, cleanup function
- **Form Handling** — Controlled inputs, validation, error states
- **Component Communication** — CartContext with `useReducer` + `useContext`
- **React Router** — `BrowserRouter`, `Routes`, `Route`, `Link`, `useNavigate`, `useParams`, `useSearchParams`
- **Reusable Components** — Header, Footer, ProductCard used across all pages
- **Project Structure** — Organized folders: `components/`, `pages/`, `context/`, `data/`

---

## 🌐 API Endpoints (Node.js Server)

```
GET    /api/products          → All products (with filters)
GET    /api/products/:slug    → Single product
GET    /api/categories        → All categories
GET    /api/cart              → Cart contents
POST   /api/cart              → Add item to cart
PUT    /api/cart/:id          → Update quantity
DELETE /api/cart/:id          → Remove item
POST   /api/signup            → Register user
POST   /api/signin            → Login user
POST   /api/orders            → Place order
GET    /api/health            → Server status
```

---

## 🎨 Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | Frontend UI library |
| **React Router v6** | Client-side navigation |
| **Tailwind CSS** | Utility-first styling |
| **Node.js + Express** | Backend REST API |
| **Context API + useReducer** | Global state management |
| **Font Awesome 6** | Icons |
| **Google Fonts (Poppins)** | Typography |

---

## 🎓 Promo Code for Testing
Use **`NATURE10`** on the Cart page for a 10% discount.

---

© 2026 Nature & Purity — Built for CSC-251 Assignment 2
