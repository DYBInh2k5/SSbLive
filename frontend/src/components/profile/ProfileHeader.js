import React from 'react';
import { 
  FiEdit3, 
  FiCamera, 
  FiMapPin, 
  FiLink, 
  FiCalendar,
  FiMessageCircle,
  FiUserPlus,
  FiMoreHorizontal,
  FiSettings
} from 'react-icons/fi';
import { PROFILE_DIMENSIONS } from '../../constants/profile';

/**
 * Profile Header Component - Displays cover photo, avatar, and user info
 */
const ProfileHeader = ({ 
  profile, 
  isOwnProfile, 
  onUploadClick, 
  onEditProfile 
}) => {
  if (!profile) return null;

  return (
    <>
      {/* Cover Photo */}
      <div className="relative h-64 md:h-80 bg-gradient-soft rounded-b-2xl overflow-hidden">
        {profile.coverUrl ? (
          <img
            src={profile.coverUrl}
            alt="Cover"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-primary" />
        )}
        
        {isOwnProfile && (
          <button
            onClick={() => onUploadClick('cover')}
            className="absolute bottom-4 right-4 bg-white bg-opacity-90 hover:bg-opacity-100 p-3 rounded-full shadow-lg transition-all"
            aria-label="Thay đổi ảnh bìa"
          >
            <FiCamera className="w-5 h-5 text-gray-700" />
          </button>
        )}
      </div>

      {/* Profile Info */}
      <div className="relative px-6 pb-6">
        {/* Avatar */}
        <div className="relative -mt-16 mb-4">
          <div className="relative inline-block">
            <img
              src={profile.avatarUrl || '/default-avatar.png'}
              alt={profile.firstName}
              className="rounded-full border-4 border-white shadow-lg object-cover"
              style={{ 
                width: PROFILE_DIMENSIONS.AVATAR.WIDTH, 
                height: PROFILE_DIMENSIONS.AVATAR.HEIGHT 
              }}
            />
            {isOwnProfile && (
              <button
                onClick={() => onUploadClick('avatar')}
                className="absolute bottom-2 right-2 bg-pink-500 hover:bg-pink-600 p-2 rounded-full text-white shadow-lg transition-colors"
                aria-label="Thay đổi ảnh đại diện"
              >
                <FiCamera className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* User Info */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div className="mb-4 md:mb-0">
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-900">
                {profile.firstName} {profile.lastName}
              </h1>
              {profile.isVerified && (
                <div className="w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              )}
            </div>
            <p className="text-gray-600 mb-2">@{profile.username}</p>
            
            {profile.bio && (
              <p className="text-gray-700 mb-3 max-w-md">
                {profile.bio}
              </p>
            )}

            {/* Profile Details */}
            <ProfileDetails profile={profile} />
          </div>

          {/* Action Buttons */}
          <ProfileActions 
            isOwnProfile={isOwnProfile} 
            onEditProfile={onEditProfile}
          />
        </div>
      </div>
    </>
  );
};

/**
 * Profile Details Component - Shows location, website, join date
 */
const ProfileDetails = ({ profile }) => {
  const details = [
    {
      condition: profile.location,
      icon: FiMapPin,
      content: profile.location
    },
    {
      condition: profile.website,
      icon: FiLink,
      content: (
        <a 
          href={profile.website}
          target="_blank"
          rel="noopener noreferrer"
          className="text-pink-500 hover:text-pink-600"
        >
          Website
        </a>
      )
    },
    {
      condition: true,
      icon: FiCalendar,
      content: `Tham gia ${new Date(profile.createdAt).getFullYear()}`
    }
  ];

  return (
    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
      {details.map((detail, index) => 
        detail.condition && (
          <div key={index} className="flex items-center space-x-1">
            <detail.icon className="w-4 h-4" />
            <span>{detail.content}</span>
          </div>
        )
      )}
    </div>
  );
};

/**
 * Profile Actions Component - Shows action buttons based on ownership
 */
const ProfileActions = ({ isOwnProfile, onEditProfile }) => {
  if (isOwnProfile) {
    return (
      <div className="flex items-center space-x-3">
        <button
          onClick={onEditProfile}
          className="btn-secondary flex items-center space-x-2"
        >
          <FiEdit3 className="w-4 h-4" />
          <span>Chỉnh sửa</span>
        </button>
        <button className="btn-icon" aria-label="Cài đặt">
          <FiSettings className="w-5 h-5" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-3">
      <button className="btn-primary flex items-center space-x-2">
        <FiUserPlus className="w-4 h-4" />
        <span>Kết bạn</span>
      </button>
      <button className="btn-secondary flex items-center space-x-2">
        <FiMessageCircle className="w-4 h-4" />
        <span>Nhắn tin</span>
      </button>
      <button className="btn-icon" aria-label="Thêm tùy chọn">
        <FiMoreHorizontal className="w-5 h-5" />
      </button>
    </div>
  );
};

export default ProfileHeader;