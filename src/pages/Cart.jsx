import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';

export default function Cart() {
  const { cart, total, dispatch } = useCart();
  const [promo, setPromo] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const gst = Math.round(total * 0.18);
  const shipping = total >= 999 ? 0 : 150;
  const discount = promoApplied ? Math.round(total * 0.1) : 0;
  const grandTotal = total + gst + shipping - discount;

  const applyPromo = () => {
    if (promo.toLowerCase() === 'nature10') setPromoApplied(true);
    else alert('Invalid promo code. Try NATURE10');
  };

  const placeOrder = () => {
    dispatch({ type: 'CLEAR_CART' });
    setOrderPlaced(true);
  };

  const recommended = products.filter(p => !cart.find(c => c.id === p.id)).slice(0, 4);

  if (orderPlaced) {
    return (
      <div className="bg-amber-50 min-h-screen flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-xl p-12 text-center max-w-md w-full">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-check-circle text-5xl text-green-500"></i>
          </div>
          <h2 className="text-3xl font-bold text-[#2d5016] mb-2 font-poppins">Order Placed!</h2>
          <p className="text-gray-600 mb-6">Thank you for shopping with Nature & Purity. Your order is confirmed and will be delivered soon.</p>
          <Link to="/" className="inline-block bg-amber-400 hover:bg-amber-500 text-white font-bold py-3 px-8 rounded-full transition-all">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-amber-50 min-h-screen py-6 px-2 sm:px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg p-4 mb-6 shadow-sm flex items-center gap-3">
          <i className="fas fa-shopping-basket text-2xl text-amber-400"></i>
          <h1 className="text-2xl font-bold text-[#2d5016] font-poppins">Shopping Cart</h1>
          <span className="ml-auto text-sm text-gray-500">{cart.length} item{cart.length !== 1 ? 's' : ''}</span>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-16 text-center">
            <i className="fas fa-shopping-basket text-7xl text-gray-200 mb-6"></i>
            <h2 className="text-2xl font-bold text-gray-400 mb-3">Your cart is empty</h2>
            <p className="text-gray-400 mb-8">Add some amazing products to get started!</p>
            <Link to="/products" className="inline-block bg-amber-400 hover:bg-amber-500 text-white font-bold py-3 px-8 rounded-full transition-all">
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {/* Free shipping banner */}
              {total < 999 && (
                <div className="bg-gradient-to-r from-[#2d5016] to-[#4a7c2c] text-white p-3 rounded-lg text-sm text-center animate-pulse">
                  🚚 Add Rs {(999 - total).toLocaleString()} more for FREE shipping!
                </div>
              )}
              {total >= 999 && (
                <div className="bg-green-100 text-green-800 p-3 rounded-lg text-sm text-center font-semibold border border-green-200">
                  ✅ You qualify for FREE shipping!
                </div>
              )}

              {cart.map((item) => (
                <div key={item.id} className="bg-white rounded-lg shadow-sm p-4 flex flex-col sm:flex-row gap-4 hover:shadow-md transition-shadow">
                  <img src={item.image} alt={item.name} className="w-full sm:w-24 h-24 object-cover rounded-lg flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-bold text-[#2d5016] text-base">{item.name}</h3>
                    <p className="text-sm text-gray-500 mb-3">Unit price: Rs {item.price.toLocaleString()}</p>
                    <div className="flex items-center justify-between flex-wrap gap-3">
                      {/* Qty */}
                      <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity: item.quantity - 1 } })}
                          className="w-9 h-9 bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors font-bold"
                        >−</button>
                        <span className="w-10 text-center text-sm font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity: item.quantity + 1 } })}
                          className="w-9 h-9 bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors font-bold"
                        >+</button>
                      </div>
                      <p className="font-bold text-lg text-[#2d5016]">Rs {(item.price * item.quantity).toLocaleString()}</p>
                      <button
                        onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.id })}
                        className="text-red-400 hover:text-red-600 transition-colors text-sm flex items-center gap-1"
                      >
                        <i className="fas fa-trash-alt"></i> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="space-y-4">
              <div className="bg-white rounded-lg shadow-sm p-5 sticky top-20">
                <h2 className="text-xl font-bold text-[#2d5016] mb-4 font-poppins">Order Summary</h2>

                <div className="space-y-3 text-sm mb-4">
                  <div className="flex justify-between"><span className="text-gray-600">Subtotal</span><span className="font-semibold">Rs {total.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">GST (18%)</span><span className="font-semibold">Rs {gst.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">Shipping</span><span className={`font-semibold ${shipping === 0 ? 'text-green-600' : ''}`}>{shipping === 0 ? 'FREE' : `Rs ${shipping}`}</span></div>
                  {promoApplied && <div className="flex justify-between text-green-600"><span>Discount (NATURE10)</span><span className="font-semibold">− Rs {discount.toLocaleString()}</span></div>}
                  <div className="border-t pt-3 flex justify-between font-bold text-base">
                    <span>Total</span><span className="text-[#2d5016]">Rs {grandTotal.toLocaleString()}</span>
                  </div>
                </div>

                {/* Promo */}
                {!promoApplied && (
                  <div className="flex gap-2 mb-4">
                    <input
                      type="text"
                      value={promo}
                      onChange={e => setPromo(e.target.value)}
                      placeholder="Promo code"
                      className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                    <button onClick={applyPromo} className="px-3 py-2 bg-[#2d5016] text-white rounded-md text-sm font-semibold hover:bg-[#4a7c2c] transition-colors">
                      Apply
                    </button>
                  </div>
                )}

                <button
                  onClick={placeOrder}
                  className="w-full bg-amber-400 hover:bg-amber-500 text-white font-bold py-3 px-4 rounded-lg transition-all transform hover:scale-105 shadow-md text-base relative overflow-hidden group"
                >
                  <span className="relative z-10">Proceed to Checkout</span>
                  <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity rounded-lg"></span>
                </button>

                <div className="mt-4 text-center text-xs text-gray-400 flex items-center justify-center gap-2">
                  <i className="fas fa-lock"></i> Secure & Encrypted Checkout
                </div>
              </div>

              {/* Benefits */}
              <div className="bg-white rounded-lg shadow-sm p-4 text-xs text-gray-600 space-y-2">
                {['Free returns within 7 days', '100% authentic products', 'Lab tested & certified', 'Cash on delivery available'].map(b => (
                  <div key={b} className="flex items-center gap-2"><i className="fas fa-check-circle text-green-500"></i>{b}</div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Recommended */}
        {recommended.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-[#2d5016] mb-6 font-poppins">You May Also Like</h2>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {recommended.map((p, i) => (
                <div key={p.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
                  <div className="h-36 overflow-hidden">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="p-3">
                    <p className="font-semibold text-sm text-[#2d5016] line-clamp-1">{p.name}</p>
                    <p className="text-xs text-gray-500 mt-1">Rs {p.price.toLocaleString()}</p>
                    <button
                      onClick={() => dispatch({ type: 'ADD_ITEM', payload: p })}
                      className="mt-2 w-full bg-amber-400 hover:bg-amber-500 text-white text-xs py-1.5 rounded-md font-semibold transition-colors"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
