const express = require('express');
const { query, validationResult } = require('express-validator');
const { auth } = require('../middleware/auth');
const Notification = require('../models/Notification');
const { io } = require('../../server');

const router = express.Router();

// @route   GET /api/notifications
// @desc    Get user notifications
// @access  Private
router.get('/', auth, [
  query('page').optional().isInt({ min: 1 }).withMessage('Page phải là số nguyên dương'),
  query('limit').optional().isInt({ min: 1, max: 50 }).withMessage('Limit phải từ 1-50'),
  query('unreadOnly').optional().isBoolean().withMessage('UnreadOnly phải là boolean'),
  query('type').optional().isIn(['like', 'comment', 'share', 'follow', 'friend_request', 'friend_accept', 'mention', 'group_invite', 'event_invite', 'system']).withMessage('Type không hợp lệ')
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

    const { page = 1, limit = 20, unreadOnly = false, type } = req.query;

    const result = await Notification.getUserNotifications(req.userId, {
      page: parseInt(page),
      limit: parseInt(limit),
      unreadOnly: unreadOnly === 'true',
      type
    });

    res.json({
      success: true,
      notifications: result.rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: result.count,
        pages: Math.ceil(result.count / limit)
      }
    });

  } catch (error) {
    console.error('Get notifications error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// @route   GET /api/notifications/unread-count
// @desc    Get unread notifications count
// @access  Private
router.get('/unread-count', auth, async (req, res) => {
  try {
    const count = await Notification.getUnreadCount(req.userId);

    res.json({
      success: true,
      count
    });

  } catch (error) {
    console.error('Get unread count error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// @route   PUT /api/notifications/:id/read
// @desc    Mark notification as read
// @access  Private
router.put('/:id/read', auth, async (req, res) => {
  try {
    const { id } = req.params;

    const notification = await Notification.findOne({
      where: {
        id,
        userId: req.userId
      }
    });

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy thông báo'
      });
    }

    await notification.markAsRead();

    // Emit real-time update
    io.to(`user_${req.userId}`).emit('notification_read', {
      notificationId: id
    });

    res.json({
      success: true,
      message: 'Đã đánh dấu thông báo là đã đọc'
    });

  } catch (error) {
    console.error('Mark notification as read error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// @route   PUT /api/notifications/read-all
// @desc    Mark all notifications as read
// @access  Private
router.put('/read-all', auth, [
  query('type').optional().isIn(['like', 'comment', 'share', 'follow', 'friend_request', 'friend_accept', 'mention', 'group_invite', 'event_invite', 'system']).withMessage('Type không hợp lệ')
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

    const { type } = req.query;

    await Notification.markAllAsRead(req.userId, type);

    // Emit real-time update
    io.to(`user_${req.userId}`).emit('notifications_read_all', {
      type
    });

    res.json({
      success: true,
      message: 'Đã đánh dấu tất cả thông báo là đã đọc'
    });

  } catch (error) {
    console.error('Mark all notifications as read error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// @route   DELETE /api/notifications/:id
// @desc    Delete notification
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;

    const notification = await Notification.findOne({
      where: {
        id,
        userId: req.userId
      }
    });

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy thông báo'
      });
    }

    await notification.destroy();

    // Emit real-time update
    io.to(`user_${req.userId}`).emit('notification_deleted', {
      notificationId: id
    });

    res.json({
      success: true,
      message: 'Xóa thông báo thành công'
    });

  } catch (error) {
    console.error('Delete notification error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// @route   DELETE /api/notifications
// @desc    Delete all notifications
// @access  Private
router.delete('/', auth, [
  query('type').optional().isIn(['like', 'comment', 'share', 'follow', 'friend_request', 'friend_accept', 'mention', 'group_invite', 'event_invite', 'system']).withMessage('Type không hợp lệ')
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

    const { type } = req.query;
    const where = { userId: req.userId };
    
    if (type) {
      where.type = type;
    }

    await Notification.destroy({ where });

    // Emit real-time update
    io.to(`user_${req.userId}`).emit('notifications_cleared', {
      type
    });

    res.json({
      success: true,
      message: 'Xóa tất cả thông báo thành công'
    });

  } catch (error) {
    console.error('Delete all notifications error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

module.exports = router;