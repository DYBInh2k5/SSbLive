import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import usersService from '../../services/users';
import { toast } from 'react-hot-toast';

// Async thunks
export const searchUsers = createAsyncThunk(
  'users/searchUsers',
  async (query, { rejectWithValue }) => {
    try {
      const response = await usersService.searchUsers(query);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Tìm kiếm thất bại');
    }
  }
);

export const getUserProfile = createAsyncThunk(
  'users/getUserProfile',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await usersService.getUserProfile(userId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Không thể tải profile');
    }
  }
);

export const updateProfile = createAsyncThunk(
  'users/updateProfile',
  async (profileData, { rejectWithValue }) => {
    try {
      const response = await usersService.updateProfile(profileData);
      toast.success('Cập nhật profile thành công!');
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || 'Cập nhật profile thất bại';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const followUser = createAsyncThunk(
  'users/followUser',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await usersService.followUser(userId);
      toast.success('Theo dõi thành công!');
      return { userId, ...response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Theo dõi thất bại';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const unfollowUser = createAsyncThunk(
  'users/unfollowUser',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await usersService.unfollowUser(userId);
      toast.success('Hủy theo dõi thành công!');
      return { userId, ...response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Hủy theo dõi thất bại';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const sendFriendRequest = createAsyncThunk(
  'users/sendFriendRequest',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await usersService.sendFriendRequest(userId);
      toast.success('Gửi lời mời kết bạn thành công!');
      return { userId, ...response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Gửi lời mời thất bại';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const acceptFriendRequest = createAsyncThunk(
  'users/acceptFriendRequest',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await usersService.acceptFriendRequest(userId);
      toast.success('Chấp nhận kết bạn thành công!');
      return { userId, ...response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Chấp nhận kết bạn thất bại';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const getSuggestedUsers = createAsyncThunk(
  'users/getSuggestedUsers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await usersService.getSuggestedUsers();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Không thể tải gợi ý kết bạn');
    }
  }
);

const initialState = {
  searchResults: [],
  suggestedUsers: [],
  currentProfile: null,
  loading: false,
  searchLoading: false,
  error: null,
  profileLoading: false,
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSearchResults: (state) => {
      state.searchResults = [];
    },
    clearCurrentProfile: (state) => {
      state.currentProfile = null;
    },
    updateUserInResults: (state, action) => {
      const { userId, updates } = action.payload;
      
      // Update in search results
      const searchIndex = state.searchResults.findIndex(user => user.id === userId);
      if (searchIndex !== -1) {
        state.searchResults[searchIndex] = { ...state.searchResults[searchIndex], ...updates };
      }
      
      // Update in suggested users
      const suggestedIndex = state.suggestedUsers.findIndex(user => user.id === userId);
      if (suggestedIndex !== -1) {
        state.suggestedUsers[suggestedIndex] = { ...state.suggestedUsers[suggestedIndex], ...updates };
      }
      
      // Update current profile
      if (state.currentProfile && state.currentProfile.id === userId) {
        state.currentProfile = { ...state.currentProfile, ...updates };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Search Users
      .addCase(searchUsers.pending, (state) => {
        state.searchLoading = true;
        state.error = null;
      })
      .addCase(searchUsers.fulfilled, (state, action) => {
        state.searchLoading = false;
        state.searchResults = action.payload.users;
        state.error = null;
      })
      .addCase(searchUsers.rejected, (state, action) => {
        state.searchLoading = false;
        state.error = action.payload;
      })
      
      // Get User Profile
      .addCase(getUserProfile.pending, (state) => {
        state.profileLoading = true;
        state.error = null;
      })
      .addCase(getUserProfile.fulfilled, (state, action) => {
        state.profileLoading = false;
        state.currentProfile = action.payload.user;
        state.error = null;
      })
      .addCase(getUserProfile.rejected, (state, action) => {
        state.profileLoading = false;
        state.error = action.payload;
      })
      
      // Update Profile
      .addCase(updateProfile.fulfilled, (state, action) => {
        if (state.currentProfile) {
          state.currentProfile = { ...state.currentProfile, ...action.payload.user };
        }
      })
      
      // Follow User
      .addCase(followUser.fulfilled, (state, action) => {
        const { userId, isFollowing, followersCount } = action.payload;
        const idx = state.suggestedUsers.findIndex((u) => (u.id ?? u._id) === userId);
        if (idx !== -1) {
          state.suggestedUsers[idx] = { ...state.suggestedUsers[idx], isFollowing, followersCount };
        }
        if (state.currentProfile && state.currentProfile.id === userId) {
          state.currentProfile = { ...state.currentProfile, isFollowing, followersCount };
        }
      })

      // Unfollow User
      .addCase(unfollowUser.fulfilled, (state, action) => {
        const { userId, isFollowing, followersCount } = action.payload;
        const idx = state.suggestedUsers.findIndex((u) => (u.id ?? u._id) === userId);
        if (idx !== -1) {
          state.suggestedUsers[idx] = { ...state.suggestedUsers[idx], isFollowing, followersCount };
        }
        if (state.currentProfile && state.currentProfile.id === userId) {
          state.currentProfile = { ...state.currentProfile, isFollowing, followersCount };
        }
      })
      
      // Send Friend Request
      .addCase(sendFriendRequest.fulfilled, (state, action) => {
        const { userId, friendshipStatus } = action.payload;
        state.updateUserInResults = { userId, updates: { friendshipStatus } };
      })
      
      // Accept Friend Request
      .addCase(acceptFriendRequest.fulfilled, (state, action) => {
        const { userId, friendshipStatus } = action.payload;
        state.updateUserInResults = { userId, updates: { friendshipStatus } };
      })
      
      // Get Suggested Users
      .addCase(getSuggestedUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(getSuggestedUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.suggestedUsers = action.payload.users;
      })
      .addCase(getSuggestedUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { 
  clearError, 
  clearSearchResults, 
  clearCurrentProfile, 
  updateUserInResults 
} = usersSlice.actions;

export default usersSlice.reducer;