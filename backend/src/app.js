const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes');
const clickupRoutes = require('./routes/clickup.routes');
const { errorHandler } = require('./middleware/error.middleware');

const app = express();

// Body Parser & CORS Middleware
app.use(cors({
  origin: true,
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/clickup', clickupRoutes);

// Health Check Route
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date() });
});

// Centralized Error Middleware
app.use(errorHandler);

module.exports = app;
