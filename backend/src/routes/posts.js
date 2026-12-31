const express = require('express');
const { body, query } = require('express-validator');
const { auth, optionalAuth } = require('../middleware/auth');
const PostsService = require('../services/postsService');
const { POST_TYPES, PRIVACY_LEVELS } = require('../constants/posts');
const {
  handleValidationErrors,
  handleServerError,
  sendSuccessResponse,
  sendErrorResponse,
} = require('../utils/responseHelpers');

const router = express.Router();
const postsService = new PostsService();

// ── Validation rules ─────────────────────────────────────────────────────────

const postRules = [
  body('content')
    .isLength({ min: 1, max: 5000 })
    .withMessage('Nội dung phải từ 1–5000 ký tự'),
  body('postType')
    .optional()
    .isIn(Object.values(POST_TYPES))
    .withMessage('Loại bài viết không hợp lệ'),
  body('privacy')
    .optional()
    .isIn(Object.values(PRIVACY_LEVELS))
    .withMessage('Quyền riêng tư không hợp lệ'),
];

const commentRules = [
  body('content')
    .isLength({ min: 1, max: 1000 })
    .withMessage('Bình luận phải từ 1–1000 ký tự'),
];

const pageRules = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 }),
];

// ── GET /api/posts ────────────────────────────────────────────────────────────
router.get('/', optionalAuth, pageRules, async (req, res) => {
  try {
    const err = handleValidationErrors(req, res);
    if (err) return err;

    const { page = 1, limit = 10 } = req.query;
    const result = await postsService.getAllPosts(page, limit, req.userId || null);
    return sendSuccessResponse(res, result);
  } catch (error) {
    return handleServerError(res, error, 'Get posts');
  }
});

// ── POST /api/posts ───────────────────────────────────────────────────────────
router.post('/', auth, postRules, async (req, res) => {
  try {
    const err = handleValidationErrors(req, res);
    if (err) return err;

    const { content, mediaUrls = [], postType = POST_TYPES.TEXT, privacy = PRIVACY_LEVELS.PUBLIC } = req.body;
    const post = await postsService.createPost({ userId: req.userId, content, mediaUrls, postType, privacy });
    return sendSuccessResponse(res, { post }, 'Đăng bài thành công', 201);
  } catch (error) {
    return handleServerError(res, error, 'Create post');
  }
});

// ── GET /api/posts/search ─────────────────────────────────────────────────────
router.get('/search', optionalAuth, [
  query('q').isLength({ min: 1 }).withMessage('Query không được để trống'),
], async (req, res) => {
  try {
    const err = handleValidationErrors(req, res);
    if (err) return err;

    const { q, page = 1, limit = 10 } = req.query;
    const result = await postsService.searchPosts(q, page, limit);
    return sendSuccessResponse(res, result);
  } catch (error) {
    return handleServerError(res, error, 'Search posts');
  }
});

// ── GET /api/posts/:id ────────────────────────────────────────────────────────
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const post = await postsService.findPostById(req.params.id, req.userId || null);
    if (!post) return sendErrorResponse(res, 'Không tìm thấy bài viết', 404);
    return sendSuccessResponse(res, { post });
  } catch (error) {
    return handleServerError(res, error, 'Get post');
  }
});

// ── POST /api/posts/:id/like ──────────────────────────────────────────────────
router.post('/:id/like', auth, async (req, res) => {
  try {
    const result = await postsService.toggleLike(req.params.id, req.userId);
    return sendSuccessResponse(res, result, result.isLiked ? 'Đã thích' : 'Đã bỏ thích');
  } catch (error) {
    return handleServerError(res, error, 'Like post');
  }
});

// ── GET /api/posts/:id/comments ───────────────────────────────────────────────
router.get('/:id/comments', optionalAuth, async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const result = await postsService.getComments(req.params.id, page, limit);
    return sendSuccessResponse(res, { comments: result.rows, total: result.count });
  } catch (error) {
    return handleServerError(res, error, 'Get comments');
  }
});

// ── POST /api/posts/:id/comments ─────────────────────────────────────────────
router.post('/:id/comments', auth, commentRules, async (req, res) => {
  try {
    const err = handleValidationErrors(req, res);
    if (err) return err;

    const { content, parentId = null } = req.body;
    const comment = await postsService.addComment(req.params.id, req.userId, content, parentId);
    if (!comment) return sendErrorResponse(res, 'Không tìm thấy bài viết', 404);
    return sendSuccessResponse(res, { comment }, 'Bình luận thành công', 201);
  } catch (error) {
    return handleServerError(res, error, 'Comment on post');
  }
});

// ── POST /api/posts/:id/share ─────────────────────────────────────────────────
router.post('/:id/share', auth, async (req, res) => {
  try {
    const result = await postsService.sharePost(req.params.id);
    if (!result) return sendErrorResponse(res, 'Không tìm thấy bài viết', 404);
    return sendSuccessResponse(res, result, 'Chia sẻ thành công');
  } catch (error) {
    return handleServerError(res, error, 'Share post');
  }
});

// ── DELETE /api/posts/:id ─────────────────────────────────────────────────────
router.delete('/:id', auth, async (req, res) => {
  try {
    const deleted = await postsService.deletePost(req.params.id, req.userId);
    if (!deleted) return sendErrorResponse(res, 'Không tìm thấy hoặc không có quyền xóa', 403);
    return sendSuccessResponse(res, {}, 'Xóa bài viết thành công');
  } catch (error) {
    return handleServerError(res, error, 'Delete post');
  }
});

// ── GET /api/posts/user/:userId ────────────────────────────────────────────────
router.get('/user/:userId', optionalAuth, pageRules, async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const result = await postsService.getUserPosts(req.params.userId, page, limit, req.userId || null);
    return sendSuccessResponse(res, result);
  } catch (error) {
    return handleServerError(res, error, 'Get user posts');
  }
});

module.exports = router;
