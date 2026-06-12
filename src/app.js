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

app.get('/', (req, res) => {
  res.status(200).send(`
    <html>
      <head>
        <title>Car Shortlist App API</title>
        <style>
          body { font-family: system-ui, sans-serif; background-color: #0f172a; color: #f1f5f9; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
          .container { text-align: center; border: 1px solid #1e293b; padding: 2.5rem; background-color: #1e293b; border-radius: 1rem; box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.3); }
          h1 { margin-bottom: 0.5rem; color: #38bdf8; font-size: 2rem; font-weight: 850; margin-top: 0; }
          p { color: #94a3b8; font-size: 0.95rem; margin-bottom: 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>CarDekho Shortlist API</h1>
          <p>Backend Service is running successfully.</p>
        </div>
      </body>
    </html>
  `);
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/cars', carsRoutes);
app.use('/api/shortlist', shortlistRoutes);

// Error handling middleware
app.use(errorHandler);

module.exports = app;
