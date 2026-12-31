const express = require('express');
const { body, validationResult } = require('express-validator');
const { Op } = require('sequelize');
const { auth } = require('../middleware/auth');
const User = require('../models/User');
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

const router = express.Router();

const USER_ATTRS = ['id', 'username', 'firstName', 'lastName', 'avatarUrl', 'isOnline', 'lastSeenAt'];

/**
 * Tìm hoặc tạo conversation giữa 2 user.
 * user1Id luôn là id nhỏ hơn để tránh trùng cặp.
 */
const findOrCreateConversation = async (aId, bId) => {
  const user1Id = Math.min(aId, bId);
  const user2Id = Math.max(aId, bId);

  const [conversation] = await Conversation.findOrCreate({
    where: { user1Id, user2Id },
    defaults: { user1Id, user2Id },
  });

  return conversation;
};

/**
 * Định dạng conversation cho client: participants + partner info.
 */
const formatConversation = (conv, currentUserId) => {
  const partnerId = conv.user1Id === currentUserId ? conv.user2Id : conv.user1Id;
  const partner = conv.user1Id === currentUserId ? conv.user2 : conv.user1;

  return {
    id: conv.id,
    participants: [conv.user1Id, conv.user2Id],
    partner: partner
      ? {
          id: partnerId,
          username: partner.username,
          firstName: partner.firstName,
          lastName: partner.lastName,
          avatarUrl: partner.avatarUrl,
          isOnline: partner.isOnline,
        }
      : { id: partnerId },
    lastMessage: conv.lastMessage,
    lastSenderId: conv.lastSenderId,
    lastMessageAt: conv.lastMessageAt,
    createdAt: conv.createdAt,
  };
};

// ── GET /api/messages/conversations ───────────────────────────────────────────
router.get('/conversations', auth, async (req, res) => {
  try {
    const conversations = await Conversation.findAll({
      where: {
        [Op.or]: [{ user1Id: req.userId }, { user2Id: req.userId }],
      },
      include: [
        { model: User, as: 'user1', attributes: USER_ATTRS },
        { model: User, as: 'user2', attributes: USER_ATTRS },
      ],
      order: [['lastMessageAt', 'DESC']],
      limit: 50,
    });

    res.json({
      success: true,
      conversations: conversations.map((c) => formatConversation(c, req.userId)),
    });
  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
});

// ── GET /api/messages/conversations/:id ───────────────────────────────────────
router.get('/conversations/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { limit = 50 } = req.query;

    const conversation = await Conversation.findOne({
      where: {
        id,
        [Op.or]: [{ user1Id: req.userId }, { user2Id: req.userId }],
      },
      include: [
        { model: User, as: 'user1', attributes: USER_ATTRS },
        { model: User, as: 'user2', attributes: USER_ATTRS },
      ],
    });

    if (!conversation) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy cuộc trò chuyện' });
    }

    const messages = await Message.findAll({
      where: { conversationId: conversation.id },
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      include: [{ model: User, as: 'sender', attributes: USER_ATTRS }],
    });

    // Đánh dấu các tin nhắn gửi tới mình là đã đọc
    await Message.update(
      { isRead: true },
      { where: { conversationId: conversation.id, recipientId: req.userId, isRead: false } }
    );

    res.json({
      success: true,
      conversation: formatConversation(conversation, req.userId),
      messages: messages.reverse().map((m) => ({ ...m.toJSON(), sender: m.sender })),
    });
  } catch (error) {
    console.error('Get conversation error:', error);
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
});

// ── POST /api/messages/send ───────────────────────────────────────────────────
router.post('/send', auth, [
  body('recipientId').isInt().withMessage('ID người nhận không hợp lệ'),
  body('content').isLength({ min: 1, max: 2000 }).withMessage('Nội dung tin nhắn phải từ 1-2000 ký tự'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Dữ liệu không hợp lệ', errors: errors.array() });
    }

    const { recipientId, content, messageType = 'text' } = req.body;

    if (parseInt(recipientId) === req.userId) {
      return res.status(400).json({ success: false, message: 'Không thể gửi tin nhắn cho chính mình' });
    }

    const recipient = await User.findByPk(recipientId);
    if (!recipient) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy người nhận' });
    }

    const conversation = await findOrCreateConversation(req.userId, parseInt(recipientId));

    const message = await Message.create({
      conversationId: conversation.id,
      senderId: req.userId,
      recipientId: parseInt(recipientId),
      content,
      messageType,
    });

    await conversation.update({
      lastMessage: content.slice(0, 500),
      lastSenderId: req.userId,
      lastMessageAt: new Date(),
    });

    const sender = await User.findByPk(req.userId, { attributes: USER_ATTRS });

    res.status(201).json({
      success: true,
      message: 'Gửi tin nhắn thành công',
      data: {
        ...message.toJSON(),
        conversationId: conversation.id,
        sender: sender.toJSON(),
      },
    });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
});

// ── PUT /api/messages/:id/read ────────────────────────────────────────────────
router.put('/:id/read', auth, async (req, res) => {
  try {
    const { id } = req.params;

    const [updated] = await Message.update(
      { isRead: true },
      { where: { id, recipientId: req.userId } }
    );

    if (updated === 0) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy tin nhắn' });
    }

    res.json({ success: true, message: 'Đã đánh dấu tin nhắn là đã đọc' });
  } catch (error) {
    console.error('Mark read error:', error);
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
});

// ── GET /api/messages/unread-count ────────────────────────────────────────────
router.get('/unread-count', auth, async (req, res) => {
  try {
    const count = await Message.count({
      where: { recipientId: req.userId, isRead: false },
    });
    res.json({ success: true, count });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
});

module.exports = router;
