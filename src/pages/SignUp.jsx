import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API_URL from '../config';

export default function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', terms: false });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required';
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    if (!form.terms) e.terms = 'You must agree to terms';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    
    try {
      const response = await fetch(`${API_URL}/api/users/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password
        })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setSuccess(true);
        setTimeout(() => navigate('/'), 2000);
      } else {
        setErrors({ email: data.message });
      }
    } catch (error) {
      console.error('Error signing up:', error);
      setErrors({ email: 'Server error. Please try again later.' });
    }
  };

  const update = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: field === 'terms' ? e.target.checked : e.target.value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  if (success) {
    return (
      <div className="bg-amber-50 min-h-[calc(100vh-130px)] flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-xl p-12 text-center max-w-md w-full">
          <i className="fas fa-check-circle text-6xl text-green-500 mb-4"></i>
          <h2 className="text-2xl font-bold text-[#2d5016] mb-2 font-poppins">Account Created!</h2>
          <p className="text-gray-600">Redirecting you to the homepage…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-amber-50 min-h-[calc(100vh-130px)] flex items-center justify-center px-4 py-12">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-user-plus text-3xl text-[#2d5016]"></i>
          </div>
          <h1 className="text-3xl font-bold text-[#2d5016] font-poppins">Create Account</h1>
          <p className="text-gray-600 mt-2 text-sm">Join Nature & Purity for exclusive offers</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <div className="relative">
              <i className="fas fa-user absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
              <input
                type="text"
                value={form.name}
                onChange={update('name')}
                placeholder="John Doe"
                className={`w-full pl-10 pr-4 py-2.5 border ${errors.name ? 'border-red-400' : 'border-gray-300'} rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all`}
              />
            </div>
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <div className="relative">
              <i className="fas fa-envelope absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
              <input
                type="email"
                value={form.email}
                onChange={update('email')}
                placeholder="you@example.com"
                className={`w-full pl-10 pr-4 py-2.5 border ${errors.email ? 'border-red-400' : 'border-gray-300'} rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all`}
              />
            </div>
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
              <i className="fas fa-lock absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
              <input
                type="password"
                value={form.password}
                onChange={update('password')}
                placeholder="••••••••"
                className={`w-full pl-10 pr-4 py-2.5 border ${errors.password ? 'border-red-400' : 'border-gray-300'} rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all`}
              />
            </div>
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
            <div className="relative">
              <i className="fas fa-lock absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
              <input
                type="password"
                value={form.confirm}
                onChange={update('confirm')}
                placeholder="••••••••"
                className={`w-full pl-10 pr-4 py-2.5 border ${errors.confirm ? 'border-red-400' : 'border-gray-300'} rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all`}
              />
            </div>
            {errors.confirm && <p className="text-red-500 text-xs mt-1">{errors.confirm}</p>}
          </div>

          {/* Terms */}
          <div>
            <label className="flex items-start gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.terms}
                onChange={update('terms')}
                className="mt-0.5 accent-amber-400 w-4 h-4"
              />
              <span className="text-sm text-gray-700">
                I agree to the{' '}
                <a href="#" className="text-[#2d5016] hover:text-amber-500 underline">Terms and Conditions</a>
              </span>
            </label>
            {errors.terms && <p className="text-red-500 text-xs mt-1">{errors.terms}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-amber-400 hover:bg-amber-500 text-white font-bold py-3 rounded-lg transition-all transform hover:scale-105 shadow-md relative overflow-hidden group"
          >
            <span className="relative z-10">Create Account</span>
            <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity rounded-lg"></span>
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/" className="font-medium text-[#2d5016] hover:text-amber-500">Sign In</Link>
        </div>
      </div>
    </div>
  );
}
