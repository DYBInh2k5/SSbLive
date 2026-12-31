const { Op } = require('sequelize');
const Post = require('../models/Post');
const User = require('../models/User');
const Like = require('../models/Like');
const Comment = require('../models/Comment');
const NotificationService = require('./notificationService');
const { POST_TYPES, PRIVACY_LEVELS } = require('../constants/posts');

// User attributes to include in post queries
const USER_ATTRS = ['id', 'username', 'firstName', 'lastName', 'avatarUrl', 'isVerified'];

class PostsService {
  /**
   * Get paginated posts feed
   */
  async getAllPosts(page = 1, limit = 10, requestUserId = null) {
    const offset = (parseInt(page) - 1) * parseInt(limit);

    const { rows: posts, count } = await Post.findAndCountAll({
      where: { isActive: true, privacy: PRIVACY_LEVELS.PUBLIC },
      include: [
        { model: User, as: 'author', attributes: USER_ATTRS },
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset,
      distinct: true,
    });

    // If user is logged in, attach isLiked flag
    let likedPostIds = new Set();
    if (requestUserId && posts.length > 0) {
      const postIds = posts.map((p) => p.id);
      const likes = await Like.findAll({
        where: { userId: requestUserId, targetType: 'post', targetId: { [Op.in]: postIds } },
        attributes: ['targetId'],
      });
      likedPostIds = new Set(likes.map((l) => l.targetId));
    }

    const formatted = posts.map((p) => ({
      ...p.toJSON(),
      isLiked: likedPostIds.has(p.id),
    }));

    return {
      posts: formatted,
      hasMore: offset + posts.length < count,
      page: parseInt(page),
      total: count,
    };
  }

  /**
   * Create a new post
   */
  async createPost({ userId, content, mediaUrls = [], postType = POST_TYPES.TEXT, privacy = PRIVACY_LEVELS.PUBLIC }) {
    const post = await Post.create({ userId, content, mediaUrls, postType, privacy });

    // Increment user post count
    await User.increment('postsCount', { where: { id: userId } });

    // Return with author info
    const full = await Post.findByPk(post.id, {
      include: [{ model: User, as: 'author', attributes: USER_ATTRS }],
    });

    return { ...full.toJSON(), isLiked: false };
  }

  /**
   * Find post by id
   */
  async findPostById(id, requestUserId = null) {
    const post = await Post.findOne({
      where: { id, isActive: true },
      include: [{ model: User, as: 'author', attributes: USER_ATTRS }],
    });
    if (!post) return null;

    let isLiked = false;
    if (requestUserId) {
      const like = await Like.findOne({ where: { userId: requestUserId, targetType: 'post', targetId: id } });
      isLiked = !!like;
    }

    return { ...post.toJSON(), isLiked };
  }

  /**
   * Toggle like on a post
   */
  async toggleLike(postId, userId) {
    const result = await Like.toggleLike(userId, 'post', postId);
    const post = await Post.findByPk(postId, { attributes: ['id', 'likesCount', 'userId'] });

    // Tạo thông báo cho tác giả bài viết (bỏ qua tự like)
    if (result.isLiked && post && post.userId !== userId) {
      const fromUser = await User.findByPk(userId, { attributes: ['id', 'username', 'firstName', 'lastName', 'avatarUrl'] });
      NotificationService.createLikeNotification(post.userId, fromUser, 'post', postId, `/posts/${postId}`)
        .catch((e) => console.error('Like notification error:', e.message));
    }

    return { isLiked: result.isLiked, likesCount: post.likesCount };
  }

  /**
   * Add comment to a post
   */
  async addComment(postId, userId, content, parentId = null) {
    const post = await Post.findByPk(postId);
    if (!post) return null;

    const comment = await Comment.create({ postId, userId, content, parentId });
    const full = await Comment.findByPk(comment.id, {
      include: [{ model: User, as: 'author', attributes: USER_ATTRS }],
    });

    // Tạo thông báo cho tác giả bài viết (bỏ qua tự comment)
    if (post.userId !== userId) {
      const fromUser = await User.findByPk(userId, { attributes: ['id', 'username', 'firstName', 'lastName', 'avatarUrl'] });
      NotificationService.createCommentNotification(post.userId, fromUser, postId, `/posts/${postId}`)
        .catch((e) => console.error('Comment notification error:', e.message));
    }

    return full.toJSON();
  }

  /**
   * Get comments for a post
   */
  async getComments(postId, page = 1, limit = 20) {
    return Comment.findByPost(postId, { page, limit });
  }

  /**
   * Share a post (increment counter)
   */
  async sharePost(postId) {
    const post = await Post.findByPk(postId);
    if (!post) return null;
    await Post.increment('sharesCount', { where: { id: postId } });
    await post.reload();
    return { sharesCount: post.sharesCount };
  }

  /**
   * Delete post (soft delete)
   */
  async deletePost(postId, userId) {
    const post = await Post.findOne({ where: { id: postId, userId, isActive: true } });
    if (!post) return false;
    await post.update({ isActive: false });
    await User.decrement('postsCount', { where: { id: userId } });
    return true;
  }

  /**
   * Search posts by content
   */
  async searchPosts(q, page = 1, limit = 10) {
    const offset = (parseInt(page) - 1) * parseInt(limit);
    const { rows: posts, count } = await Post.findAndCountAll({
      where: {
        isActive: true,
        privacy: PRIVACY_LEVELS.PUBLIC,
        content: { [Op.iLike]: `%${q}%` },
      },
      include: [{ model: User, as: 'author', attributes: USER_ATTRS }],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset,
      distinct: true,
    });

    return {
      posts: posts.map((p) => ({ ...p.toJSON(), isLiked: false })),
      hasMore: offset + posts.length < count,
      page: parseInt(page),
      total: count,
    };
  }

  /**
   * Get posts by a specific user
   */
  async getUserPosts(targetUserId, page = 1, limit = 10, requestUserId = null) {
    const offset = (parseInt(page) - 1) * parseInt(limit);
    const where = { userId: targetUserId, isActive: true };

    // Show private posts only to owner
    if (requestUserId !== targetUserId) {
      where.privacy = PRIVACY_LEVELS.PUBLIC;
    }

    const { rows: posts, count } = await Post.findAndCountAll({
      where,
      include: [{ model: User, as: 'author', attributes: USER_ATTRS }],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset,
      distinct: true,
    });

    let likedPostIds = new Set();
    if (requestUserId && posts.length > 0) {
      const postIds = posts.map((p) => p.id);
      const likes = await Like.findAll({
        where: { userId: requestUserId, targetType: 'post', targetId: { [Op.in]: postIds } },
        attributes: ['targetId'],
      });
      likedPostIds = new Set(likes.map((l) => l.targetId));
    }

    return {
      posts: posts.map((p) => ({ ...p.toJSON(), isLiked: likedPostIds.has(p.id) })),
      hasMore: offset + posts.length < count,
      page: parseInt(page),
      total: count,
    };
  }
}

module.exports = PostsService;
