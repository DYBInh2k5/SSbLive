/**
 * Express app factory — dùng chung cho server.js (dev/self-hosted)
 * và api/index.js (Vercel serverless).
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');

const createApp = () => {
  const app = express();

  // Trust Vercel/proxy X-Forwarded-For headers
  app.set('trust proxy', 1);

  // Security & utilities
  app.use(helmet());
  app.use(compression());
  app.use(morgan('combined'));
  app.use(cookieParser());

  // CORS — cho phép cả Vercel frontend và localhost
  const allowedOrigins = [
    process.env.APP_URL,
    'http://localhost:3000',
  ].filter(Boolean);

  app.use(cors({
    origin: (origin, cb) => {
      // allow server-to-server / curl (no origin)
      if (!origin) return cb(null, true);
      if (allowedOrigins.some(o => origin.startsWith(o))) return cb(null, true);
      cb(new Error('Not allowed by CORS'));
    },
    credentials: true,
  }));

  // Rate limiting
  const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
    message: 'Too many requests from this IP, please try again later.',
  });
  app.use('/api/', limiter);

  // Body parsing
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // Health check
  app.get('/health', (req, res) => {
    res.status(200).json({
      status: 'OK',
      message: 'SSbLive API is running',
      timestamp: new Date().toISOString(),
      version: '1.0.0',
    });
  });

  // API Routes
  app.use('/api/auth',          require('./routes/auth'));
  app.use('/api/users',         require('./routes/users'));
  app.use('/api/posts',         require('./routes/posts'));
  app.use('/api/messages',      require('./routes/messages'));
  app.use('/api/groups',        require('./routes/groups'));
  app.use('/api/notifications', require('./routes/notifications'));
  app.use('/api/upload',        require('./routes/upload'));

  // 404
  app.use('*', (req, res) => {
    res.status(404).json({ success: false, message: 'Route not found' });
  });

  // Global error handler
  app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
      success: false,
      message: 'Something went wrong!',
      error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error',
    });
  });

  return app;
};

module.exports = createApp;
