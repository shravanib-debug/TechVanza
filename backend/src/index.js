require('dotenv').config();
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');
const server = require('./server');
const logger = require('./config/logger');
const { connectDB } = require('./config/database');

let httpServer;

// Create uploads directory for local file storage
const uploadsDir = path.join(__dirname, '../uploads/images');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
    logger.info('Created local uploads directory');
}

// Log storage mode
if (!process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY) {
    logger.info('Using LOCAL file storage (AWS credentials not configured)');
} else {
    logger.info('Using AWS S3 for file storage');
}

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
    logger.error('UNCAUGHT EXCEPTION! 💥 Shutting down...');
    console.error(err); // Print full error to console
    logger.error(err.name, err.message, err.stack);
    process.exit(1);
});

// Start initialization
const startServer = async () => {
    try {
        // 1. Connect to MongoDB
        await connectDB();

        // 2. Connect to Redis - REMOVED
        // await connectRedis();

        // 3. Start Server
        const PORT = process.env.PORT || 5000;
        httpServer = server.listen(PORT, () => {
            logger.info(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
        });

    } catch (err) {
        logger.error('Failed to start server:', err);
        process.exit(1);
    }
};

startServer();

// Handle unhandled rejections
process.on('unhandledRejection', (err) => {
    logger.error('UNHANDLED REJECTION! 💥 Shutting down...');
    logger.error(err.name, err.message);
    if (httpServer) {
        httpServer.close(() => {
            process.exit(1);
        });
    } else {
        process.exit(1);
    }
});

// Handle SIGTERM
process.on('SIGTERM', () => {
    logger.info('👋 SIGTERM RECEIVED. Shutting down gracefully');
    if (httpServer) {
        httpServer.close(() => {
            logger.info('💥 Process terminated!');
        });
    }
});
