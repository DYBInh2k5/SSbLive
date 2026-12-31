import api, { endpoints } from './api';

const postsService = {
  // Get posts with pagination
  getPosts: async (page = 1, limit = 10) => {
    const params = { page, limit };
    const response = await api.get(endpoints.posts.list, { params });
    return response;
  },

  // Get posts of a specific user
  getUserPosts: async (userId, page = 1, limit = 10) => {
    const response = await api.get(`/posts/user/${userId}`, {
      params: { page, limit },
    });
    return response;
  },

  // Search posts
  searchPosts: async (query, page = 1, limit = 10) => {
    const response = await api.get('/posts/search', {
      params: { q: query, page, limit },
    });
    return response;
  },

  // Get single post
  getPost: async (postId) => {
    const response = await api.get(endpoints.posts.detail(postId));
    return response;
  },

  // Create new post
  createPost: async (postData) => {
    const response = await api.post(endpoints.posts.create, postData);
    return response;
  },

  // Update post
  updatePost: async (postId, postData) => {
    const response = await api.put(endpoints.posts.update(postId), postData);
    return response;
  },

  // Delete post
  deletePost: async (postId) => {
    const response = await api.delete(endpoints.posts.delete(postId));
    return response;
  },

  // Like post
  likePost: async (postId) => {
    const response = await api.post(endpoints.posts.like(postId));
    return response;
  },

  // Unlike post
  unlikePost: async (postId) => {
    const response = await api.delete(endpoints.posts.unlike(postId));
    return response;
  },

  // Share post
  sharePost: async (postId, content = '') => {
    const response = await api.post(endpoints.posts.share(postId), { content });
    return response;
  },

  // Get post comments
  getComments: async (postId, page = 1, limit = 10) => {
    const response = await api.get(endpoints.posts.comments(postId), {
      params: { page, limit }
    });
    return response;
  },

  // Comment on post
  commentOnPost: async (postId, content, parentId = null) => {
    const response = await api.post(endpoints.posts.comment(postId), {
      content,
      parentId
    });
    return response;
  },

  // Update comment
  updateComment: async (commentId, content) => {
    const response = await api.put(`/comments/${commentId}`, { content });
    return response;
  },

  // Delete comment
  deleteComment: async (commentId) => {
    const response = await api.delete(`/comments/${commentId}`);
    return response;
  },

  // Like comment
  likeComment: async (commentId) => {
    const response = await api.post(`/comments/${commentId}/like`);
    return response;
  },

  // Get trending posts
  getTrendingPosts: async (timeframe = 'day') => {
    const response = await api.get('/posts/trending', {
      params: { timeframe }
    });
    return response;
  },

  // Search posts
  searchPosts: async (query, page = 1, limit = 10) => {
    const response = await api.get('/posts/search', {
      params: { q: query, page, limit }
    });
    return response;
  },

  // Get posts by hashtag
  getPostsByHashtag: async (hashtag, page = 1, limit = 10) => {
    const response = await api.get(`/posts/hashtag/${hashtag}`, {
      params: { page, limit }
    });
    return response;
  },

  // Report post
  reportPost: async (postId, reason, description = '') => {
    const response = await api.post(`/posts/${postId}/report`, {
      reason,
      description
    });
    return response;
  },

  // Save post
  savePost: async (postId) => {
    const response = await api.post(`/posts/${postId}/save`);
    return response;
  },

  // Unsave post
  unsavePost: async (postId) => {
    const response = await api.delete(`/posts/${postId}/save`);
    return response;
  },

  // Get saved posts
  getSavedPosts: async (page = 1, limit = 10) => {
    const response = await api.get('/posts/saved', {
      params: { page, limit }
    });
    return response;
  },
};

export default postsService;