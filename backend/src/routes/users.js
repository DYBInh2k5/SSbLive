const express = require('express');
const { body, validationResult, query } = require('express-validator');
const { Op } = require('sequelize');
const User = require('../models/User');
const Follow = require('../models/Follow');
const Post = require('../models/Post');
const NotificationService = require('../services/notificationService');
const { auth, optionalAuth } = require('../middleware/auth');

const router = express.Router();

const USER_ATTRS = ['id', 'username', 'firstName', 'lastName', 'avatarUrl', 'isVerified', 'bio', 'location', 'createdAt', 'postsCount', 'followersCount', 'followingCount'];

// @route   GET /api/users/search
router.get('/search', [
  query('q').isLength({ min: 1 }).withMessage('Query không được để trống'),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 }),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Dữ liệu không hợp lệ', errors: errors.array() });
    }

    const { q: searchTerm, page = 1, limit = 10 } = req.query;
    const result = await User.searchUsers(searchTerm, parseInt(limit), (parseInt(page) - 1) * parseInt(limit));

    res.json({
      success: true,
      users: result.rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: result.count,
        pages: Math.ceil(result.count / limit),
      },
    });
  } catch (error) {
    console.error('Search users error:', error);
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
});

// @route   GET /api/users/suggested
router.get('/suggested', auth, async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    // Users chưa được follow + không phải mình, ưu tiên nhiều follower nhất
    const followingIds = (await Follow.findAll({
      where: { followerId: req.userId },
      attributes: ['followingId'],
    })).map((f) => f.followingId);

    const where = {
      id: { [Op.notIn]: [req.userId, ...followingIds] },
      isActive: true,
      isBanned: false,
    };

    const users = await User.findAll({
      where,
      attributes: USER_ATTRS,
      limit: parseInt(limit),
      order: [['followersCount', 'DESC'], ['createdAt', 'DESC']],
    });

    res.json({ success: true, users });
  } catch (error) {
    console.error('Get suggested users error:', error);
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
});

// @route   GET /api/users/:id — phải đứng sau /search và /suggested
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id, { attributes: { exclude: ['password'] } });
    if (!user) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy người dùng' });
    }

    const profile = user.toJSON();

    // isFollowing cho viewer đăng nhập
    if (req.userId && req.userId !== user.id) {
      profile.isFollowing = !!(await Follow.findOne({
        where: { followerId: req.userId, followingId: user.id },
      }));
    } else {
      profile.isFollowing = false;
    }

    res.json({ success: true, user: profile });
  } catch (error) {
    console.error('Get user profile error:', error);
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
});

// @route   PUT /api/users/profile
router.put('/profile', auth, [
  body('firstName').optional().isLength({ min: 1, max: 50 }),
  body('lastName').optional().isLength({ min: 1, max: 50 }),
  body('bio').optional().isLength({ max: 500 }),
  body('location').optional().isLength({ max: 100 }),
  body('website').optional().isURL(),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Dữ liệu không hợp lệ', errors: errors.array() });
    }

    const allowedFields = ['firstName', 'lastName', 'bio', 'location', 'website', 'birthDate', 'gender'];
    const updateData = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) updateData[field] = req.body[field];
    });

    const user = await User.findByPk(req.userId);
    await user.update(updateData);

    const updatedUser = user.toJSON();
    delete updatedUser.password;

    res.json({ success: true, message: 'Cập nhật profile thành công', user: updatedUser });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
});

// @route   POST /api/users/:id/follow
router.post('/:id/follow', auth, async (req, res) => {
  try {
    const { id } = req.params;

    if (parseInt(id) === req.userId) {
      return res.status(400).json({ success: false, message: 'Không thể follow chính mình' });
    }

    const target = await User.findByPk(id);
    if (!target) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy người dùng' });
    }

    const existing = await Follow.findOne({ where: { followerId: req.userId, followingId: target.id } });
    if (!existing) {
      await Follow.create({ followerId: req.userId, followingId: target.id });
      await User.increment('followersCount', { where: { id: target.id } });
      await User.increment('followingCount', { where: { id: req.userId } });

      const fromUser = await User.findByPk(req.userId, { attributes: USER_ATTRS });
      NotificationService.createFollowNotification(target.id, fromUser).catch((e) =>
        console.error('Follow notification error:', e.message)
      );
    }

    await target.reload({ attributes: ['followersCount'] });

    res.json({
      success: true,
      message: 'Follow thành công',
      isFollowing: true,
      followersCount: target.followersCount,
    });
  } catch (error) {
    console.error('Follow user error:', error);
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
});

// @route   DELETE /api/users/:id/unfollow
router.delete('/:id/unfollow', auth, async (req, res) => {
  try {
    const { id } = req.params;

    if (parseInt(id) === req.userId) {
      return res.status(400).json({ success: false, message: 'Không thể unfollow chính mình' });
    }

    const target = await User.findByPk(id);
    if (!target) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy người dùng' });
    }

    const existing = await Follow.findOne({ where: { followerId: req.userId, followingId: target.id } });
    if (existing) {
      await existing.destroy();
      await User.decrement('followersCount', { where: { id: target.id } });
      await User.decrement('followingCount', { where: { id: req.userId } });
    }

    await target.reload({ attributes: ['followersCount'] });

    res.json({
      success: true,
      message: 'Unfollow thành công',
      isFollowing: false,
      followersCount: Math.max(0, target.followersCount),
    });
  } catch (error) {
    console.error('Unfollow user error:', error);
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
});

// @route   GET /api/users/:id/followers
router.get('/:id/followers', async (req, res) => {
  try {
    const { id } = req.params;
    const follows = await Follow.findAll({
      where: { followingId: id },
      include: [{ model: User, as: 'follower', attributes: USER_ATTRS }],
      limit: 50,
    });
    res.json({ success: true, users: follows.map((f) => f.follower) });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
});

// @route   GET /api/users/:id/following
router.get('/:id/following', async (req, res) => {
  try {
    const { id } = req.params;
    const follows = await Follow.findAll({
      where: { followerId: id },
      include: [{ model: User, as: 'following', attributes: USER_ATTRS }],
      limit: 50,
    });
    res.json({ success: true, users: follows.map((f) => f.following) });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
});

module.exports = router;
