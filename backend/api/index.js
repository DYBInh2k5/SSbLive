/**
 * Vercel Serverless entry point.
 * Socket.io không hoạt động ở đây — real-time features sẽ dùng polling.
 */

const { initDatabase } = require('../src/config/database');
const createApp = require('../src/app');
require('dotenv').config();

const app = createApp();

// Khởi tạo database một lần khi cold start
let dbReady = false;
const ensureDb = async () => {
  if (!dbReady) {
    await initDatabase();
    dbReady = true;
  }
};

// Vercel serverless handler
module.exports = async (req, res) => {
  await ensureDb();
  app(req, res);
};
