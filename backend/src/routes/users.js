const express = require('express');
const { body, validationResult, query } = require('express-validator');
const { Op } = require('sequelize');
const User = require('../models/User');
const { auth, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/users/search
// @desc    Search users
// @access  Public
router.get('/search', [
  query('q').isLength({ min: 1 }).withMessage('Query không được để trống'),
  query('page').optional().isInt({ min: 1 }).withMessage('Page phải là số nguyên dương'),
  query('limit').optional().isInt({ min: 1, max: 50 }).withMessage('Limit phải từ 1-50')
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

    const { q: query, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const result = await User.searchUsers(query, parseInt(limit), offset);

    res.json({
      success: true,
      users: result.rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: result.count,
        pages: Math.ceil(result.count / limit)
      }
    });

  } catch (error) {
    console.error('Search users error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// @route   GET /api/users/suggested
// @desc    Get suggested users
// @access  Private
router.get('/suggested', auth, async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    // Simple suggestion: get random active users excluding current user
    const users = await User.findAll({
      where: {
        id: { [Op.ne]: req.userId },
        isActive: true,
        isBanned: false
      },
      attributes: { exclude: ['password', 'email', 'phoneNumber'] },
      limit: parseInt(limit),
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      users
    });

  } catch (error) {
    console.error('Get suggested users error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// @route   GET /api/users/:id
// @desc    Get user profile
// @access  Public
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id, {
      attributes: { exclude: ['password'] }
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy người dùng'
      });
    }

    // Check if viewer can see this profile
    let profile;
    if (req.userId && user.canViewProfile(req.userId)) {
      profile = user.toJSON();
    } else {
      profile = user.getPublicProfile();
    }

    res.json({
      success: true,
      user: profile
    });

  } catch (error) {
    console.error('Get user profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', auth, [
  body('firstName').optional().isLength({ min: 1, max: 50 }).withMessage('Họ phải từ 1-50 ký tự'),
  body('lastName').optional().isLength({ min: 1, max: 50 }).withMessage('Tên phải từ 1-50 ký tự'),
  body('bio').optional().isLength({ max: 500 }).withMessage('Bio không được quá 500 ký tự'),
  body('location').optional().isLength({ max: 100 }).withMessage('Địa điểm không được quá 100 ký tự'),
  body('website').optional().isURL().withMessage('Website phải là URL hợp lệ'),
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

    const allowedFields = ['firstName', 'lastName', 'bio', 'location', 'website', 'birthDate', 'gender'];
    const updateData = {};

    // Only include allowed fields that are present in request
    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    const user = await User.findByPk(req.userId);
    await user.update(updateData);

    // Return updated user without password
    const updatedUser = user.toJSON();
    delete updatedUser.password;

    res.json({
      success: true,
      message: 'Cập nhật profile thành công',
      user: updatedUser
    });

  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// @route   POST /api/users/:id/follow
// @desc    Follow user
// @access  Private
router.post('/:id/follow', auth, async (req, res) => {
  try {
    const { id } = req.params;

    if (id == req.userId) {
      return res.status(400).json({
        success: false,
        message: 'Không thể follow chính mình'
      });
    }

    const targetUser = await User.findByPk(id);
    if (!targetUser) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy người dùng'
      });
    }

    // TODO: Implement follow logic with Follow model
    // For now, just return success
    res.json({
      success: true,
      message: 'Follow thành công',
      isFollowing: true,
      followersCount: targetUser.followersCount + 1
    });

  } catch (error) {
    console.error('Follow user error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// @route   DELETE /api/users/:id/unfollow
// @desc    Unfollow user
// @access  Private
router.delete('/:id/unfollow', auth, async (req, res) => {
  try {
    const { id } = req.params;

    if (id == req.userId) {
      return res.status(400).json({
        success: false,
        message: 'Không thể unfollow chính mình'
      });
    }

    const targetUser = await User.findByPk(id);
    if (!targetUser) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy người dùng'
      });
    }

    // TODO: Implement unfollow logic with Follow model
    // For now, just return success
    res.json({
      success: true,
      message: 'Unfollow thành công',
      isFollowing: false,
      followersCount: Math.max(0, targetUser.followersCount - 1)
    });

  } catch (error) {
    console.error('Unfollow user error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

module.exports = router;