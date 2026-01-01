import React from 'react';
import PostCard from '../post/PostCard';
import LoadingSpinner from '../common/LoadingSpinner';
import { PROFILE_TABS } from '../../constants/profile';

/**
 * Profile Content Component - Renders content based on active tab
 */
const ProfileContent = ({ 
  activeTab, 
  profile, 
  posts, 
  postsLoading, 
  isOwnProfile 
}) => {
  const renderTabContent = () => {
    switch (activeTab) {
      case PROFILE_TABS.POSTS:
        return (
          <PostsTab 
            posts={posts} 
            postsLoading={postsLoading} 
            isOwnProfile={isOwnProfile} 
          />
        );
      
      case PROFILE_TABS.PHOTOS:
        return <PhotosTab />;
      
      case PROFILE_TABS.VIDEOS:
        return <VideosTab />;
      
      case PROFILE_TABS.ABOUT:
        return <AboutTab profile={profile} />;
      
      default:
        return <div>Tab không tồn tại</div>;
    }
  };

  return (
    <div className="px-6 pb-6">
      {renderTabContent()}
    </div>
  );
};

/**
 * Posts Tab Component
 */
const PostsTab = ({ posts, postsLoading, isOwnProfile }) => {
  if (postsLoading) {
    return (
      <div className="flex justify-center py-8">
        <LoadingSpinner />
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <EmptyState
        icon="📝"
        title={isOwnProfile ? 'Bạn chưa có bài viết nào' : 'Chưa có bài viết'}
        description={
          isOwnProfile 
            ? 'Hãy chia sẻ điều gì đó thú vị với bạn bè!'
            : 'Người dùng này chưa chia sẻ bài viết nào.'
        }
      />
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

/**
 * Photos Tab Component
 */
const PhotosTab = () => (
  <EmptyState
    icon="📷"
    title="Chưa có ảnh"
    description="Tính năng ảnh sẽ được cập nhật sớm."
  />
);

/**
 * Videos Tab Component
 */
const VideosTab = () => (
  <EmptyState
    icon="🎥"
    title="Chưa có video"
    description="Tính năng video sẽ được cập nhật sớm."
  />
);

/**
 * About Tab Component
 */
const AboutTab = ({ profile }) => (
  <div className="bg-white rounded-xl p-6 shadow-sm">
    <h3 className="text-lg font-semibold text-gray-900 mb-4">
      Giới thiệu
    </h3>
    <div className="space-y-4">
      {profile.bio && (
        <AboutSection title="Tiểu sử" content={profile.bio} />
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {profile.location && (
          <AboutSection title="Địa điểm" content={profile.location} />
        )}
        
        {profile.website && (
          <AboutSection 
            title="Website" 
            content={
              <a 
                href={profile.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-500 hover:text-pink-600"
              >
                {profile.website}
              </a>
            } 
          />
        )}
      </div>
    </div>
  </div>
);

/**
 * About Section Component
 */
const AboutSection = ({ title, content }) => (
  <div>
    <h4 className="font-medium text-gray-900 mb-2">{title}</h4>
    <div className="text-gray-700">{content}</div>
  </div>
);

/**
 * Empty State Component
 */
const EmptyState = ({ icon, title, description }) => (
  <div className="text-center py-12">
    <div className="w-24 h-24 bg-gradient-soft rounded-full flex items-center justify-center mx-auto mb-4">
      <span className="text-3xl">{icon}</span>
    </div>
    <h3 className="text-lg font-semibold text-gray-900 mb-2">
      {title}
    </h3>
    <p className="text-gray-500">
      {description}
    </p>
  </div>
);

export default ProfileContent;