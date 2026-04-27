const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const { products } = require('../src/data/products');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/nature-purity');
    console.log('MongoDB Connected!');
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const importData = async () => {
  try {
    await connectDB();
    
    await Product.deleteMany(); // Clear existing products
    
    await Product.insertMany(products); // Insert mock data
    
    console.log('Data Imported successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
