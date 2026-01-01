import api, { endpoints } from './api';

const usersService = {
  // Get user profile
  getUserProfile: async (userId) => {
    const response = await api.get(endpoints.users.profile(userId));
    return response;
  },

  // Update user profile
  updateProfile: async (profileData) => {
    const response = await api.put(endpoints.users.update, profileData);
    return response;
  },

  // Search users
  searchUsers: async (query, page = 1, limit = 10) => {
    const response = await api.get(endpoints.users.search, {
      params: { q: query, page, limit }
    });
    return response;
  },

  // Get suggested users
  getSuggestedUsers: async (limit = 10) => {
    const response = await api.get(endpoints.users.suggested, {
      params: { limit }
    });
    return response;
  },

  // Follow user
  followUser: async (userId) => {
    const response = await api.post(endpoints.users.follow(userId));
    return response;
  },

  // Unfollow user
  unfollowUser: async (userId) => {
    const response = await api.delete(endpoints.users.unfollow(userId));
    return response;
  },

  // Get user followers
  getFollowers: async (userId, page = 1, limit = 20) => {
    const response = await api.get(endpoints.users.followers(userId), {
      params: { page, limit }
    });
    return response;
  },

  // Get user following
  getFollowing: async (userId, page = 1, limit = 20) => {
    const response = await api.get(endpoints.users.following(userId), {
      params: { page, limit }
    });
    return response;
  },

  // Send friend request
  sendFriendRequest: async (userId) => {
    const response = await api.post(`/users/${userId}/friend-request`);
    return response;
  },

  // Accept friend request
  acceptFriendRequest: async (userId) => {
    const response = await api.post(`/users/${userId}/accept-friend`);
    return response;
  },

  // Reject friend request
  rejectFriendRequest: async (userId) => {
    const response = await api.post(`/users/${userId}/reject-friend`);
    return response;
  },

  // Remove friend
  removeFriend: async (userId) => {
    const response = await api.delete(`/users/${userId}/friend`);
    return response;
  },

  // Get friend requests
  getFriendRequests: async (type = 'received') => {
    const response = await api.get('/users/friend-requests', {
      params: { type }
    });
    return response;
  },

  // Get user friends
  getFriends: async (userId, page = 1, limit = 20) => {
    const response = await api.get(`/users/${userId}/friends`, {
      params: { page, limit }
    });
    return response;
  },

  // Block user
  blockUser: async (userId) => {
    const response = await api.post(`/users/${userId}/block`);
    return response;
  },

  // Unblock user
  unblockUser: async (userId) => {
    const response = await api.delete(`/users/${userId}/block`);
    return response;
  },

  // Get blocked users
  getBlockedUsers: async () => {
    const response = await api.get('/users/blocked');
    return response;
  },

  // Update privacy settings
  updatePrivacySettings: async (settings) => {
    const response = await api.put('/users/privacy', settings);
    return response;
  },

  // Update notification settings
  updateNotificationSettings: async (settings) => {
    const response = await api.put('/users/notifications', settings);
    return response;
  },

  // Change password
  changePassword: async (currentPassword, newPassword) => {
    const response = await api.put('/users/password', {
      currentPassword,
      newPassword
    });
    return response;
  },

  // Upload avatar
  uploadAvatar: async (file) => {
    const formData = new FormData();
    formData.append('avatar', file);
    
    const response = await api.post('/users/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response;
  },

  // Upload cover photo
  uploadCoverPhoto: async (file) => {
    const formData = new FormData();
    formData.append('cover', file);
    
    const response = await api.post('/users/cover', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response;
  },

  // Get user activity
  getUserActivity: async (userId, page = 1, limit = 20) => {
    const response = await api.get(`/users/${userId}/activity`, {
      params: { page, limit }
    });
    return response;
  },

  // Report user
  reportUser: async (userId, reason, description = '') => {
    const response = await api.post(`/users/${userId}/report`, {
      reason,
      description
    });
    return response;
  },

  // Verify user (admin only)
  verifyUser: async (userId) => {
    const response = await api.post(`/users/${userId}/verify`);
    return response;
  },

  // Get user statistics
  getUserStats: async (userId) => {
    const response = await api.get(`/users/${userId}/stats`);
    return response;
  },
};

export default usersService;