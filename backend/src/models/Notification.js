const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const {
  NOTIFICATION_TYPES,
  NOTIFICATION_PRIORITIES,
  NOTIFICATION_TARGET_TYPES,
  NOTIFICATION_SETTINGS,
  NOTIFICATION_MESSAGES
} = require('../constants/notifications');

// Legacy constants object for backward compatibility
const NOTIFICATION_CONSTANTS = {
  DUPLICATE_CHECK_WINDOW: NOTIFICATION_SETTINGS.DUPLICATE_CHECK_WINDOW,
  DEFAULT_PAGE_SIZE: NOTIFICATION_SETTINGS.DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE: NOTIFICATION_SETTINGS.MAX_PAGE_SIZE,
  PRIORITIES: NOTIFICATION_PRIORITIES,
  TYPES: NOTIFICATION_TYPES,
  TARGET_TYPES: NOTIFICATION_TARGET_TYPES
};

const Notification = sequelize.define('Notification', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    },
    onDelete: 'CASCADE'
  },
  fromUserId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    },
    onDelete: 'CASCADE'
  },
  type: {
    type: DataTypes.ENUM(...Object.values(NOTIFICATION_CONSTANTS.TYPES)),
    allowNull: false,
    validate: {
      isIn: [Object.values(NOTIFICATION_CONSTANTS.TYPES)]
    }
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  targetType: {
    type: DataTypes.ENUM(...Object.values(NOTIFICATION_CONSTANTS.TARGET_TYPES)),
    allowNull: true,
    validate: {
      isIn: [Object.values(NOTIFICATION_CONSTANTS.TARGET_TYPES)]
    }
  },
  targetId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  actionUrl: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  imageUrl: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  isRead: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  isEmailSent: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  isPushSent: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  priority: {
    type: DataTypes.ENUM(...Object.values(NOTIFICATION_CONSTANTS.PRIORITIES)),
    defaultValue: NOTIFICATION_CONSTANTS.PRIORITIES.MEDIUM,
    validate: {
      isIn: [Object.values(NOTIFICATION_CONSTANTS.PRIORITIES)]
    }
  },
  expiresAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  metadata: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: {}
  }
}, {
  tableName: 'notifications',
  timestamps: true,
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  indexes: [
    {
      fields: ['userId']
    },
    {
      fields: ['fromUserId']
    },
    {
      fields: ['type']
    },
    {
      fields: ['isRead']
    },
    {
      fields: ['priority']
    },
    {
      fields: ['createdAt']
    },
    {
      fields: ['expiresAt']
    },
    {
      fields: ['targetType', 'targetId']
    }
  ]
});

// Validation helpers
const validateNotificationData = (data) => {
  const { userId, type, title, message } = data;
  
  if (!userId || !type || !title || !message) {
    throw new Error(NOTIFICATION_MESSAGES.VALIDATION.MISSING_REQUIRED_DATA);
  }
  
  if (!Object.values(NOTIFICATION_TYPES).includes(type)) {
    throw new Error(`${NOTIFICATION_MESSAGES.VALIDATION.INVALID_TYPE}: ${type}`);
  }
};

const shouldSkipNotification = (userId, fromUserId) => {
  return userId === fromUserId;
};

// Query builders
const buildNotificationQuery = (userId, options = {}) => {
  const { unreadOnly = false, type = null } = options;
  
  const where = {
    userId,
    [sequelize.Sequelize.Op.or]: [
      { expiresAt: null },
      { expiresAt: { [sequelize.Sequelize.Op.gt]: new Date() } }
    ]
  };
  
  if (unreadOnly) {
    where.isRead = false;
  }
  
  if (type) {
    where.type = type;
  }
  
  return where;
};

const buildDuplicateCheckQuery = (data) => {
  const { userId, fromUserId, type, targetType, targetId } = data;
  
  return {
    userId,
    fromUserId,
    type,
    targetType,
    targetId,
    createdAt: {
      [sequelize.Sequelize.Op.gte]: new Date(Date.now() - NOTIFICATION_CONSTANTS.DUPLICATE_CHECK_WINDOW)
    }
  };
};

// Instance methods
Notification.prototype.markAsRead = async function() {
  if (!this.isRead) {
    await this.update({ isRead: true });
  }
};

Notification.prototype.isExpired = function() {
  return this.expiresAt && new Date() > this.expiresAt;
};

// Class methods
Notification.createNotification = async function(data) {
  try {
    validateNotificationData(data);
    
    const {
      userId,
      fromUserId,
      priority = NOTIFICATION_CONSTANTS.PRIORITIES.MEDIUM,
      metadata = {},
      ...restData
    } = data;

    // Skip self-notifications
    if (shouldSkipNotification(userId, fromUserId)) {
      return null;
    }

    // Check for duplicates
    const existingNotification = await this.findExistingNotification(data);
    if (existingNotification) {
      return await this.updateExistingNotification(existingNotification, data);
    }

    // Create new notification
    return await this.create({
      ...restData,
      userId,
      fromUserId,
      priority,
      metadata
    });
  } catch (error) {
    console.error('Error creating notification:', error);
    throw error;
  }
};

Notification.findExistingNotification = async function(data) {
  const query = buildDuplicateCheckQuery(data);
  return await this.findOne({ where: query });
};

Notification.updateExistingNotification = async function(notification, data) {
  const { title, message, actionUrl, imageUrl, priority, metadata } = data;
  
  return await notification.update({
    title,
    message,
    actionUrl,
    imageUrl,
    priority,
    metadata,
    createdAt: new Date() // Update timestamp
  });
};

Notification.getUserNotifications = function(userId, options = {}) {
  try {
    const { 
      page = 1, 
      limit = NOTIFICATION_CONSTANTS.DEFAULT_PAGE_SIZE, 
      unreadOnly = false, 
      type = null 
    } = options;
    
    // Validate and sanitize pagination
    const sanitizedLimit = Math.min(Math.max(1, parseInt(limit)), NOTIFICATION_CONSTANTS.MAX_PAGE_SIZE);
    const sanitizedPage = Math.max(1, parseInt(page));
    const offset = (sanitizedPage - 1) * sanitizedLimit;
    
    const where = buildNotificationQuery(userId, { unreadOnly, type });

    return this.findAndCountAll({
      where,
      limit: sanitizedLimit,
      offset,
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: sequelize.models.User,
          as: 'fromUser',
          attributes: ['id', 'username', 'firstName', 'lastName', 'avatarUrl'],
          required: false
        }
      ]
    });
  } catch (error) {
    console.error('Error fetching user notifications:', error);
    throw error;
  }
};

Notification.markAllAsRead = async function(userId, type = null) {
  try {
    if (!userId) {
      throw new Error('User ID is required');
    }
    
    const where = { userId, isRead: false };
    if (type && Object.values(NOTIFICATION_CONSTANTS.TYPES).includes(type)) {
      where.type = type;
    }

    const [affectedRows] = await this.update(
      { isRead: true },
      { where }
    );
    
    return affectedRows;
  } catch (error) {
    console.error('Error marking notifications as read:', error);
    throw error;
  }
};

Notification.getUnreadCount = async function(userId) {
  try {
    if (!userId) {
      throw new Error('User ID is required');
    }
    
    return await this.count({
      where: buildNotificationQuery(userId, { unreadOnly: true })
    });
  } catch (error) {
    console.error('Error getting unread count:', error);
    throw error;
  }
};

Notification.cleanupExpired = async function() {
  try {
    const deletedCount = await this.destroy({
      where: {
        expiresAt: {
          [sequelize.Sequelize.Op.lt]: new Date()
        }
      }
    });
    
    console.log(`Cleaned up ${deletedCount} expired notifications`);
    return deletedCount;
  } catch (error) {
    console.error('Error cleaning up expired notifications:', error);
    throw error;
  }
};

// Notification template service
class NotificationTemplateService {
  static getTemplate(type, fromUser, targetType = null) {
    const templates = {
      [NOTIFICATION_CONSTANTS.TYPES.LIKE]: () => ({
        title: 'Lượt thích mới',
        message: `${fromUser.firstName} ${fromUser.lastName} đã thích ${targetType === NOTIFICATION_CONSTANTS.TARGET_TYPES.POST ? 'bài viết' : 'bình luận'} của bạn`
      }),
      [NOTIFICATION_CONSTANTS.TYPES.COMMENT]: () => ({
        title: 'Bình luận mới',
        message: `${fromUser.firstName} ${fromUser.lastName} đã bình luận về bài viết của bạn`
      }),
      [NOTIFICATION_CONSTANTS.TYPES.FOLLOW]: () => ({
        title: 'Người theo dõi mới',
        message: `${fromUser.firstName} ${fromUser.lastName} đã bắt đầu theo dõi bạn`
      }),
      [NOTIFICATION_CONSTANTS.TYPES.FRIEND_REQUEST]: () => ({
        title: 'Lời mời kết bạn',
        message: `${fromUser.firstName} ${fromUser.lastName} đã gửi lời mời kết bạn`
      }),
      [NOTIFICATION_CONSTANTS.TYPES.FRIEND_ACCEPT]: () => ({
        title: 'Chấp nhận kết bạn',
        message: `${fromUser.firstName} ${fromUser.lastName} đã chấp nhận lời mời kết bạn của bạn`
      }),
      [NOTIFICATION_CONSTANTS.TYPES.MENTION]: () => ({
        title: 'Được nhắc đến',
        message: `${fromUser.firstName} ${fromUser.lastName} đã nhắc đến bạn trong ${targetType === NOTIFICATION_CONSTANTS.TARGET_TYPES.POST ? 'bài viết' : 'bình luận'}`
      })
    };

    const template = templates[type];
    if (!template) {
      throw new Error(`Unknown notification type: ${type}`);
    }

    return template();
  }

  static createNotificationData(type, userId, fromUser, options = {}) {
    const { targetType, targetId, actionUrl, imageUrl, priority, metadata } = options;
    const template = this.getTemplate(type, fromUser, targetType);

    return {
      userId,
      fromUserId: fromUser.id,
      type,
      ...template,
      targetType,
      targetId,
      actionUrl,
      imageUrl: imageUrl || fromUser.avatarUrl,
      priority: priority || NOTIFICATION_CONSTANTS.PRIORITIES.MEDIUM,
      metadata: metadata || {}
    };
  }
}

// Add template service to Notification model
Notification.TemplateService = NotificationTemplateService;
Notification.CONSTANTS = NOTIFICATION_CONSTANTS;

// Notification templates (deprecated - use NotificationTemplateService instead)
Notification.templates = {
  like: (fromUser, targetType) => NotificationTemplateService.getTemplate(NOTIFICATION_CONSTANTS.TYPES.LIKE, fromUser, targetType),
  comment: (fromUser) => NotificationTemplateService.getTemplate(NOTIFICATION_CONSTANTS.TYPES.COMMENT, fromUser),
  follow: (fromUser) => NotificationTemplateService.getTemplate(NOTIFICATION_CONSTANTS.TYPES.FOLLOW, fromUser),
  friend_request: (fromUser) => NotificationTemplateService.getTemplate(NOTIFICATION_CONSTANTS.TYPES.FRIEND_REQUEST, fromUser),
  friend_accept: (fromUser) => NotificationTemplateService.getTemplate(NOTIFICATION_CONSTANTS.TYPES.FRIEND_ACCEPT, fromUser),
  mention: (fromUser, targetType) => NotificationTemplateService.getTemplate(NOTIFICATION_CONSTANTS.TYPES.MENTION, fromUser, targetType)
};

module.exports = Notification;