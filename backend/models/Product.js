const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number, required: true },
  weight: { type: String, required: true },
  rating: { type: Number, required: true },
  reviews: { type: Number, required: true },
  inStock: { type: Boolean, required: true, default: true },
  discount: { type: Number, required: true },
  badge: { type: String, default: null },
}, {
  timestamps: true,
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
