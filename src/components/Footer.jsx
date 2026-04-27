import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer>
      <div
        onClick={scrollTop}
        className="bg-[#4a7c2c] text-white h-12 flex items-center justify-center text-sm cursor-pointer hover:bg-[#2d5016] transition-colors"
      >
        ↑ Back to Top
      </div>

      <div className="bg-[#2d5016] text-white py-10 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="font-bold mb-4 text-amber-400">About Us</p>
            <p className="block text-sm text-gray-300 mb-2">Our Story</p>
            <p className="block text-sm text-gray-300 mb-2">Quality Promise</p>
            <p className="block text-sm text-gray-300 mb-2">Blog</p>
          </div>
          <div>
            <p className="font-bold mb-4 text-amber-400">Products</p>
            <Link to="/products" className="block text-sm text-gray-300 hover:underline mb-2">Dry Fruits</Link>
            <Link to="/products?category=Shilajit" className="block text-sm text-gray-300 hover:underline mb-2">Pure Shilajit</Link>
            <Link to="/products?category=Gift+Hampers" className="block text-sm text-gray-300 hover:underline mb-2">Gift Boxes</Link>
          </div>
          <div>
            <p className="font-bold mb-4 text-amber-400">Customer Service</p>
            <p className="block text-sm text-gray-300 mb-2">Contact Us</p>
            <p className="block text-sm text-gray-300 mb-2">Track Order</p>
            <p className="block text-sm text-gray-300 mb-2">FAQs</p>
          </div>
          <div>
            <p className="font-bold mb-4 text-amber-400">Follow Us</p>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="text-2xl hover:text-amber-400 transition-colors"><i className="fab fa-facebook"></i></a>
              <a href="#" className="text-2xl hover:text-amber-400 transition-colors"><i className="fab fa-instagram"></i></a>
              <a href="#" className="text-2xl hover:text-amber-400 transition-colors"><i className="fab fa-whatsapp"></i></a>
            </div>
            <p className="text-sm text-gray-300">📧 info@natureandpurity.com</p>
            <p className="text-sm text-gray-300">📞 +92 312 6543210</p>
          </div>
        </div>
      </div>

      <div className="bg-[#2d5016] text-white border-t border-[#4a7c2c] py-5 flex items-center justify-center">
        <i className="fas fa-leaf text-amber-400 text-3xl mr-2"></i>
        <span className="text-2xl font-bold">Nature & Purity</span>
      </div>

      <div className="bg-[#2d5016] text-white py-4 text-center border-t border-[#4a7c2c]">
        <p className="text-xs text-gray-400">© 2024 Nature & Purity – Premium Dry Fruits & Pure Himalayan Shilajit. All rights reserved.</p>
      </div>
    </footer>
  );
}
