const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  username: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
    validate: {
      len: [3, 50],
      isAlphanumeric: true
    }
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  firstName: {
    type: DataTypes.STRING(50),
    allowNull: false,
    validate: {
      len: [1, 50]
    }
  },
  lastName: {
    type: DataTypes.STRING(50),
    allowNull: false,
    validate: {
      len: [1, 50]
    }
  },
  bio: {
    type: DataTypes.TEXT,
    allowNull: true,
    validate: {
      len: [0, 500]
    }
  },
  avatarUrl: {
    type: DataTypes.STRING(255),
    allowNull: true,
    validate: {
      isUrl: true
    }
  },
  coverUrl: {
    type: DataTypes.STRING(255),
    allowNull: true,
    validate: {
      isUrl: true
    }
  },
  isVerified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  isPrivate: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  isOnline: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  lastSeenAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  lastLoginAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  birthDate: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
  gender: {
    type: DataTypes.ENUM('male', 'female', 'other'),
    allowNull: true
  },
  location: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  website: {
    type: DataTypes.STRING(255),
    allowNull: true,
    validate: {
      isUrl: true
    }
  },
  phoneNumber: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  // Privacy settings
  privacySettings: {
    type: DataTypes.JSON,
    defaultValue: {
      profileVisibility: 'public', // public, friends, private
      postVisibility: 'public',
      friendListVisibility: 'friends',
      emailVisibility: 'private',
      phoneVisibility: 'private',
      allowFriendRequests: true,
      allowMessages: 'everyone', // everyone, friends, none
      showOnlineStatus: true
    }
  },
  // Notification settings
  notificationSettings: {
    type: DataTypes.JSON,
    defaultValue: {
      emailNotifications: true,
      pushNotifications: true,
      likes: true,
      comments: true,
      shares: true,
      friendRequests: true,
      messages: true,
      mentions: true,
      groupInvites: true
    }
  },
  // Statistics
  postsCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  followersCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  followingCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  friendsCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  // Account status
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  isBanned: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  bannedUntil: {
    type: DataTypes.DATE,
    allowNull: true
  },
  banReason: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'users',
  timestamps: true,
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  indexes: [
    {
      fields: ['email']
    },
    {
      fields: ['username']
    },
    {
      fields: ['isActive', 'isBanned']
    },
    {
      fields: ['createdAt']
    }
  ],
  hooks: {
    beforeCreate: (user) => {
      // Set default avatar if not provided
      if (!user.avatarUrl) {
        user.avatarUrl = `https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}&background=E91E63&color=fff&size=200`;
      }
    },
    beforeUpdate: (user) => {
      // Update lastSeenAt when user comes online
      if (user.changed('isOnline') && user.isOnline) {
        user.lastSeenAt = new Date();
      }
    }
  }
});

// Instance methods
User.prototype.getFullName = function() {
  return `${this.firstName} ${this.lastName}`;
};

User.prototype.getPublicProfile = function() {
  const profile = this.toJSON();
  delete profile.password;
  delete profile.email;
  delete profile.phoneNumber;
  delete profile.privacySettings;
  delete profile.notificationSettings;
  return profile;
};

User.prototype.canViewProfile = function(viewerId) {
  if (this.id === viewerId) return true;
  if (this.privacySettings.profileVisibility === 'public') return true;
  if (this.privacySettings.profileVisibility === 'private') return false;
  // TODO: Check if viewer is friend
  return false;
};

// Class methods
User.findByEmailOrUsername = function(identifier) {
  return this.findOne({
    where: {
      [sequelize.Sequelize.Op.or]: [
        { email: identifier },
        { username: identifier }
      ]
    }
  });
};

User.searchUsers = function(query, limit = 10, offset = 0) {
  return this.findAndCountAll({
    where: {
      [sequelize.Sequelize.Op.and]: [
        {
          [sequelize.Sequelize.Op.or]: [
            { firstName: { [sequelize.Sequelize.Op.iLike]: `%${query}%` } },
            { lastName: { [sequelize.Sequelize.Op.iLike]: `%${query}%` } },
            { username: { [sequelize.Sequelize.Op.iLike]: `%${query}%` } }
          ]
        },
        { isActive: true },
        { isBanned: false }
      ]
    },
    attributes: { exclude: ['password', 'email', 'phoneNumber'] },
    limit,
    offset,
    order: [['createdAt', 'DESC']]
  });
};

module.exports = User;