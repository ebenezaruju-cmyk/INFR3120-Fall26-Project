// config/db.js - connects the app to the cloud MongoDB Atlas database
const mongoose = require('mongoose');

async function connectDB() {
  try {
    
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB Atlas');
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1); // stop the app - nothing works without the database
  }
}

module.exports = connectDB;
