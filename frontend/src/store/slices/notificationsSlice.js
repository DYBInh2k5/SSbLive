import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import { toast } from 'react-hot-toast';

// Async thunks
export const fetchNotifications = createAsyncThunk(
  'notifications/fetchNotifications',
  async ({ page = 1, limit = 20, unreadOnly = false, type = null }, { rejectWithValue }) => {
    try {
      const params = { page, limit };
      if (unreadOnly) params.unreadOnly = true;
      if (type) params.type = type;

      const response = await api.get('/notifications', { params });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Không thể tải thông báo');
    }
  }
);

export const fetchUnreadCount = createAsyncThunk(
  'notifications/fetchUnreadCount',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/notifications/unread-count');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Không thể tải số thông báo chưa đọc');
    }
  }
);

export const markNotificationAsRead = createAsyncThunk(
  'notifications/markAsRead',
  async (notificationId, { rejectWithValue }) => {
    try {
      await api.put(`/notifications/${notificationId}/read`);
      return notificationId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Không thể đánh dấu thông báo đã đọc');
    }
  }
);

export const markAllNotificationsAsRead = createAsyncThunk(
  'notifications/markAllAsRead',
  async (type = null, { rejectWithValue }) => {
    try {
      const params = type ? { type } : {};
      await api.put('/notifications/read-all', {}, { params });
      return type;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Không thể đánh dấu tất cả thông báo đã đọc');
    }
  }
);

export const deleteNotification = createAsyncThunk(
  'notifications/deleteNotification',
  async (notificationId, { rejectWithValue }) => {
    try {
      await api.delete(`/notifications/${notificationId}`);
      return notificationId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Không thể xóa thông báo');
    }
  }
);

export const clearNotifications = createAsyncThunk(
  'notifications/clearAll',
  async (type = null, { rejectWithValue }) => {
    try {
      const params = type ? { type } : {};
      await api.delete('/notifications', { params });
      toast.success('Đã xóa tất cả thông báo');
      return type;
    } catch (error) {
      const message = error.response?.data?.message || 'Không thể xóa thông báo';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

const initialState = {
  notifications: [],
  unreadCount: 0,
  loading: false,
  error: null,
  hasMore: true,
  page: 1,
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    addNotification: (state, action) => {
      const notification = action.payload;
      
      // Check if notification already exists
      const existingIndex = state.notifications.findIndex(n => n.id === notification.id);
      
      if (existingIndex === -1) {
        // Add new notification to the beginning
        state.notifications.unshift(notification);
        
        // Update unread count if notification is unread
        if (!notification.isRead) {
          state.unreadCount += 1;
        }
      } else {
        // Update existing notification
        state.notifications[existingIndex] = notification;
      }
    },
    updateUnreadCount: (state, action) => {
      state.unreadCount = action.payload;
    },
    markAsReadLocally: (state, action) => {
      const notificationId = action.payload;
      const notification = state.notifications.find(n => n.id === notificationId);
      
      if (notification && !notification.isRead) {
        notification.isRead = true;
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    },
    markAllAsReadLocally: (state, action) => {
      const type = action.payload;
      
      state.notifications.forEach(notification => {
        if (!type || notification.type === type) {
          if (!notification.isRead) {
            notification.isRead = true;
          }
        }
      });
      
      if (!type) {
        state.unreadCount = 0;
      } else {
        // Recalculate unread count for specific type
        state.unreadCount = state.notifications.filter(n => !n.isRead).length;
      }
    },
    removeNotificationLocally: (state, action) => {
      const notificationId = action.payload;
      const notificationIndex = state.notifications.findIndex(n => n.id === notificationId);
      
      if (notificationIndex !== -1) {
        const notification = state.notifications[notificationIndex];
        
        // Update unread count if notification was unread
        if (!notification.isRead) {
          state.unreadCount = Math.max(0, state.unreadCount - 1);
        }
        
        // Remove notification
        state.notifications.splice(notificationIndex, 1);
      }
    },
    resetNotifications: (state) => {
      state.notifications = [];
      state.page = 1;
      state.hasMore = true;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Notifications
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading = false;
        const { notifications, pagination } = action.payload;
        
        if (pagination.page === 1) {
          state.notifications = notifications;
        } else {
          state.notifications = [...state.notifications, ...notifications];
        }
        
        state.page = pagination.page;
        state.hasMore = pagination.page < pagination.pages;
        state.error = null;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Fetch Unread Count
      .addCase(fetchUnreadCount.fulfilled, (state, action) => {
        state.unreadCount = action.payload.count;
      })
      
      // Mark as Read
      .addCase(markNotificationAsRead.fulfilled, (state, action) => {
        const notificationId = action.payload;
        const notification = state.notifications.find(n => n.id === notificationId);
        
        if (notification && !notification.isRead) {
          notification.isRead = true;
          state.unreadCount = Math.max(0, state.unreadCount - 1);
        }
      })
      
      // Mark All as Read
      .addCase(markAllNotificationsAsRead.fulfilled, (state, action) => {
        const type = action.payload;
        
        state.notifications.forEach(notification => {
          if (!type || notification.type === type) {
            notification.isRead = true;
          }
        });
        
        if (!type) {
          state.unreadCount = 0;
        } else {
          state.unreadCount = state.notifications.filter(n => !n.isRead).length;
        }
      })
      
      // Delete Notification
      .addCase(deleteNotification.fulfilled, (state, action) => {
        const notificationId = action.payload;
        const notificationIndex = state.notifications.findIndex(n => n.id === notificationId);
        
        if (notificationIndex !== -1) {
          const notification = state.notifications[notificationIndex];
          
          if (!notification.isRead) {
            state.unreadCount = Math.max(0, state.unreadCount - 1);
          }
          
          state.notifications.splice(notificationIndex, 1);
        }
      })
      
      // Clear All Notifications
      .addCase(clearNotifications.fulfilled, (state, action) => {
        const type = action.payload;
        
        if (!type) {
          state.notifications = [];
          state.unreadCount = 0;
        } else {
          state.notifications = state.notifications.filter(n => n.type !== type);
          state.unreadCount = state.notifications.filter(n => !n.isRead).length;
        }
      });
  },
});

export const {
  clearError,
  addNotification,
  updateUnreadCount,
  markAsReadLocally,
  markAllAsReadLocally,
  removeNotificationLocally,
  resetNotifications
} = notificationsSlice.actions;

export default notificationsSlice.reducer;