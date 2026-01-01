'use client';

import React from 'react';
import { useProfile } from '../../hooks/useProfile';
import ProfileHeader from './ProfileHeader';
import ProfileStats from './ProfileStats';
import ProfileTabs from './ProfileTabs';
import ProfileContent from './ProfileContent';
import UploadModal from './UploadModal';
import LoadingSpinner from '../common/LoadingSpinner';

/**
 * Main Profile Page Component
 * Refactored to use composition pattern with smaller, focused components
 */
const ProfilePage = ({ userId }) => {
  const {
    currentProfile,
    posts,
    activeTab,
    showUploadModal,
    uploadType,
    isOwnProfile,
    profileLoading,
    postsLoading,
    handleUploadClick,
    handleUploadComplete,
    handleTabChange,
    handleEditProfile,
    closeModals
  } = useProfile(userId);

  // Loading state
  if (profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // Error state - profile not found
  if (!currentProfile) {
    return (
      <ProfileNotFound />
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Profile Header Section */}
      <ProfileHeader
        profile={currentProfile}
        isOwnProfile={isOwnProfile}
        onUploadClick={handleUploadClick}
        onEditProfile={handleEditProfile}
      />

      {/* Profile Stats Section */}
      <div className="px-6">
        <ProfileStats profile={currentProfile} />
        
        {/* Navigation Tabs */}
        <ProfileTabs
          activeTab={activeTab}
          onTabChange={handleTabChange}
          profile={currentProfile}
        />
      </div>

      {/* Tab Content Section */}
      <ProfileContent
        activeTab={activeTab}
        profile={currentProfile}
        posts={posts}
        postsLoading={postsLoading}
        isOwnProfile={isOwnProfile}
      />

      {/* Upload Modal */}
      <UploadModal
        isOpen={showUploadModal}
        uploadType={uploadType}
        onClose={closeModals}
        onUploadComplete={handleUploadComplete}
      />
    </div>
  );
};

/**
 * Profile Not Found Component
 */
const ProfileNotFound = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center">
      <div className="w-24 h-24 bg-gradient-soft rounded-full flex items-center justify-center mx-auto mb-4">
        <span className="text-3xl">👤</span>
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Không tìm thấy người dùng
      </h2>
      <p className="text-gray-600">
        Người dùng này có thể đã bị xóa hoặc không tồn tại.
      </p>
    </div>
  </div>
);

export default ProfilePage;