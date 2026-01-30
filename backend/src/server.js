const http = require('http');
const app = require('./app');
const socketConfig = require('./config/socket');

const server = http.createServer(app);

// Initialize Socket.io
socketConfig.init(server);

module.exports = server;
