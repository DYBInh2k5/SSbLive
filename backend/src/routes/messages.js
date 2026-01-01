const express = require('express');
const { body, validationResult } = require('express-validator');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Mock data for development
let mockConversations = [];
let mockMessages = [];

// @route   GET /api/messages/conversations
// @desc    Get user conversations
// @access  Private
router.get('/conversations', auth, async (req, res) => {
  try {
    // Filter conversations for current user
    const userConversations = mockConversations.filter(conv => 
      conv.participants.includes(req.userId)
    );

    res.json({
      success: true,
      conversations: userConversations
    });

  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// @route   GET /api/messages/conversations/:id
// @desc    Get messages in conversation
// @access  Private
router.get('/conversations/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { page = 1, limit = 50 } = req.query;

    // Check if user is participant in conversation
    const conversation = mockConversations.find(conv => 
      conv.id == id && conv.participants.includes(req.userId)
    );

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy cuộc trò chuyện'
      });
    }

    // Get messages for this conversation
    const conversationMessages = mockMessages
      .filter(msg => msg.conversationId == id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, parseInt(limit));

    res.json({
      success: true,
      messages: conversationMessages.reverse(), // Reverse to show oldest first
      conversation
    });

  } catch (error) {
    console.error('Get conversation messages error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// @route   POST /api/messages/send
// @desc    Send message
// @access  Private
router.post('/send', auth, [
  body('recipientId').isInt().withMessage('ID người nhận không hợp lệ'),
  body('content').isLength({ min: 1, max: 1000 }).withMessage('Nội dung tin nhắn phải từ 1-1000 ký tự')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Dữ liệu không hợp lệ',
        errors: errors.array()
      });
    }

    const { recipientId, content, messageType = 'text' } = req.body;

    if (recipientId == req.userId) {
      return res.status(400).json({
        success: false,
        message: 'Không thể gửi tin nhắn cho chính mình'
      });
    }

    // Find or create conversation
    let conversation = mockConversations.find(conv => 
      conv.participants.includes(req.userId) && 
      conv.participants.includes(parseInt(recipientId)) &&
      conv.participants.length === 2
    );

    if (!conversation) {
      conversation = {
        id: mockConversations.length + 1,
        participants: [req.userId, parseInt(recipientId)],
        lastMessage: null,
        lastMessageAt: new Date().toISOString(),
        createdAt: new Date().toISOString()
      };
      mockConversations.push(conversation);
    }

    // Create message
    const message = {
      id: mockMessages.length + 1,
      conversationId: conversation.id,
      senderId: req.userId,
      recipientId: parseInt(recipientId),
      content,
      messageType,
      isRead: false,
      createdAt: new Date().toISOString(),
      sender: {
        id: req.user.id,
        username: req.user.username,
        firstName: req.user.firstName,
        lastName: req.user.lastName,
        avatarUrl: req.user.avatarUrl
      }
    };

    mockMessages.push(message);

    // Update conversation
    conversation.lastMessage = content;
    conversation.lastMessageAt = message.createdAt;

    res.status(201).json({
      success: true,
      message: 'Gửi tin nhắn thành công',
      data: message
    });

  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// @route   PUT /api/messages/:id/read
// @desc    Mark message as read
// @access  Private
router.put('/:id/read', auth, async (req, res) => {
  try {
    const { id } = req.params;
    
    const messageIndex = mockMessages.findIndex(msg => 
      msg.id == id && msg.recipientId === req.userId
    );

    if (messageIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy tin nhắn'
      });
    }

    mockMessages[messageIndex].isRead = true;

    res.json({
      success: true,
      message: 'Đã đánh dấu tin nhắn là đã đọc'
    });

  } catch (error) {
    console.error('Mark message as read error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

module.exports = router;