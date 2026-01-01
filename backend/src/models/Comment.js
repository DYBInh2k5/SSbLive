const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Comment = sequelize.define('Comment', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  postId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'posts',
      key: 'id'
    },
    onDelete: 'CASCADE'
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
  parentId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'comments',
      key: 'id'
    },
    onDelete: 'CASCADE'
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
    validate: {
      len: [1, 1000]
    }
  },
  mediaUrl: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  likesCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  repliesCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  isReported: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  mentions: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: []
  }
}, {
  tableName: 'comments',
  timestamps: true,
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  indexes: [
    {
      fields: ['postId']
    },
    {
      fields: ['userId']
    },
    {
      fields: ['parentId']
    },
    {
      fields: ['isActive']
    },
    {
      fields: ['createdAt']
    }
  ],
  hooks: {
    beforeCreate: (comment) => {
      // Extract mentions from content
      if (comment.content) {
        comment.mentions = extractMentions(comment.content);
      }
    },
    beforeUpdate: (comment) => {
      // Update mentions if content changed
      if (comment.changed('content') && comment.content) {
        comment.mentions = extractMentions(comment.content);
      }
    },
    afterCreate: async (comment) => {
      // Increment post comments count
      const Post = sequelize.models.Post;
      await Post.increment('commentsCount', {
        where: { id: comment.postId }
      });
      
      // Increment parent comment replies count
      if (comment.parentId) {
        await Comment.increment('repliesCount', {
          where: { id: comment.parentId }
        });
      }
    },
    afterDestroy: async (comment) => {
      // Decrement post comments count
      const Post = sequelize.models.Post;
      await Post.decrement('commentsCount', {
        where: { id: comment.postId }
      });
      
      // Decrement parent comment replies count
      if (comment.parentId) {
        await Comment.decrement('repliesCount', {
          where: { id: comment.parentId }
        });
      }
    }
  }
});

// Helper function
function extractMentions(content) {
  const mentionRegex = /@[\w\u00c0-\u024f\u1e00-\u1eff]+/gi;
  const mentions = content.match(mentionRegex);
  return mentions ? mentions.map(mention => mention.substring(1).toLowerCase()) : [];
}

// Instance methods
Comment.prototype.isReply = function() {
  return !!this.parentId;
};

Comment.prototype.canEdit = function(userId) {
  return this.userId === userId;
};

Comment.prototype.canDelete = function(userId) {
  return this.userId === userId;
};

// Class methods
Comment.findByPost = function(postId, options = {}) {
  const { page = 1, limit = 20, includeReplies = false } = options;
  const offset = (page - 1) * limit;
  
  const where = {
    postId,
    isActive: true
  };
  
  if (!includeReplies) {
    where.parentId = null;
  }
  
  return this.findAndCountAll({
    where,
    limit,
    offset,
    order: [['createdAt', 'DESC']],
    include: [
      {
        model: sequelize.models.User,
        as: 'author',
        attributes: ['id', 'username', 'firstName', 'lastName', 'avatarUrl']
      },
      {
        model: Comment,
        as: 'replies',
        where: { isActive: true },
        required: false,
        limit: 3,
        order: [['createdAt', 'ASC']],
        include: [{
          model: sequelize.models.User,
          as: 'author',
          attributes: ['id', 'username', 'firstName', 'lastName', 'avatarUrl']
        }]
      }
    ]
  });
};

Comment.findReplies = function(parentId, options = {}) {
  const { page = 1, limit = 10 } = options;
  const offset = (page - 1) * limit;
  
  return this.findAndCountAll({
    where: {
      parentId,
      isActive: true
    },
    limit,
    offset,
    order: [['createdAt', 'ASC']],
    include: [{
      model: sequelize.models.User,
      as: 'author',
      attributes: ['id', 'username', 'firstName', 'lastName', 'avatarUrl']
    }]
  });
};

module.exports = Comment;