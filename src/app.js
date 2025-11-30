const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const config = require('./config');
const { requestLogger, errorHandler } = require('./middleware/monitoring');

// Import routes
const indexRoutes = require('./routes/index');
const healthRoutes = require('./routes/health');
const stressRoutes = require('./routes/stress');

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

// Routes
app.use('/', indexRoutes);
app.use('/', healthRoutes);
app.use('/', stressRoutes);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.originalUrl
  });
});

// Error handler
app.use(errorHandler);

module.exports = app;