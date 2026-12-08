// server.js - entry point for the IT Incident Tracker REST API
// Author: Ebenezar Uju (back end)

// Load variables from the .env file (MONGO_URI, JWT_SECRET, CLIENT_URL, PORT)
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const incidentRoutes = require('./routes/incidents');

const app = express();

// ---------- CORS ----------
// The Angular front end is deployed to a different domain, so the browser
// will block its requests unless we explicitly allow that origin here.
// CLIENT_URL can be a comma-separated list, e.g.
// "http://localhost:4200,https://our-frontend.netlify.app"
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:4200')
  .split(',')
  .map((url) => url.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow tools with no origin (Postman, curl) and any whitelisted origin
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error('Not allowed by CORS: ' + origin));
    },
  })
);

// Parse JSON request bodies so req.body works
app.use(express.json());

// ---------- Routes ----------
// Simple health check so we can confirm the deployed API is alive
app.get('/', (req, res) => {
  res.json({ message: 'IT Incident Tracker API is running' });
});

app.use('/api/auth', authRoutes); // register + login
app.use('/api/incidents', incidentRoutes); // CRUD for incidents

// 404 for any unknown route
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Central error handler - keeps the server from crashing on unexpected errors
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ message: err.message || 'Server error' });
});

// ---------- Start ----------
// Render/other cloud hosts provide PORT; locally we fall back to 3000
const PORT = process.env.PORT || 3000;

// Connect to MongoDB Atlas first, then start listening
connectDB().then(() => {
  app.listen(PORT, () => console.log(`API listening on port ${PORT}`));
});
