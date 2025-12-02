/*
  Express application setup for Quizler API
*/

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const routes = require('./routes');
const { notFoundHandler, errorHandler } = require('./middleware/errors');

const app = express();

// Security headers
app.use(helmet());
// Enable CORS for all origins by default (customize as needed)
app.use(cors());
// Request logging (skip in test)
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}
// JSON parsing
app.use(express.json());

// Health and API routes
app.use('/', routes);

// 404 handler
app.use(notFoundHandler);
// Centralized error handler
app.use(errorHandler);

module.exports = app;
