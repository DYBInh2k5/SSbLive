import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import postsService from '../../services/posts';
import { toast } from 'react-hot-toast';

// Async thunks
export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async ({ page = 1, limit = 10 }, { rejectWithValue }) => {
    try {
      const response = await postsService.getPosts(page, limit);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Không thể tải bài viết');
    }
  }
);

export const fetchUserPosts = createAsyncThunk(
  'posts/fetchUserPosts',
  async ({ userId, page = 1, limit = 10 }, { rejectWithValue }) => {
    try {
      const response = await postsService.getUserPosts(userId, page, limit);
      return { userId, ...response.data };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Không thể tải bài viết của người dùng');
    }
  }
);

export const createPost = createAsyncThunk(
  'posts/createPost',
  async (postData, { rejectWithValue }) => {
    try {
      const response = await postsService.createPost(postData);
      toast.success('Đăng bài thành công!');
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || 'Đăng bài thất bại';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const likePost = createAsyncThunk(
  'posts/likePost',
  async (postId, { rejectWithValue }) => {
    try {
      const response = await postsService.likePost(postId);
      return { postId, ...response.data };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Không thể like bài viết');
    }
  }
);

export const commentOnPost = createAsyncThunk(
  'posts/commentOnPost',
  async ({ postId, content }, { rejectWithValue }) => {
    try {
      const response = await postsService.commentOnPost(postId, content);
      toast.success('Bình luận thành công!');
      return { postId, comment: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Bình luận thất bại';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const sharePost = createAsyncThunk(
  'posts/sharePost',
  async (postId, { rejectWithValue }) => {
    try {
      const response = await postsService.sharePost(postId);
      toast.success('Chia sẻ thành công!');
      return { postId, ...response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Chia sẻ thất bại';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const deletePost = createAsyncThunk(
  'posts/deletePost',
  async (postId, { rejectWithValue }) => {
    try {
      await postsService.deletePost(postId);
      toast.success('Xóa bài viết thành công!');
      return postId;
    } catch (error) {
      const message = error.response?.data?.message || 'Xóa bài viết thất bại';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

const initialState = {
  posts: [],
  profilePosts: [],
  profilePostsUserId: null,
  loading: false,
  error: null,
  hasMore: true,
  page: 1,
  creating: false,
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    resetPosts: (state) => {
      state.posts = [];
      state.page = 1;
      state.hasMore = true;
    },
    resetProfilePosts: (state) => {
      state.profilePosts = [];
      state.profilePostsUserId = null;
    },
    updatePost: (state, action) => {
      const index = state.posts.findIndex(post => post.id === action.payload.id);
      if (index !== -1) {
        state.posts[index] = { ...state.posts[index], ...action.payload };
      }
    },
    addComment: (state, action) => {
      const { postId, comment } = action.payload;
      const post = state.posts.find(p => p.id === postId);
      if (post) {
        post.comments = post.comments || [];
        post.comments.unshift(comment);
        post.commentsCount = (post.commentsCount || 0) + 1;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Posts
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        const { posts, hasMore, page } = action.payload;
        
        if (page === 1) {
          state.posts = posts;
        } else {
          state.posts = [...state.posts, ...posts];
        }
        
        state.hasMore = hasMore;
        state.page = page;
        state.error = null;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch User Posts
      .addCase(fetchUserPosts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUserPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.profilePostsUserId = action.payload.userId;
        state.profilePosts = action.payload.posts;
      })
      .addCase(fetchUserPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Create Post
      .addCase(createPost.pending, (state) => {
        state.creating = true;
        state.error = null;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.creating = false;
        state.posts.unshift(action.payload.post);
        state.error = null;
      })
      .addCase(createPost.rejected, (state, action) => {
        state.creating = false;
        state.error = action.payload;
      })
      
      // Like Post
      .addCase(likePost.fulfilled, (state, action) => {
        const { postId, isLiked, likesCount } = action.payload;
        const post = state.posts.find(p => p.id === postId);
        if (post) {
          post.isLiked = isLiked;
          post.likesCount = likesCount;
        }
      })
      
      // Comment on Post
      .addCase(commentOnPost.fulfilled, (state, action) => {
        const { postId, comment } = action.payload;
        const post = state.posts.find(p => p.id === postId);
        if (post) {
          post.comments = post.comments || [];
          post.comments.unshift(comment);
          post.commentsCount = (post.commentsCount || 0) + 1;
        }
      })
      
      // Share Post
      .addCase(sharePost.fulfilled, (state, action) => {
        const { postId, sharesCount } = action.payload;
        const post = state.posts.find(p => p.id === postId);
        if (post) {
          post.sharesCount = sharesCount;
        }
      })
      
      // Delete Post
      .addCase(deletePost.fulfilled, (state, action) => {
        state.posts = state.posts.filter(post => post.id !== action.payload);
      });
  },
});

export const { clearError, resetPosts, resetProfilePosts, updatePost, addComment } = postsSlice.actions;
export default postsSlice.reducer;