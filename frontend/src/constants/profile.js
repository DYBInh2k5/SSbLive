// Profile page constants

export const PROFILE_TABS = {
  POSTS: 'posts',
  PHOTOS: 'photos', 
  VIDEOS: 'videos',
  ABOUT: 'about'
};

export const UPLOAD_TYPES = {
  AVATAR: 'avatar',
  COVER: 'cover'
};

export const PROFILE_DIMENSIONS = {
  AVATAR: {
    WIDTH: 128,
    HEIGHT: 128
  },
  COVER: {
    HEIGHT_SM: 256,
    HEIGHT_MD: 320
  }
};

export const DEFAULT_PROFILE_TABS = [
  { key: PROFILE_TABS.POSTS, label: 'Bài viết', icon: 'posts' },
  { key: PROFILE_TABS.PHOTOS, label: 'Ảnh', icon: 'photos' },
  { key: PROFILE_TABS.VIDEOS, label: 'Video', icon: 'videos' },
  { key: PROFILE_TABS.ABOUT, label: 'Giới thiệu', icon: 'about' }
];

export const PROFILE_STATS = [
  { key: 'postsCount', label: 'Bài viết' },
  { key: 'followersCount', label: 'Người theo dõi' },
  { key: 'followingCount', label: 'Đang theo dõi' },
  { key: 'friendsCount', label: 'Bạn bè' }
];