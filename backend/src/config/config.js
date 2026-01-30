// Config object based on env variables
module.exports = {
    env: process.env.NODE_ENV,
    port: process.env.PORT,
    mongoose: {
        url: process.env.MONGODB_URI,
        options: {},
    },
    jwt: {
        secret: process.env.JWT_SECRET,
        accessExpirationMinutes: 30,
        refreshExpirationDays: 30,
    },
    mlService: {
        url: process.env.ML_SERVICE_URL,
    },
};
