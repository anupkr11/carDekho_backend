const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { errorHandler } = require('./middleware/errorHandler');

const authRoutes = require('./routes/auth.routes');
const carsRoutes = require('./routes/cars.routes');
const shortlistRoutes = require('./routes/shortlist.routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Health check endpoints
app.get('/health', (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: "ok" });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/cars', carsRoutes);
app.use('/api/shortlist', shortlistRoutes);

// Error handling middleware
app.use(errorHandler);

module.exports = app;
