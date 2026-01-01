const { POST_TYPES, PRIVACY_LEVELS } = require('../constants/posts');

/**
 * Posts Service - Handles all post-related business logic
 * Uses Singleton pattern for mock data management
 */
class PostsService {
  constructor() {
    if (PostsService.instance) {
      return PostsService.instance;
    }
    
    this.posts = this.initializeMockData();
    this.nextId = 3;
    PostsService.instance = this;
  }

  initializeMockData() {
    return [
      {
        id: 1,
        userId: 1,
        content: 'Chào mừng đến với SSbLive! 🎉',
        mediaUrls: [],
        postType: POST_TYPES.TEXT,
        privacy: PRIVACY_LEVELS.PUBLIC,
        likesCount: 5,
        commentsCount: 2,
        sharesCount: 1,
        isLiked: false,
        createdAt: new Date().toISOString(),
        user: {
          id: 1,
          username: 'admin',
          firstName: 'Admin',
          lastName: 'SSbLive',
          avatarUrl: 'https://ui-avatars.com/api/?name=Admin+SSbLive&background=E91E63&color=fff&size=200'
        }
      },
      {
        id: 2,
        userId: 2,
        content: 'Hôm nay thật tuyệt vời! Cảm ơn SSbLive đã giúp tôi kết nối với nhiều bạn mới 💕',
        mediaUrls: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500'],
        postType: POST_TYPES.IMAGE,
        privacy: PRIVACY_LEVELS.PUBLIC,
        likesCount: 12,
        commentsCount: 4,
        sharesCount: 2,
        isLiked: true,
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        user: {
          id: 2,
          username: 'anna_nguyen',
          firstName: 'Anna',
          lastName: 'Nguyen',
          avatarUrl: 'https://ui-avatars.com/api/?name=Anna+Nguyen&background=E91E63&color=fff&size=200'
        }
      }
    ];
  }

  /**
   * Get paginated posts
   * @param {number} page - Page number
   * @param {number} limit - Items per page
   * @returns {Object} Paginated posts result
   */
  getAllPosts(page = 1, limit = 10) {
    const offset = (page - 1) * limit;
    const startIndex = offset;
    const endIndex = startIndex + parseInt(limit);
    const paginatedPosts = this.posts.slice(startIndex, endIndex);

    return {
      posts: paginatedPosts,
      hasMore: endIndex < this.posts.length,
      page: parseInt(page),
      total: this.posts.length
    };
  }

  /**
   * Create a new post
   * @param {Object} postData - Post data
   * @returns {Object} Created post
   */
  createPost(postData) {
    const newPost = {
      id: this.nextId++,
      ...postData,
      likesCount: 0,
      commentsCount: 0,
      sharesCount: 0,
      isLiked: false,
      createdAt: new Date().toISOString()
    };

    this.posts.unshift(newPost);
    return newPost;
  }

  /**
   * Find post by ID
   * @param {number|string} id - Post ID
   * @returns {Object|undefined} Post object or undefined
   */
  findPostById(id) {
    return this.posts.find(post => post.id == id);
  }

  /**
   * Find post index by ID
   * @param {number|string} id - Post ID
   * @returns {number} Post index or -1 if not found
   */
  findPostIndexById(id) {
    return this.posts.findIndex(post => post.id == id);
  }

  /**
   * Update post with new data
   * @param {number|string} id - Post ID
   * @param {Object} updates - Updates to apply
   * @returns {Object|null} Updated post or null if not found
   */
  updatePost(id, updates) {
    const index = this.findPostIndexById(id);
    if (index === -1) return null;

    this.posts[index] = { ...this.posts[index], ...updates };
    return this.posts[index];
  }

  /**
   * Delete post by ID
   * @param {number|string} id - Post ID
   * @returns {boolean} True if deleted, false if not found
   */
  deletePost(id) {
    const index = this.findPostIndexById(id);
    if (index === -1) return false;

    this.posts.splice(index, 1);
    return true;
  }

  /**
   * Toggle like status for a post
   * @param {number|string} id - Post ID
   * @returns {Object|null} Updated post or null if not found
   */
  toggleLike(id) {
    const post = this.findPostById(id);
    if (!post) return null;

    const isLiked = !post.isLiked;
    const likesCount = isLiked ? post.likesCount + 1 : Math.max(0, post.likesCount - 1);

    return this.updatePost(id, { isLiked, likesCount });
  }

  /**
   * Increment share count for a post
   * @param {number|string} id - Post ID
   * @returns {Object|null} Updated post or null if not found
   */
  incrementShareCount(id) {
    const post = this.findPostById(id);
    if (!post) return null;

    return this.updatePost(id, { sharesCount: post.sharesCount + 1 });
  }

  /**
   * Increment comment count for a post
   * @param {number|string} id - Post ID
   * @returns {Object|null} Updated post or null if not found
   */
  incrementCommentCount(id) {
    const post = this.findPostById(id);
    if (!post) return null;

    return this.updatePost(id, { commentsCount: post.commentsCount + 1 });
  }

  /**
   * Check if user can access post based on privacy settings
   * @param {Object} post - Post object
   * @param {number} userId - User ID requesting access
   * @returns {boolean} True if user can access post
   */
  canUserAccessPost(post, userId) {
    if (post.privacy === PRIVACY_LEVELS.PUBLIC) return true;
    if (post.privacy === PRIVACY_LEVELS.PRIVATE && post.userId === userId) return true;
    // TODO: Implement friends check for FRIENDS privacy level
    return false;
  }

  /**
   * Get posts for a specific user
   * @param {number} userId - User ID
   * @param {number} page - Page number
   * @param {number} limit - Items per page
   * @returns {Object} Paginated user posts
   */
  getUserPosts(userId, page = 1, limit = 10) {
    const userPosts = this.posts.filter(post => post.userId === userId);
    const offset = (page - 1) * limit;
    const startIndex = offset;
    const endIndex = startIndex + parseInt(limit);
    const paginatedPosts = userPosts.slice(startIndex, endIndex);

    return {
      posts: paginatedPosts,
      hasMore: endIndex < userPosts.length,
      page: parseInt(page),
      total: userPosts.length
    };
  }
}

module.exports = PostsService;