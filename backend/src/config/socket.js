const socketIo = require('socket.io');
const logger = require('./logger');

let io;

const init = (httpServer) => {
    io = socketIo(httpServer, {
        cors: {
            origin: process.env.FRONTEND_URL || 'http://localhost:3000',
            methods: ['GET', 'POST'],
            credentials: true
        }
    });

    io.on('connection', (socket) => {
        logger.info(`New socket connection: ${socket.id}`);

        // Join user-specific room if authenticated
        socket.on('join', (userId) => {
            logger.info(`Socket ${socket.id} joining room user:${userId}`);
            socket.join(`user:${userId}`);
        });

        socket.on('disconnect', () => {
            logger.info(`Socket disconnected: ${socket.id}`);
        });
    });

    return io;
};

const getIO = () => {
    if (!io) {
        throw new Error('Socket.io not initialized!');
    }
    return io;
};

module.exports = { init, getIO };
