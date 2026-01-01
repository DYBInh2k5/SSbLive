const cloudinary = require('cloudinary').v2;

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true
});

// Helper functions
const uploadImage = async (filePath, options = {}) => {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder: 'ssblive/images',
      transformation: [
        { width: 1200, height: 1200, crop: 'limit', quality: 'auto' }
      ],
      ...options
    });
    return result;
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw error;
  }
};

const uploadVideo = async (filePath, options = {}) => {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder: 'ssblive/videos',
      resource_type: 'video',
      transformation: [
        { width: 1280, height: 720, crop: 'limit', quality: 'auto' }
      ],
      ...options
    });
    return result;
  } catch (error) {
    console.error('Cloudinary video upload error:', error);
    throw error;
  }
};

const deleteFile = async (publicId, resourceType = 'image') => {
  try {
    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType
    });
    return result;
  } catch (error) {
    console.error('Cloudinary delete error:', error);
    throw error;
  }
};

const generateThumbnail = (publicId, options = {}) => {
  return cloudinary.url(publicId, {
    width: 300,
    height: 300,
    crop: 'fill',
    quality: 'auto',
    format: 'jpg',
    ...options
  });
};

const optimizeImage = (publicId, options = {}) => {
  return cloudinary.url(publicId, {
    fetch_format: 'auto',
    quality: 'auto',
    ...options
  });
};

module.exports = {
  cloudinary,
  uploadImage,
  uploadVideo,
  deleteFile,
  generateThumbnail,
  optimizeImage
};