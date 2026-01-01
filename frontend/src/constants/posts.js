// Post related constants for frontend

export const POST_TYPES = {
  TEXT: 'text',
  IMAGE: 'image',
  VIDEO: 'video',
  LINK: 'link'
};

export const PRIVACY_LEVELS = {
  PUBLIC: 'public',
  FRIENDS: 'friends',
  PRIVATE: 'private'
};

export const POST_ACTIONS = {
  LIKE: 'like',
  COMMENT: 'comment',
  SHARE: 'share',
  SAVE: 'save',
  REPORT: 'report',
  EDIT: 'edit',
  DELETE: 'delete'
};

export const INTERACTION_LIMITS = {
  COMMENT_MAX_LENGTH: 500,
  POST_MAX_LENGTH: 2000,
  MAX_IMAGES_PER_POST: 10,
  MAX_VIDEO_SIZE_MB: 100
};

export const POST_MENU_ITEMS = {
  SAVE: {
    icon: 'FiBookmark',
    label: 'Lưu bài viết',
    action: POST_ACTIONS.SAVE
  },
  REPORT: {
    icon: 'FiFlag',
    label: 'Báo cáo',
    action: POST_ACTIONS.REPORT
  },
  EDIT: {
    icon: 'FiEdit3',
    label: 'Chỉnh sửa',
    action: POST_ACTIONS.EDIT
  },
  DELETE: {
    icon: 'FiTrash2',
    label: 'Xóa bài viết',
    action: POST_ACTIONS.DELETE
  }
};

export const PRIVACY_ICONS = {
  [PRIVACY_LEVELS.PUBLIC]: null,
  [PRIVACY_LEVELS.FRIENDS]: '👥',
  [PRIVACY_LEVELS.PRIVATE]: '🔒'
};

export const PRIVACY_LABELS = {
  [PRIVACY_LEVELS.PUBLIC]: 'Công khai',
  [PRIVACY_LEVELS.FRIENDS]: 'Bạn bè',
  [PRIVACY_LEVELS.PRIVATE]: 'Riêng tư'
};