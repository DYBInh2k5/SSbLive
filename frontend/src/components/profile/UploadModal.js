import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import MediaUpload from '../upload/MediaUpload';
import { UPLOAD_TYPES } from '../../constants/profile';

/**
 * Upload Modal Component - Handles avatar and cover photo uploads
 */
const UploadModal = ({ 
  isOpen, 
  uploadType, 
  onClose, 
  onUploadComplete 
}) => {
  const getModalTitle = () => {
    switch (uploadType) {
      case UPLOAD_TYPES.AVATAR:
        return 'Cập nhật ảnh đại diện';
      case UPLOAD_TYPES.COVER:
        return 'Cập nhật ảnh bìa';
      default:
        return 'Tải ảnh lên';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {getModalTitle()}
              </h3>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-100"
                aria-label="Đóng modal"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
            
            {/* Upload Component */}
            <MediaUpload
              uploadType={uploadType}
              maxFiles={1}
              acceptedTypes={['image/*']}
              onUploadComplete={onUploadComplete}
              onUploadStart={() => {}}
            />
            
            {/* Actions */}
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={onClose}
                className="btn-ghost"
              >
                Hủy
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default UploadModal;