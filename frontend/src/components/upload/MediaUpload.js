'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiUpload, 
  FiImage, 
  FiVideo, 
  FiX, 
  FiPlay,
  FiLoader
} from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import { uploadFile } from '../../services/api';

const MediaUpload = ({ 
  onUploadComplete, 
  onUploadStart,
  maxFiles = 10,
  acceptedTypes = ['image/*', 'video/*'],
  uploadType = 'post-media' // 'avatar', 'cover', 'post-media', 'story'
}) => {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const fileInputRef = useRef(null);

  const handleFileSelect = (event) => {
    const selectedFiles = Array.from(event.target.files);
    
    if (files.length + selectedFiles.length > maxFiles) {
      toast.error(`Chỉ có thể upload tối đa ${maxFiles} file`);
      return;
    }

    // Validate file types and sizes
    const validFiles = selectedFiles.filter(file => {
      // Check file type
      const isValidType = acceptedTypes.some(type => {
        if (type === 'image/*') return file.type.startsWith('image/');
        if (type === 'video/*') return file.type.startsWith('video/');
        return file.type === type;
      });

      if (!isValidType) {
        toast.error(`File ${file.name} không được hỗ trợ`);
        return false;
      }

      // Check file size (50MB limit)
      if (file.size > 50 * 1024 * 1024) {
        toast.error(`File ${file.name} quá lớn (tối đa 50MB)`);
        return false;
      }

      return true;
    });

    // Create preview URLs
    const newFiles = validFiles.map(file => ({
      file,
      id: Date.now() + Math.random(),
      preview: URL.createObjectURL(file),
      type: file.type.startsWith('image/') ? 'image' : 'video',
      name: file.name,
      size: file.size
    }));

    setFiles(prev => [...prev, ...newFiles]);
  };

  const removeFile = (fileId) => {
    setFiles(prev => {
      const fileToRemove = prev.find(f => f.id === fileId);
      if (fileToRemove?.preview) {
        URL.revokeObjectURL(fileToRemove.preview);
      }
      return prev.filter(f => f.id !== fileId);
    });
  };

  const uploadFiles = async () => {
    if (files.length === 0) return;

    setUploading(true);
    onUploadStart?.();

    try {
      const formData = new FormData();
      
      if (uploadType === 'avatar' || uploadType === 'cover' || uploadType === 'story') {
        // Single file upload
        formData.append(uploadType === 'story' ? 'story' : uploadType, files[0].file);
      } else {
        // Multiple files upload
        files.forEach(fileObj => {
          formData.append('media', fileObj.file);
        });
      }

      const response = await uploadFile(
        `/upload/${uploadType}`,
        formData,
        (progress) => {
          setUploadProgress(prev => ({
            ...prev,
            overall: progress
          }));
        }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        onUploadComplete?.(response.data);
        
        // Clear files after successful upload
        files.forEach(fileObj => {
          if (fileObj.preview) {
            URL.revokeObjectURL(fileObj.preview);
          }
        });
        setFiles([]);
      }

    } catch (error) {
      console.error('Upload error:', error);
      toast.error(error.response?.data?.message || 'Upload thất bại');
    } finally {
      setUploading(false);
      setUploadProgress({});
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <div
        onClick={() => fileInputRef.current?.click()}
        className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-pink-400 hover:bg-pink-50 transition-colors"
      >
        <FiUpload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-lg font-medium text-gray-700 mb-2">
          Chọn file để upload
        </p>
        <p className="text-sm text-gray-500 mb-4">
          Kéo thả file vào đây hoặc click để chọn
        </p>
        <div className="flex justify-center space-x-4 text-sm text-gray-400">
          <span className="flex items-center space-x-1">
            <FiImage className="w-4 h-4" />
            <span>Ảnh</span>
          </span>
          <span className="flex items-center space-x-1">
            <FiVideo className="w-4 h-4" />
            <span>Video</span>
          </span>
        </div>
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple={uploadType === 'post-media'}
        accept={acceptedTypes.join(',')}
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* File Previews */}
      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-3"
          >
            <h4 className="font-medium text-gray-900">
              File đã chọn ({files.length})
            </h4>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {files.map((fileObj) => (
                <motion.div
                  key={fileObj.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="relative bg-gray-100 rounded-lg overflow-hidden"
                >
                  {/* Preview */}
                  <div className="aspect-square">
                    {fileObj.type === 'image' ? (
                      <img
                        src={fileObj.preview}
                        alt={fileObj.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                        <FiPlay className="w-8 h-8 text-white" />
                      </div>
                    )}
                  </div>

                  {/* File Info */}
                  <div className="p-2">
                    <p className="text-xs font-medium text-gray-900 truncate">
                      {fileObj.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatFileSize(fileObj.size)}
                    </p>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFile(fileObj.id)}
                    className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                  >
                    <FiX className="w-4 h-4" />
                  </button>

                  {/* Upload Progress */}
                  {uploading && uploadProgress.overall && (
                    <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50">
                      <div
                        className="h-1 bg-pink-500 transition-all duration-300"
                        style={{ width: `${uploadProgress.overall}%` }}
                      />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Upload Button */}
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setFiles([])}
                className="btn-ghost"
                disabled={uploading}
              >
                Hủy
              </button>
              <button
                onClick={uploadFiles}
                disabled={uploading || files.length === 0}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {uploading ? (
                  <div className="flex items-center space-x-2">
                    <FiLoader className="w-4 h-4 animate-spin" />
                    <span>Đang upload... {uploadProgress.overall || 0}%</span>
                  </div>
                ) : (
                  `Upload ${files.length} file`
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MediaUpload;