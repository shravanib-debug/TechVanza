const { createClient } = require('redis');
const logger = require('./logger');

let redisClient;

const connectRedis = async () => {
    try {
        redisClient = createClient({
            url: process.env.REDIS_URL
        });

        redisClient.on('error', (err) => logger.error('Redis Client Error', err));
        redisClient.on('connect', () => logger.info('Redis Client Connected'));

        await redisClient.connect();
    } catch (error) {
        logger.error('Error connecting to Redis:', error);
        // Don't exit process, app can run without Redis (though degraded)
    }
};

const getRedisClient = () => redisClient;

module.exports = { connectRedis, getRedisClient };
