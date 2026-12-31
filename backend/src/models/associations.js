/**
 * Khai báo tất cả Sequelize associations ở một chỗ.
 * Require file này SAU KHI tất cả models đã được load.
 */

const User         = require('./User');
const Post         = require('./Post');
const Comment      = require('./Comment');
const Like         = require('./Like');
const Notification = require('./Notification');
const Follow       = require('./Follow');
const Conversation = require('./Conversation');
const Message      = require('./Message');

// ── Post ────────────────────────────────
Post.belongsTo(User, { foreignKey: 'userId', as: 'author' });
User.hasMany(Post,   { foreignKey: 'userId', as: 'posts'  });

// ── Comment ─────────────────────────────
Comment.belongsTo(Post,    { foreignKey: 'postId',   as: 'post'    });
Comment.belongsTo(User,    { foreignKey: 'userId',   as: 'author'  });
Comment.belongsTo(Comment, { foreignKey: 'parentId', as: 'parent'  });
Comment.hasMany(Comment,   { foreignKey: 'parentId', as: 'replies' });
Post.hasMany(Comment,      { foreignKey: 'postId',   as: 'comments'});
User.hasMany(Comment,      { foreignKey: 'userId',   as: 'comments'});

// ── Like ─────────────────────────────────
Like.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(Like,   { foreignKey: 'userId', as: 'likes'});

// ── Notification ─────────────────────────
Notification.belongsTo(User, { foreignKey: 'userId',     as: 'user'     });
Notification.belongsTo(User, { foreignKey: 'fromUserId', as: 'fromUser' });
User.hasMany(Notification,   { foreignKey: 'userId',     as: 'notifications' });

// ── Follow ────────────────────────────────
Follow.belongsTo(User, { foreignKey: 'followerId',  as: 'follower'  });
Follow.belongsTo(User, { foreignKey: 'followingId',  as: 'following'  });
User.hasMany(Follow,   { foreignKey: 'followerId',   as: 'followingRelations' });
User.hasMany(Follow,   { foreignKey: 'followingId',   as: 'followerRelations' });

// ── Conversation / Message ────────────────
Conversation.belongsTo(User, { foreignKey: 'user1Id', as: 'user1' });
Conversation.belongsTo(User, { foreignKey: 'user2Id', as: 'user2' });
Conversation.hasMany(Message, { foreignKey: 'conversationId', as: 'messages' });

Message.belongsTo(Conversation, { foreignKey: 'conversationId', as: 'conversation' });
Message.belongsTo(User,        { foreignKey: 'senderId',       as: 'sender'    });

module.exports = {};
