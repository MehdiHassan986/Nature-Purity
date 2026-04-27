const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const { MongoMemoryServer } = require('mongodb-memory-server');

const productRoutes = require('./routes/productRoutes');
const userRoutes = require('./routes/userRoutes');
const Product = require('./models/Product');
const { products } = require('../src/data/products');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection & Seeding
const startServer = async () => {
  try {
    let mongoUri = process.env.MONGO_URI;

    // Use in-memory MongoDB if no URI is provided, to ensure it always runs out-of-the-box
    if (!mongoUri) {
      const mongoServer = await MongoMemoryServer.create();
      mongoUri = mongoServer.getUri();
      console.log('Using in-memory MongoDB instance for development/assignment purposes.');
    }

    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);

    // Seed data if the database is empty
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(products);
      console.log('Mock products seeded into the database!');
    }

    // Routes
    app.use('/api/products', productRoutes);
    app.use('/api/users', userRoutes);

    app.get('/', (req, res) => {
      res.send('Nature & Purity API is running...');
    });

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

startServer();
