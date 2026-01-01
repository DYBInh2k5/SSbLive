import axios from 'axios';
import { toast } from 'react-hot-toast';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// Create axios instance
const api = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const { response } = error;
    
    if (response) {
      switch (response.status) {
        case 401:
          // Unauthorized - clear token and redirect to login
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/';
          toast.error('Phiên đăng nhập đã hết hạn');
          break;
          
        case 403:
          toast.error('Bạn không có quyền thực hiện hành động này');
          break;
          
        case 404:
          toast.error('Không tìm thấy tài nguyên');
          break;
          
        case 429:
          toast.error('Quá nhiều yêu cầu, vui lòng thử lại sau');
          break;
          
        case 500:
          toast.error('Lỗi server, vui lòng thử lại sau');
          break;
          
        default:
          if (response.data?.message) {
            toast.error(response.data.message);
          } else {
            toast.error('Có lỗi xảy ra, vui lòng thử lại');
          }
      }
    } else if (error.request) {
      // Network error
      toast.error('Lỗi kết nối mạng');
    } else {
      // Other error
      toast.error('Có lỗi xảy ra');
    }
    
    return Promise.reject(error);
  }
);

// Helper functions
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('token', token);
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
  }
};

export const getAuthToken = () => {
  return localStorage.getItem('token');
};

export const clearAuthData = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  delete api.defaults.headers.common['Authorization'];
};

// File upload helper
export const uploadFile = async (file, onProgress) => {
  const formData = new FormData();
  formData.append('file', file);
  
  return api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent) => {
      if (onProgress) {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        onProgress(percentCompleted);
      }
    },
  });
};

// API endpoints
export const endpoints = {
  // Auth
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    me: '/auth/me',
    refresh: '/auth/refresh',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
  },
  
  // Users
  users: {
    profile: (id) => `/users/${id}`,
    update: '/users/profile',
    search: '/users/search',
    suggested: '/users/suggested',
    follow: (id) => `/users/${id}/follow`,
    unfollow: (id) => `/users/${id}/unfollow`,
    followers: (id) => `/users/${id}/followers`,
    following: (id) => `/users/${id}/following`,
  },
  
  // Posts
  posts: {
    list: '/posts',
    create: '/posts',
    detail: (id) => `/posts/${id}`,
    update: (id) => `/posts/${id}`,
    delete: (id) => `/posts/${id}`,
    like: (id) => `/posts/${id}/like`,
    unlike: (id) => `/posts/${id}/unlike`,
    share: (id) => `/posts/${id}/share`,
    comments: (id) => `/posts/${id}/comments`,
    comment: (id) => `/posts/${id}/comments`,
  },
  
  // Messages
  messages: {
    conversations: '/messages/conversations',
    conversation: (id) => `/messages/conversations/${id}`,
    send: '/messages/send',
    markRead: (id) => `/messages/${id}/read`,
  },
  
  // Groups
  groups: {
    list: '/groups',
    create: '/groups',
    detail: (id) => `/groups/${id}`,
    join: (id) => `/groups/${id}/join`,
    leave: (id) => `/groups/${id}/leave`,
    members: (id) => `/groups/${id}/members`,
  },
  
  // Notifications
  notifications: {
    list: '/notifications',
    markRead: (id) => `/notifications/${id}/read`,
    markAllRead: '/notifications/read-all',
  },
  
  // Upload
  upload: '/upload',
};

export default api;