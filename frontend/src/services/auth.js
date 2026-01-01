import api, { endpoints, setAuthToken, clearAuthData } from './api';

const authService = {
  // Login user
  login: async (email, password) => {
    const response = await api.post(endpoints.auth.login, {
      email,
      password,
    });
    
    if (response.data.success && response.data.token) {
      setAuthToken(response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    
    return response;
  },

  // Register user
  register: async (userData) => {
    const response = await api.post(endpoints.auth.register, userData);
    
    if (response.data.success && response.data.token) {
      setAuthToken(response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    
    return response;
  },

  // Logout user
  logout: async () => {
    try {
      await api.post(endpoints.auth.logout);
    } catch (error) {
      // Even if logout fails on server, clear local data
      console.error('Logout error:', error);
    } finally {
      clearAuthData();
    }
  },

  // Get current user
  getCurrentUser: async () => {
    const response = await api.get(endpoints.auth.me);
    return response;
  },

  // Refresh token
  refreshToken: async () => {
    const response = await api.post(endpoints.auth.refresh);
    
    if (response.data.success && response.data.token) {
      setAuthToken(response.data.token);
    }
    
    return response;
  },

  // Forgot password
  forgotPassword: async (email) => {
    const response = await api.post(endpoints.auth.forgotPassword, { email });
    return response;
  },

  // Reset password
  resetPassword: async (token, password) => {
    const response = await api.post(endpoints.auth.resetPassword, {
      token,
      password,
    });
    return response;
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    return !!(token && user);
  },

  // Get stored user data
  getStoredUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Update stored user data
  updateStoredUser: (userData) => {
    const currentUser = authService.getStoredUser();
    if (currentUser) {
      const updatedUser = { ...currentUser, ...userData };
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  },
};

export default authService;