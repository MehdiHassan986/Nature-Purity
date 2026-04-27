import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import SignUp from './pages/SignUp';
import ProductDetail from './pages/ProductDetail';
import AssignmentDemo from './pages/AssignmentDemo';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="flex flex-col min-h-screen" style={{ fontFamily: "'Poppins', sans-serif" }}>
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/"               element={<Home />} />
              <Route path="/products"       element={<Products />} />
              <Route path="/products/:slug" element={<ProductDetail />} />
              <Route path="/cart"           element={<Cart />} />
              <Route path="/signup"         element={<SignUp />} />
              <Route path="/admin"          element={<AdminDashboard />} />
              <Route path="/demo"           element={<AssignmentDemo />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}
