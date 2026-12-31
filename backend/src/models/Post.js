const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Post = sequelize.define('Post', {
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
  content: {
    type: DataTypes.TEXT,
    allowNull: true,
    validate: {
      len: [0, 5000]
    }
  },
  mediaUrls: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: []
  },
  postType: {
    type: DataTypes.ENUM('text', 'image', 'video', 'mixed', 'story'),
    defaultValue: 'text'
  },
  privacy: {
    type: DataTypes.ENUM('public', 'friends', 'private'),
    defaultValue: 'public'
  },
  location: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  taggedUsers: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: []
  },
  // Engagement metrics
  likesCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  commentsCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  sharesCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  viewsCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  // Story specific fields
  isStory: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  storyExpiresAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  // Status fields
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  isReported: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  reportCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  // SEO and discovery
  hashtags: {
    type: DataTypes.JSONB,
    allowNull: true,
    defaultValue: []
  },
  mentions: {
    type: DataTypes.JSONB,
    allowNull: true,
    defaultValue: []
  },
  // Scheduling
  scheduledAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  publishedAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'posts',
  timestamps: true,
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  indexes: [
    {
      fields: ['userId']
    },
    {
      fields: ['postType']
    },
    {
      fields: ['privacy']
    },
    {
      fields: ['isActive']
    },
    {
      fields: ['isStory', 'storyExpiresAt']
    },
    {
      fields: ['createdAt']
    },
    {
      fields: ['publishedAt']
    },
    {
      fields: ['likesCount']
    }
    // GIN index on hashtags tạo thủ công sau khi migrate nếu cần
  ],
  hooks: {
    beforeCreate: (post) => {
      // Set publishedAt if not scheduled
      if (!post.scheduledAt) {
        post.publishedAt = new Date();
      }
      
      // Set story expiration (24 hours)
      if (post.isStory) {
        post.storyExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
      }
      
      // Extract hashtags and mentions from content
      if (post.content) {
        post.hashtags = extractHashtags(post.content);
        post.mentions = extractMentions(post.content);
      }
    },
    beforeUpdate: (post) => {
      // Update hashtags and mentions if content changed
      if (post.changed('content') && post.content) {
        post.hashtags = extractHashtags(post.content);
        post.mentions = extractMentions(post.content);
      }
    }
  }
});

// Helper functions
function extractHashtags(content) {
  const hashtagRegex = /#[\w\u00c0-\u024f\u1e00-\u1eff]+/gi;
  const hashtags = content.match(hashtagRegex);
  return hashtags ? hashtags.map(tag => tag.toLowerCase()) : [];
}

function extractMentions(content) {
  const mentionRegex = /@[\w\u00c0-\u024f\u1e00-\u1eff]+/gi;
  const mentions = content.match(mentionRegex);
  return mentions ? mentions.map(mention => mention.substring(1).toLowerCase()) : [];
}

// Instance methods
Post.prototype.isExpired = function() {
  if (this.isStory && this.storyExpiresAt) {
    return new Date() > this.storyExpiresAt;
  }
  return false;
};

Post.prototype.canView = function(viewerId) {
  if (!this.isActive) return false;
  if (this.isStory && this.isExpired()) return false;
  
  if (this.privacy === 'public') return true;
  if (this.privacy === 'private' && this.userId !== viewerId) return false;
  
  // TODO: Check if viewer is friend for 'friends' privacy
  return true;
};

Post.prototype.incrementViews = async function() {
  await this.increment('viewsCount');
};

Post.prototype.getMediaByType = function() {
  if (!this.mediaUrls || this.mediaUrls.length === 0) return { images: [], videos: [] };
  
  const images = this.mediaUrls.filter(media => media.type === 'image');
  const videos = this.mediaUrls.filter(media => media.type === 'video');
  
  return { images, videos };
};

// Class methods
Post.findActiveStories = function(userId = null) {
  const where = {
    isStory: true,
    isActive: true,
    storyExpiresAt: {
      [sequelize.Sequelize.Op.gt]: new Date()
    }
  };
  
  if (userId) {
    where.userId = userId;
  }
  
  return this.findAll({
    where,
    order: [['createdAt', 'DESC']],
    include: [{
      model: sequelize.models.User,
      as: 'author',
      attributes: ['id', 'username', 'firstName', 'lastName', 'avatarUrl']
    }]
  });
};

Post.findByHashtag = function(hashtag, limit = 20, offset = 0) {
  return this.findAndCountAll({
    where: {
      hashtags: {
        [sequelize.Sequelize.Op.contains]: [hashtag.toLowerCase()]
      },
      isActive: true,
      privacy: 'public'
    },
    limit,
    offset,
    order: [['createdAt', 'DESC']],
    include: [{
      model: sequelize.models.User,
      as: 'author',
      attributes: ['id', 'username', 'firstName', 'lastName', 'avatarUrl']
    }]
  });
};

Post.getTrendingHashtags = async function(limit = 10) {
  const posts = await this.findAll({
    where: {
      isActive: true,
      createdAt: {
        [sequelize.Sequelize.Op.gte]: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // Last 7 days
      }
    },
    attributes: ['hashtags']
  });
  
  const hashtagCount = {};
  posts.forEach(post => {
    if (post.hashtags) {
      post.hashtags.forEach(hashtag => {
        hashtagCount[hashtag] = (hashtagCount[hashtag] || 0) + 1;
      });
    }
  });
  
  return Object.entries(hashtagCount)
    .sort(([,a], [,b]) => b - a)
    .slice(0, limit)
    .map(([hashtag, count]) => ({ hashtag, count }));
};

module.exports = Post;