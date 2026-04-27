import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, delay = 0 }) {
  const { dispatch } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch({ type: 'ADD_ITEM', payload: product });
  };

  const stars = Array.from({ length: 5 }, (_, i) => (
    <i
      key={i}
      className={`fas fa-star text-xs ${i < Math.floor(product.rating) ? 'text-amber-400' : 'text-gray-300'}`}
    ></i>
  ));

  return (
    <div
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-2 left-2 bg-amber-400 text-white text-xs font-bold px-2 py-1 rounded-full animate-[badgePulse_2s_infinite]">
            {product.badge}
          </span>
        )}
        {product.discount > 0 && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            -{product.discount}%
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-gray-500 mb-1">{product.category} · {product.weight}</p>
        <h3 className="text-base font-bold text-[#2d5016] mb-1 line-clamp-1">{product.name}</h3>
        <p className="text-xs text-gray-500 mb-2 line-clamp-2">{product.description}</p>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex mr-1">{stars}</div>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-lg font-bold text-[#2d5016]">Rs {product.price.toLocaleString()}</span>
            {product.originalPrice > product.price && (
              <span className="text-sm text-gray-400 line-through ml-2">Rs {product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          {product.inStock ? (
            <span className="text-xs text-green-600 font-medium">In Stock</span>
          ) : (
            <span className="text-xs text-red-500 font-medium">Out of Stock</span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="flex-1 bg-amber-400 hover:bg-amber-500 disabled:bg-gray-300 text-white font-semibold py-2 px-3 rounded-md text-sm transition-colors relative overflow-hidden group/btn"
          >
            <span className="relative z-10">Add to Cart</span>
            <span className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-20 transition-opacity rounded-md pointer-events-none"></span>
          </button>
          <Link
            to={`/products/${product.slug}`}
            className="px-3 py-2 border-2 border-[#2d5016] text-[#2d5016] hover:bg-[#2d5016] hover:text-white rounded-md text-sm transition-colors font-semibold"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
