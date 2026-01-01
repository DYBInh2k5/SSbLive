const express = require('express');
const { uploadMiddleware, handleUploadError, getFileUrl } = require('../middleware/upload');
const { auth } = require('../middleware/auth');
const { optimizeImage, generateThumbnail } = require('../config/cloudinary');

const router = express.Router();

// @route   POST /api/upload/avatar
// @desc    Upload user avatar
// @access  Private
router.post('/avatar', auth, uploadMiddleware.avatar, async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng chọn file ảnh'
      });
    }

    const avatarUrl = getFileUrl(req.file);
    const optimizedUrl = req.file.public_id ? optimizeImage(req.file.public_id) : avatarUrl;

    // Update user avatar in database
    await req.user.update({ avatarUrl: optimizedUrl });

    res.json({
      success: true,
      message: 'Upload avatar thành công',
      avatarUrl: optimizedUrl,
      file: {
        url: avatarUrl,
        publicId: req.file.public_id,
        size: req.file.size,
        format: req.file.format
      }
    });

  } catch (error) {
    console.error('Upload avatar error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server khi upload avatar'
    });
  }
});

// @route   POST /api/upload/cover
// @desc    Upload user cover photo
// @access  Private
router.post('/cover', auth, uploadMiddleware.cover, async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng chọn file ảnh'
      });
    }

    const coverUrl = getFileUrl(req.file);
    const optimizedUrl = req.file.public_id ? optimizeImage(req.file.public_id) : coverUrl;

    // Update user cover photo in database
    await req.user.update({ coverUrl: optimizedUrl });

    res.json({
      success: true,
      message: 'Upload ảnh bìa thành công',
      coverUrl: optimizedUrl,
      file: {
        url: coverUrl,
        publicId: req.file.public_id,
        size: req.file.size,
        format: req.file.format
      }
    });

  } catch (error) {
    console.error('Upload cover error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server khi upload ảnh bìa'
    });
  }
});

// @route   POST /api/upload/post-media
// @desc    Upload media for posts
// @access  Private
router.post('/post-media', auth, uploadMiddleware.postMedia, async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng chọn ít nhất một file'
      });
    }

    const uploadedFiles = req.files.map(file => {
      const fileUrl = getFileUrl(file);
      const optimizedUrl = file.public_id ? optimizeImage(file.public_id) : fileUrl;
      const thumbnail = file.public_id ? generateThumbnail(file.public_id) : null;

      return {
        url: optimizedUrl,
        originalUrl: fileUrl,
        thumbnail,
        publicId: file.public_id,
        size: file.size,
        format: file.format,
        type: file.mimetype.startsWith('video/') ? 'video' : 'image',
        filename: file.originalname
      };
    });

    res.json({
      success: true,
      message: `Upload thành công ${uploadedFiles.length} file`,
      files: uploadedFiles,
      count: uploadedFiles.length
    });

  } catch (error) {
    console.error('Upload post media error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server khi upload media'
    });
  }
});

// @route   POST /api/upload/story
// @desc    Upload media for story
// @access  Private
router.post('/story', auth, uploadMiddleware.storyMedia, async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng chọn file ảnh hoặc video'
      });
    }

    const fileUrl = getFileUrl(req.file);
    const optimizedUrl = req.file.public_id ? optimizeImage(req.file.public_id) : fileUrl;
    const thumbnail = req.file.public_id ? generateThumbnail(req.file.public_id) : null;

    const fileData = {
      url: optimizedUrl,
      originalUrl: fileUrl,
      thumbnail,
      publicId: req.file.public_id,
      size: req.file.size,
      format: req.file.format,
      type: req.file.mimetype.startsWith('video/') ? 'video' : 'image',
      filename: req.file.originalname
    };

    res.json({
      success: true,
      message: 'Upload story thành công',
      file: fileData
    });

  } catch (error) {
    console.error('Upload story error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server khi upload story'
    });
  }
});

// @route   DELETE /api/upload/:publicId
// @desc    Delete uploaded file
// @access  Private
router.delete('/:publicId', auth, async (req, res) => {
  try {
    const { publicId } = req.params;
    const { resourceType = 'image' } = req.query;

    if (!publicId) {
      return res.status(400).json({
        success: false,
        message: 'Public ID không hợp lệ'
      });
    }

    // Delete from Cloudinary
    const { deleteFile } = require('../config/cloudinary');
    await deleteFile(publicId, resourceType);

    res.json({
      success: true,
      message: 'Xóa file thành công'
    });

  } catch (error) {
    console.error('Delete file error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server khi xóa file'
    });
  }
});

// Error handling middleware
router.use(handleUploadError);

module.exports = router;