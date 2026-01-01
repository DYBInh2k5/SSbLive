/**
 * Notification Constants
 * Centralized constants for notification system
 */

const NOTIFICATION_TYPES = {
  LIKE: 'like',
  COMMENT: 'comment',
  SHARE: 'share',
  FOLLOW: 'follow',
  FRIEND_REQUEST: 'friend_request',
  FRIEND_ACCEPT: 'friend_accept',
  MENTION: 'mention',
  GROUP_INVITE: 'group_invite',
  EVENT_INVITE: 'event_invite',
  POST_APPROVED: 'post_approved',
  POST_REJECTED: 'post_rejected',
  SYSTEM: 'system'
};

const NOTIFICATION_PRIORITIES = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent'
};

const NOTIFICATION_TARGET_TYPES = {
  POST: 'post',
  COMMENT: 'comment',
  USER: 'user',
  GROUP: 'group',
  EVENT: 'event'
};

const NOTIFICATION_SETTINGS = {
  DUPLICATE_CHECK_WINDOW: 60 * 60 * 1000, // 1 hour in milliseconds
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
  CLEANUP_BATCH_SIZE: 1000,
  MAX_NOTIFICATIONS_PER_USER: 10000
};

const NOTIFICATION_MESSAGES = {
  VALIDATION: {
    MISSING_REQUIRED_DATA: 'Missing required notification data: userId, type, title, message',
    INVALID_TYPE: 'Invalid notification type',
    INVALID_USER_ID: 'User ID is required',
    INVALID_PRIORITY: 'Invalid notification priority',
    INVALID_TARGET_TYPE: 'Invalid target type'
  },
  ERRORS: {
    CREATE_FAILED: 'Failed to create notification',
    UPDATE_FAILED: 'Failed to update notification',
    FETCH_FAILED: 'Failed to fetch notifications',
    DELETE_FAILED: 'Failed to delete notification',
    MARK_READ_FAILED: 'Failed to mark notification as read'
  }
};

module.exports = {
  NOTIFICATION_TYPES,
  NOTIFICATION_PRIORITIES,
  NOTIFICATION_TARGET_TYPES,
  NOTIFICATION_SETTINGS,
  NOTIFICATION_MESSAGES
};