/**
 * Socket.io singleton — dùng chung giữa server.js và các routes.
 * Trên Vercel serverless, io sẽ là null và các emit bị bỏ qua.
 */

let _io = null;

const setIo = (ioInstance) => {
  _io = ioInstance;
};

const getIo = () => _io;

/**
 * Emit an event safely — no-op khi chạy trong môi trường serverless.
 */
const safeEmit = (room, event, data) => {
  if (_io) {
    _io.to(room).emit(event, data);
  }
};

module.exports = { setIo, getIo, safeEmit };
