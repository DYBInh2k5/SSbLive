import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserProfile } from '../store/slices/usersSlice';
import { fetchPosts } from '../store/slices/postsSlice';

/**
 * Custom hook for profile page logic
 * @param {string} userId - User ID to load profile for
 * @returns {Object} Profile state and handlers
 */
export const useProfile = (userId) => {
  const dispatch = useDispatch();
  const { currentProfile, profileLoading } = useSelector((state) => state.users);
  const { user: currentUser } = useSelector((state) => state.auth);
  const { posts, loading: postsLoading } = useSelector((state) => state.posts);
  
  const [activeTab, setActiveTab] = useState('posts');
  const [showEditModal, setShowEditModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadType, setUploadType] = useState('avatar');

  const isOwnProfile = currentUser?.id === userId;

  // Load profile data
  useEffect(() => {
    if (userId) {
      dispatch(getUserProfile(userId));
      dispatch(fetchPosts({ userId, page: 1, limit: 10 }));
    }
  }, [dispatch, userId]);

  const handleUploadClick = useCallback((type) => {
    setUploadType(type);
    setShowUploadModal(true);
  }, []);

  const handleUploadComplete = useCallback((uploadData) => {
    setShowUploadModal(false);
    // TODO: Update user profile in store
    console.log('Upload completed:', uploadData);
  }, []);

  const handleTabChange = useCallback((tab) => {
    setActiveTab(tab);
  }, []);

  const handleEditProfile = useCallback(() => {
    setShowEditModal(true);
  }, []);

  const closeModals = useCallback(() => {
    setShowEditModal(false);
    setShowUploadModal(false);
  }, []);

  return {
    // State
    currentProfile,
    currentUser,
    posts,
    activeTab,
    showEditModal,
    showUploadModal,
    uploadType,
    isOwnProfile,
    
    // Loading states
    profileLoading,
    postsLoading,
    
    // Handlers
    handleUploadClick,
    handleUploadComplete,
    handleTabChange,
    handleEditProfile,
    closeModals,
    setActiveTab,
    setShowEditModal,
    setShowUploadModal
  };
};

export default useProfile;