import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  sidebarOpen: false,
  theme: 'light',
  notifications: [],
  modals: {
    createPost: false,
    editProfile: false,
    imageViewer: false,
    videoCall: false,
  },
  activeChat: null,
  onlineUsers: [],
  typingUsers: [],
  loading: {
    global: false,
    posts: false,
    messages: false,
  },
  errors: {
    global: null,
    posts: null,
    messages: null,
  },
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // Sidebar
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action) => {
      state.sidebarOpen = action.payload;
    },
    
    // Theme
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    
    // Notifications
    addNotification: (state, action) => {
      const notification = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        read: false,
        ...action.payload,
      };
      state.notifications.unshift(notification);
    },
    markNotificationAsRead: (state, action) => {
      const notification = state.notifications.find(n => n.id === action.payload);
      if (notification) {
        notification.read = true;
      }
    },
    markAllNotificationsAsRead: (state) => {
      state.notifications.forEach(notification => {
        notification.read = true;
      });
    },
    removeNotification: (state, action) => {
      state.notifications = state.notifications.filter(n => n.id !== action.payload);
    },
    clearNotifications: (state) => {
      state.notifications = [];
    },
    
    // Modals
    openModal: (state, action) => {
      const { modalName, data } = action.payload;
      state.modals[modalName] = true;
      if (data) {
        state[`${modalName}Data`] = data;
      }
    },
    closeModal: (state, action) => {
      const modalName = action.payload;
      state.modals[modalName] = false;
      if (state[`${modalName}Data`]) {
        delete state[`${modalName}Data`];
      }
    },
    closeAllModals: (state) => {
      Object.keys(state.modals).forEach(modalName => {
        state.modals[modalName] = false;
        if (state[`${modalName}Data`]) {
          delete state[`${modalName}Data`];
        }
      });
    },
    
    // Chat
    setActiveChat: (state, action) => {
      state.activeChat = action.payload;
    },
    clearActiveChat: (state) => {
      state.activeChat = null;
    },
    
    // Online Users
    setOnlineUsers: (state, action) => {
      state.onlineUsers = action.payload;
    },
    addOnlineUser: (state, action) => {
      if (!state.onlineUsers.includes(action.payload)) {
        state.onlineUsers.push(action.payload);
      }
    },
    removeOnlineUser: (state, action) => {
      state.onlineUsers = state.onlineUsers.filter(userId => userId !== action.payload);
    },
    
    // Typing Indicators
    setUserTyping: (state, action) => {
      const { userId, isTyping } = action.payload;
      if (isTyping) {
        if (!state.typingUsers.includes(userId)) {
          state.typingUsers.push(userId);
        }
      } else {
        state.typingUsers = state.typingUsers.filter(id => id !== userId);
      }
    },
    clearTypingUsers: (state) => {
      state.typingUsers = [];
    },
    
    // Loading States
    setLoading: (state, action) => {
      const { type, loading } = action.payload;
      state.loading[type] = loading;
    },
    setGlobalLoading: (state, action) => {
      state.loading.global = action.payload;
    },
    
    // Error States
    setError: (state, action) => {
      const { type, error } = action.payload;
      state.errors[type] = error;
    },
    clearError: (state, action) => {
      const type = action.payload;
      state.errors[type] = null;
    },
    clearAllErrors: (state) => {
      Object.keys(state.errors).forEach(type => {
        state.errors[type] = null;
      });
    },
    
    // Reset UI State
    resetUI: (state) => {
      return { ...initialState, theme: state.theme };
    },
  },
});

export const {
  // Sidebar
  toggleSidebar,
  setSidebarOpen,
  
  // Theme
  setTheme,
  toggleTheme,
  
  // Notifications
  addNotification,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  removeNotification,
  clearNotifications,
  
  // Modals
  openModal,
  closeModal,
  closeAllModals,
  
  // Chat
  setActiveChat,
  clearActiveChat,
  
  // Online Users
  setOnlineUsers,
  addOnlineUser,
  removeOnlineUser,
  
  // Typing
  setUserTyping,
  clearTypingUsers,
  
  // Loading
  setLoading,
  setGlobalLoading,
  
  // Errors
  setError,
  clearError,
  clearAllErrors,
  
  // Reset
  resetUI,
} = uiSlice.actions;

export default uiSlice.reducer;