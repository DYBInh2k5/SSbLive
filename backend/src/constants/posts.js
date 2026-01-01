/**
 * Post-related constants
 */

const POST_TYPES = {
  TEXT: 'text',
  IMAGE: 'image',
  VIDEO: 'video'
};

const PRIVACY_LEVELS = {
  PUBLIC: 'public',
  FRIENDS: 'friends',
  PRIVATE: 'private'
};

const VALIDATION_MESSAGES = {
  INVALID_DATA: 'Dữ liệu không hợp lệ',
  POST_NOT_FOUND: 'Không tìm thấy bài viết',
  UNAUTHORIZED_DELETE: 'Bạn không có quyền xóa bài viết này',
  UNAUTHORIZED_ACCESS: 'Bạn không có quyền truy cập bài viết này',
  SERVER_ERROR: 'Lỗi server',
  CREATE_SUCCESS: 'Đăng bài thành công',
  LIKE_SUCCESS: 'Đã like bài viết',
  UNLIKE_SUCCESS: 'Đã unlike bài viết',
  COMMENT_SUCCESS: 'Bình luận thành công',
  SHARE_SUCCESS: 'Chia sẻ thành công',
  DELETE_SUCCESS: 'Xóa bài viết thành công'
};

const VALIDATION_RULES = {
  CONTENT: {
    MIN_LENGTH: 1,
    MAX_LENGTH: 2000
  },
  COMMENT: {
    MIN_LENGTH: 1,
    MAX_LENGTH: 500
  },
  PAGINATION: {
    MIN_PAGE: 1,
    MIN_LIMIT: 1,
    MAX_LIMIT: 50
  }
};

module.exports = {
  POST_TYPES,
  PRIVACY_LEVELS,
  VALIDATION_MESSAGES,
  VALIDATION_RULES
};