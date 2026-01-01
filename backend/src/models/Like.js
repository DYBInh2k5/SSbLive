const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Like = sequelize.define('Like', {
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
  targetType: {
    type: DataTypes.ENUM('post', 'comment'),
    allowNull: false
  },
  targetId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  reactionType: {
    type: DataTypes.ENUM('like', 'love', 'haha', 'wow', 'sad', 'angry'),
    defaultValue: 'like'
  }
}, {
  tableName: 'likes',
  timestamps: true,
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  indexes: [
    {
      fields: ['userId', 'targetType', 'targetId'],
      unique: true
    },
    {
      fields: ['targetType', 'targetId']
    },
    {
      fields: ['userId']
    },
    {
      fields: ['reactionType']
    }
  ],
  hooks: {
    afterCreate: async (like) => {
      // Increment likes count on target
      if (like.targetType === 'post') {
        const Post = sequelize.models.Post;
        await Post.increment('likesCount', {
          where: { id: like.targetId }
        });
      } else if (like.targetType === 'comment') {
        const Comment = sequelize.models.Comment;
        await Comment.increment('likesCount', {
          where: { id: like.targetId }
        });
      }
    },
    afterDestroy: async (like) => {
      // Decrement likes count on target
      if (like.targetType === 'post') {
        const Post = sequelize.models.Post;
        await Post.decrement('likesCount', {
          where: { id: like.targetId }
        });
      } else if (like.targetType === 'comment') {
        const Comment = sequelize.models.Comment;
        await Comment.decrement('likesCount', {
          where: { id: like.targetId }
        });
      }
    }
  }
});

// Class methods
Like.toggleLike = async function(userId, targetType, targetId, reactionType = 'like') {
  const existingLike = await this.findOne({
    where: { userId, targetType, targetId }
  });

  if (existingLike) {
    if (existingLike.reactionType === reactionType) {
      // Remove like if same reaction
      await existingLike.destroy();
      return { isLiked: false, reactionType: null };
    } else {
      // Update reaction type
      await existingLike.update({ reactionType });
      return { isLiked: true, reactionType };
    }
  } else {
    // Create new like
    await this.create({ userId, targetType, targetId, reactionType });
    return { isLiked: true, reactionType };
  }
};

Like.getUserLike = function(userId, targetType, targetId) {
  return this.findOne({
    where: { userId, targetType, targetId }
  });
};

Like.getReactionCounts = async function(targetType, targetId) {
  const reactions = await this.findAll({
    where: { targetType, targetId },
    attributes: [
      'reactionType',
      [sequelize.fn('COUNT', sequelize.col('id')), 'count']
    ],
    group: ['reactionType']
  });

  const counts = {};
  reactions.forEach(reaction => {
    counts[reaction.reactionType] = parseInt(reaction.dataValues.count);
  });

  return counts;
};

Like.getLikers = function(targetType, targetId, options = {}) {
  const { page = 1, limit = 20, reactionType = null } = options;
  const offset = (page - 1) * limit;
  
  const where = { targetType, targetId };
  if (reactionType) {
    where.reactionType = reactionType;
  }

  return this.findAndCountAll({
    where,
    limit,
    offset,
    order: [['createdAt', 'DESC']],
    include: [{
      model: sequelize.models.User,
      as: 'user',
      attributes: ['id', 'username', 'firstName', 'lastName', 'avatarUrl']
    }]
  });
};

module.exports = Like;