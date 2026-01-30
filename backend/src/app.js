const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const xss = require('xss-clean');
const compression = require('compression');
const morgan = require('morgan');
const path = require('path');
const routes = require('./routes/index');
const { errorConverter, errorHandler } = require('./middlewares/error.middleware');
const { authLimiter } = require('./middlewares/rateLimit.middleware');
const config = require('./config/config');

const app = express();

// Enable CORS
app.use(cors());
app.options('*', cors());

// Set security HTTP headers
app.use(helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
}));

// Parse JSON request body
app.use(express.json());

// Parse urlencoded request body
app.use(express.urlencoded({ extended: true }));

// Sanitize request data
app.use(xss());

// Gzip compression
app.use(compression());

// Request logging
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Serve uploaded files statically (for local development without S3)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Limit repeated failed requests to auth endpoints
if (process.env.NODE_ENV === 'production') {
    app.use('/api/v1/auth', authLimiter);
}

// API routes
app.use('/api/v1', routes);

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', timestamp: new Date() });
});

// 404 handler
app.use((req, res, next) => {
    const err = new Error('Not Found');
    err.statusCode = 404;
    next(err);
});

// Error handling
app.use(errorConverter);
app.use(errorHandler);

module.exports = app;
