const express = require('express');
const { body, query } = require('express-validator');
const { auth, optionalAuth } = require('../middleware/auth');
const PostsService = require('../services/postsService');
const { POST_TYPES, PRIVACY_LEVELS, VALIDATION_MESSAGES, VALIDATION_RULES } = require('../constants/posts');
const { 
  handleValidationErrors, 
  handleServerError, 
  sendSuccessResponse, 
  sendErrorResponse,
  createUserData 
} = require('../utils/responseHelpers');

const router = express.Router();

// Initialize service
const postsService = new PostsService();

// Validation Rules
const postValidationRules = [
  body('content')
    .isLength({ min: VALIDATION_RULES.CONTENT.MIN_LENGTH, max: VALIDATION_RULES.CONTENT.MAX_LENGTH })
    .withMessage(`Nội dung phải từ ${VALIDATION_RULES.CONTENT.MIN_LENGTH}-${VALIDATION_RULES.CONTENT.MAX_LENGTH} ký tự`),
  body('postType')
    .optional()
    .isIn(Object.values(POST_TYPES))
    .withMessage('Loại bài viết không hợp lệ'),
  body('privacy')
    .optional()
    .isIn(Object.values(PRIVACY_LEVELS))
    .withMessage('Quyền riêng tư không hợp lệ')
];

const commentValidationRules = [
  body('content')
    .isLength({ min: VALIDATION_RULES.COMMENT.MIN_LENGTH, max: VALIDATION_RULES.COMMENT.MAX_LENGTH })
    .withMessage(`Bình luận phải từ ${VALIDATION_RULES.COMMENT.MIN_LENGTH}-${VALIDATION_RULES.COMMENT.MAX_LENGTH} ký tự`)
];

const paginationValidationRules = [
  query('page')
    .optional()
    .isInt({ min: VALIDATION_RULES.PAGINATION.MIN_PAGE })
    .withMessage('Page phải là số nguyên dương'),
  query('limit')
    .optional()
    .isInt({ min: VALIDATION_RULES.PAGINATION.MIN_LIMIT, max: VALIDATION_RULES.PAGINATION.MAX_LIMIT })
    .withMessage(`Limit phải từ ${VALIDATION_RULES.PAGINATION.MIN_LIMIT}-${VALIDATION_RULES.PAGINATION.MAX_LIMIT}`)
];

// @route   GET /api/posts
// @desc    Get posts feed
// @access  Public
router.get('/', optionalAuth, paginationValidationRules, async (req, res) => {
  try {
    const validationError = handleValidationErrors(req, res);
    if (validationError) return validationError;

    const { page = 1, limit = 10 } = req.query;
    const result = postsService.getAllPosts(page, limit);

    return sendSuccessResponse(res, result);

  } catch (error) {
    return handleServerError(res, error, 'Get posts');
  }
});

// @route   POST /api/posts
// @desc    Create new post
// @access  Private
router.post('/', auth, postValidationRules, async (req, res) => {
  try {
    const validationError = handleValidationErrors(req, res);
    if (validationError) return validationError;

    const { 
      content, 
      mediaUrls = [], 
      postType = POST_TYPES.TEXT, 
      privacy = PRIVACY_LEVELS.PUBLIC 
    } = req.body;

    const postData = {
      userId: req.userId,
      content,
      mediaUrls,
      postType,
      privacy,
      user: createUserData(req.user)
    };

    const newPost = postsService.createPost(postData);

    return sendSuccessResponse(res, { post: newPost }, VALIDATION_MESSAGES.CREATE_SUCCESS, 201);

  } catch (error) {
    return handleServerError(res, error, 'Create post');
  }
});

// @route   POST /api/posts/:id/like
// @desc    Like/Unlike post
// @access  Private
router.post('/:id/like', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const updatedPost = postsService.toggleLike(id);

    if (!updatedPost) {
      return sendErrorResponse(res, VALIDATION_MESSAGES.POST_NOT_FOUND, 404);
    }

    const message = updatedPost.isLiked 
      ? VALIDATION_MESSAGES.LIKE_SUCCESS 
      : VALIDATION_MESSAGES.UNLIKE_SUCCESS;

    return sendSuccessResponse(res, {
      isLiked: updatedPost.isLiked,
      likesCount: updatedPost.likesCount
    }, message);

  } catch (error) {
    return handleServerError(res, error, 'Like post');
  }
});

// @route   POST /api/posts/:id/comments
// @desc    Comment on post
// @access  Private
router.post('/:id/comments', auth, commentValidationRules, async (req, res) => {
  try {
    const validationError = handleValidationErrors(req, res);
    if (validationError) return validationError;

    const { id } = req.params;
    const { content } = req.body;
    
    const post = postsService.findPostById(id);
    if (!post) {
      return sendErrorResponse(res, VALIDATION_MESSAGES.POST_NOT_FOUND, 404);
    }

    // Create comment
    const comment = {
      id: Date.now(),
      postId: parseInt(id),
      userId: req.userId,
      content,
      likesCount: 0,
      createdAt: new Date().toISOString(),
      user: createUserData(req.user)
    };

    // Update post comments count
    postsService.incrementCommentCount(id);

    return sendSuccessResponse(res, { comment }, VALIDATION_MESSAGES.COMMENT_SUCCESS, 201);

  } catch (error) {
    return handleServerError(res, error, 'Comment on post');
  }
});

// @route   POST /api/posts/:id/share
// @desc    Share post
// @access  Private
router.post('/:id/share', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const updatedPost = postsService.incrementShareCount(id);

    if (!updatedPost) {
      return sendErrorResponse(res, VALIDATION_MESSAGES.POST_NOT_FOUND, 404);
    }

    return sendSuccessResponse(res, {
      sharesCount: updatedPost.sharesCount
    }, VALIDATION_MESSAGES.SHARE_SUCCESS);

  } catch (error) {
    return handleServerError(res, error, 'Share post');
  }
});

// @route   DELETE /api/posts/:id
// @desc    Delete post
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const post = postsService.findPostById(id);

    if (!post) {
      return sendErrorResponse(res, VALIDATION_MESSAGES.POST_NOT_FOUND, 404);
    }

    // Check if user owns the post
    if (post.userId !== req.userId) {
      return sendErrorResponse(res, VALIDATION_MESSAGES.UNAUTHORIZED_DELETE, 403);
    }

    const deleted = postsService.deletePost(id);
    if (!deleted) {
      return handleServerError(res, new Error('Failed to delete post'), 'Delete post');
    }

    return sendSuccessResponse(res, {}, VALIDATION_MESSAGES.DELETE_SUCCESS);

  } catch (error) {
    return handleServerError(res, error, 'Delete post');
  }
});

module.exports = router;