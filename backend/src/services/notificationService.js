const Notification = require('../models/Notification');
const {
  NOTIFICATION_TYPES,
  NOTIFICATION_PRIORITIES,
  NOTIFICATION_TARGET_TYPES,
  NOTIFICATION_SETTINGS,
  NOTIFICATION_MESSAGES
} = require('../constants/notifications');

/**
 * Notification Service
 * Handles notification business logic and provides high-level API
 */
class NotificationService {
  /**
   * Create a notification with template support
   */
  static async createNotification(type, userId, fromUser, options = {}) {
    try {
      const notificationData = Notification.TemplateService.createNotificationData(
        type, 
        userId, 
        fromUser, 
        options
      );
      
      return await Notification.createNotification(notificationData);
    } catch (error) {
      console.error('NotificationService.createNotification error:', error);
      throw new Error(`${NOTIFICATION_MESSAGES.ERRORS.CREATE_FAILED}: ${error.message}`);
    }
  }

  /**
   * Create like notification
   */
  static async createLikeNotification(userId, fromUser, targetType, targetId, actionUrl) {
    return this.createNotification(
      NOTIFICATION_TYPES.LIKE,
      userId,
      fromUser,
      {
        targetType,
        targetId,
        actionUrl,
        priority: NOTIFICATION_PRIORITIES.LOW
      }
    );
  }

  /**
   * Create comment notification
   */
  static async createCommentNotification(userId, fromUser, postId, actionUrl) {
    return this.createNotification(
      NOTIFICATION_TYPES.COMMENT,
      userId,
      fromUser,
      {
        targetType: NOTIFICATION_TARGET_TYPES.POST,
        targetId: postId,
        actionUrl,
        priority: NOTIFICATION_PRIORITIES.MEDIUM
      }
    );
  }

  /**
   * Create follow notification
   */
  static async createFollowNotification(userId, fromUser) {
    return this.createNotification(
      NOTIFICATION_TYPES.FOLLOW,
      userId,
      fromUser,
      {
        targetType: NOTIFICATION_TARGET_TYPES.USER,
        targetId: fromUser.id,
        actionUrl: `/profile/${fromUser.username}`,
        priority: NOTIFICATION_PRIORITIES.MEDIUM
      }
    );
  }

  /**
   * Create friend request notification
   */
  static async createFriendRequestNotification(userId, fromUser) {
    return this.createNotification(
      NOTIFICATION_TYPES.FRIEND_REQUEST,
      userId,
      fromUser,
      {
        targetType: NOTIFICATION_TARGET_TYPES.USER,
        targetId: fromUser.id,
        actionUrl: '/friends/requests',
        priority: NOTIFICATION_PRIORITIES.HIGH
      }
    );
  }

  /**
   * Get user notifications with pagination
   */
  static async getUserNotifications(userId, options = {}) {
    try {
      return await Notification.getUserNotifications(userId, options);
    } catch (error) {
      console.error('NotificationService.getUserNotifications error:', error);
      throw new Error(`${NOTIFICATION_MESSAGES.ERRORS.FETCH_FAILED}: ${error.message}`);
    }
  }

  /**
   * Mark notification as read
   */
  static async markAsRead(notificationId, userId) {
    try {
      const notification = await Notification.findOne({
        where: { id: notificationId, userId }
      });

      if (!notification) {
        throw new Error('Notification not found');
      }

      return await notification.markAsRead();
    } catch (error) {
      console.error('NotificationService.markAsRead error:', error);
      throw new Error(`${NOTIFICATION_MESSAGES.ERRORS.MARK_READ_FAILED}: ${error.message}`);
    }
  }

  /**
   * Mark all notifications as read
   */
  static async markAllAsRead(userId, type = null) {
    try {
      return await Notification.markAllAsRead(userId, type);
    } catch (error) {
      console.error('NotificationService.markAllAsRead error:', error);
      throw new Error(`${NOTIFICATION_MESSAGES.ERRORS.MARK_READ_FAILED}: ${error.message}`);
    }
  }

  /**
   * Get unread notification count
   */
  static async getUnreadCount(userId) {
    try {
      return await Notification.getUnreadCount(userId);
    } catch (error) {
      console.error('NotificationService.getUnreadCount error:', error);
      return 0; // Return 0 on error to prevent UI issues
    }
  }

  /**
   * Cleanup expired notifications
   */
  static async cleanupExpired() {
    try {
      return await Notification.cleanupExpired();
    } catch (error) {
      console.error('NotificationService.cleanupExpired error:', error);
      throw error;
    }
  }

  /**
   * Bulk create notifications (for system notifications)
   */
  static async bulkCreateNotifications(notifications) {
    try {
      const validNotifications = notifications.filter(notification => {
        try {
          validateNotificationData(notification);
          return true;
        } catch (error) {
          console.warn('Invalid notification data:', error.message);
          return false;
        }
      });

      if (validNotifications.length === 0) {
        return [];
      }

      return await Notification.bulkCreate(validNotifications);
    } catch (error) {
      console.error('NotificationService.bulkCreateNotifications error:', error);
      throw new Error(`${NOTIFICATION_MESSAGES.ERRORS.CREATE_FAILED}: ${error.message}`);
    }
  }

  /**
   * Delete notification
   */
  static async deleteNotification(notificationId, userId) {
    try {
      const result = await Notification.destroy({
        where: { id: notificationId, userId }
      });

      if (result === 0) {
        throw new Error('Notification not found');
      }

      return result;
    } catch (error) {
      console.error('NotificationService.deleteNotification error:', error);
      throw new Error(`${NOTIFICATION_MESSAGES.ERRORS.DELETE_FAILED}: ${error.message}`);
    }
  }
}

module.exports = NotificationService;