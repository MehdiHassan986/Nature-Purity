import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { count } = useCart();
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/products?search=${encodeURIComponent(search.trim())}`);
  };

  return (
    <header className="bg-[#2d5016] shadow-lg sticky top-0 z-50">
      {/* Main Nav */}
      <nav className="flex items-center justify-between lg:justify-evenly px-2 sm:px-4 py-2 h-[60px] text-white flex-wrap lg:flex-nowrap">
        {/* Logo */}
        <Link to="/" className="flex items-center border-2 border-transparent hover:border-white transition-all px-3 py-1 rounded">
          <i className="fas fa-leaf text-amber-400 text-2xl mr-2 animate-[float_3s_ease-in-out_infinite]"></i>
          <span className="text-xl sm:text-2xl font-bold font-poppins">Nature & Purity</span>
        </Link>

        {/* Location — hidden on small */}
        <div className="hidden sm:flex items-center border-2 border-transparent hover:border-white transition-all px-2 py-1 cursor-pointer rounded">
          <div className="flex flex-col">
            <p className="text-gray-300 text-xs ml-2">Deliver to</p>
            <div className="flex items-center">
              <i className="fa-solid fa-location-dot"></i>
              <p className="ml-1 text-sm font-bold">Pakistan</p>
            </div>
          </div>
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex items-center w-full lg:w-auto lg:flex-1 lg:max-w-2xl mt-2 lg:mt-0 order-last lg:order-none">
          <div className="flex w-full h-10 rounded-md overflow-hidden hover:ring-2 hover:ring-amber-400 transition-all">
            <select className="bg-gray-200 px-2 text-xs sm:text-sm text-gray-800 border-none focus:outline-none">
              <option>All</option>
              <option>Dry Fruits</option>
              <option>Shilajit</option>
              <option>Gift Boxes</option>
            </select>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search for dry fruits, shilajit..."
              className="flex-1 px-2 sm:px-4 text-sm border-none focus:outline-none text-gray-800"
            />
            <button type="submit" className="w-12 bg-amber-400 flex items-center justify-center text-white hover:bg-amber-500 transition-colors">
              <i className="fa-solid fa-magnifying-glass text-lg"></i>
            </button>
          </div>
        </form>

        {/* Sign In */}
        <Link to="/signup" className="hidden md:flex flex-col border-2 border-transparent hover:border-white transition-all px-2 py-1 cursor-pointer rounded">
          <p className="text-xs">Hello, sign in</p>
          <p className="text-sm font-bold">My Account</p>
        </Link>

        {/* Orders */}
        <div className="hidden md:flex flex-col border-2 border-transparent hover:border-white transition-all px-2 py-1 cursor-pointer rounded">
          <p className="text-xs">Track</p>
          <p className="text-sm font-bold">My Orders</p>
        </div>

        {/* Cart */}
        <Link to="/cart" className="flex items-center border-2 border-transparent hover:border-white transition-all px-2 py-1 cursor-pointer rounded relative">
          <i className="fa-solid fa-shopping-basket text-2xl sm:text-3xl"></i>
          {count > 0 && (
            <span className="absolute -top-1 -right-1 bg-amber-400 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold animate-[badgePulse_2s_infinite]">
              {count}
            </span>
          )}
          <span className="ml-2 text-sm font-bold hidden sm:inline">Cart</span>
        </Link>

        {/* Hamburger for mobile */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden ml-2 focus:outline-none">
          <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="bg-[#2d5016] border-t border-[#4a7c2c] px-4 py-3 flex flex-col space-y-3 md:hidden text-white text-sm">
          <Link to="/signup" onClick={() => setMenuOpen(false)} className="hover:text-amber-400 transition-colors">My Account / Sign In</Link>
          <Link to="/products" onClick={() => setMenuOpen(false)} className="hover:text-amber-400 transition-colors">Shop All Products</Link>
          <Link to="/cart" onClick={() => setMenuOpen(false)} className="hover:text-amber-400 transition-colors">Cart ({count})</Link>
        </div>
      )}

      {/* Secondary Nav */}
      <div className="bg-[#4a7c2c] flex items-center justify-between px-2 sm:px-4 py-2 text-white text-sm">
        <div className="flex items-center space-x-4 overflow-x-auto">
          <button className="flex items-center space-x-2 hover:outline hover:outline-1 hover:outline-white px-2 py-1 whitespace-nowrap rounded">
            <i className="fa-solid fa-bars"></i>
            <span className="font-bold">All Categories</span>
          </button>
          <Link to="/#bestsellers" className="hover:outline hover:outline-1 hover:outline-white px-2 py-1 whitespace-nowrap hidden sm:inline rounded">Best Sellers</Link>
          <Link to="/products" className="hover:outline hover:outline-1 hover:outline-white px-2 py-1 whitespace-nowrap hidden md:inline rounded">Dry Fruits</Link>
          <Link to="/products?category=Shilajit" className="hover:outline hover:outline-1 hover:outline-white px-2 py-1 whitespace-nowrap hidden lg:inline rounded">Shilajit</Link>
          <Link to="/products?category=Gift+Hampers" className="hover:outline hover:outline-1 hover:outline-white px-2 py-1 whitespace-nowrap hidden lg:inline rounded">Gift Boxes</Link>
          <Link to="/admin" className="hover:outline hover:outline-1 hover:outline-white px-2 py-1 whitespace-nowrap hidden xl:inline rounded font-bold text-red-300">⚙️ Admin</Link>
          <Link to="/demo" className="hover:outline hover:outline-1 hover:outline-white px-2 py-1 whitespace-nowrap hidden xl:inline rounded font-bold text-amber-300">⚛️ Assignment Demo</Link>
        </div>
        <div className="font-bold text-xs sm:text-sm whitespace-nowrap hidden sm:block animate-pulse">
          🎁 Free Shipping on Orders Above Rs 999
        </div>
      </div>
    </header>
  );
}
