/**
 * Dev / self-hosted entry point — chạy full server với Socket.io.
 * Vercel dùng api/index.js thay file này.
 */

const { createServer } = require('http');
const { Server } = require('socket.io');
const { initDatabase } = require('./src/config/database');
const { setIo } = require('./src/config/socket');
const createApp = require('./src/app');
require('dotenv').config();

const app = createApp();
const server = createServer(app);

// Socket.io — full WebSocket support khi chạy ngoài Vercel
const io = new Server(server, {
  cors: {
    origin: process.env.APP_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
});
setIo(io);

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join', (userId) => {
    socket.join(`user_${userId}`);
    console.log(`User ${userId} joined their room`);
  });

  socket.on('send_message', (data) => {
    socket.to(`user_${data.recipientId}`).emit('receive_message', data);
  });

  socket.on('typing', (data) => {
    socket.to(`user_${data.recipientId}`).emit('user_typing', {
      userId: data.userId,
      isTyping: data.isTyping,
    });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await initDatabase();
    server.listen(PORT, () => {
      console.log(`🚀 SSbLive API Server running on port ${PORT}`);
      console.log(`📱 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`🌐 Health check: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

module.exports = { app, io };
