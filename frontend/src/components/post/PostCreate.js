'use client';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FiImage, FiVideo, FiSmile, FiMapPin, FiUsers } from 'react-icons/fi';
import { createPost } from '../../store/slices/postsSlice';
import { toast } from 'react-hot-toast';

const PostCreate = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { creating } = useSelector((state) => state.posts);
  
  const [content, setContent] = useState('');
  const [showOptions, setShowOptions] = useState(false);
  const [privacy, setPrivacy] = useState('public');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!content.trim()) {
      toast.error('Vui lòng nhập nội dung bài viết');
      return;
    }

    try {
      await dispatch(createPost({
        content: content.trim(),
        privacy,
        postType: 'text'
      })).unwrap();
      
      setContent('');
      setShowOptions(false);
    } catch (error) {
      // Error is handled in the slice
    }
  };

  const privacyOptions = [
    { value: 'public', label: 'Công khai', icon: '🌍' },
    { value: 'friends', label: 'Bạn bè', icon: '👥' },
    { value: 'private', label: 'Chỉ mình tôi', icon: '🔒' }
  ];

  return (
    <div className="card-post">
      <form onSubmit={handleSubmit}>
        {/* Header */}
        <div className="flex items-center space-x-3 mb-4">
          <img
            src={user?.avatarUrl || '/default-avatar.png'}
            alt={user?.firstName || 'User'}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900">
              {user?.firstName} {user?.lastName}
            </h4>
            <div className="flex items-center space-x-2">
              <select
                value={privacy}
                onChange={(e) => setPrivacy(e.target.value)}
                className="text-sm text-gray-600 bg-transparent border-none outline-none cursor-pointer"
              >
                {privacyOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.icon} {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Content Input */}
        <div className="mb-4">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={`${user?.firstName} ơi, bạn đang nghĩ gì thế?`}
            className="w-full p-4 border-none outline-none resize-none text-lg placeholder-gray-500"
            rows={showOptions ? 4 : 3}
            onFocus={() => setShowOptions(true)}
          />
        </div>

        {/* Media Options */}
        {showOptions && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4"
          >
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-700">
                Thêm vào bài viết
              </span>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  className="p-2 rounded-full hover:bg-gray-200 transition-colors"
                  title="Thêm ảnh"
                >
                  <FiImage className="w-5 h-5 text-green-500" />
                </button>
                <button
                  type="button"
                  className="p-2 rounded-full hover:bg-gray-200 transition-colors"
                  title="Thêm video"
                >
                  <FiVideo className="w-5 h-5 text-red-500" />
                </button>
                <button
                  type="button"
                  className="p-2 rounded-full hover:bg-gray-200 transition-colors"
                  title="Thêm emoji"
                >
                  <FiSmile className="w-5 h-5 text-yellow-500" />
                </button>
                <button
                  type="button"
                  className="p-2 rounded-full hover:bg-gray-200 transition-colors"
                  title="Thêm địa điểm"
                >
                  <FiMapPin className="w-5 h-5 text-blue-500" />
                </button>
                <button
                  type="button"
                  className="p-2 rounded-full hover:bg-gray-200 transition-colors"
                  title="Tag bạn bè"
                >
                  <FiUsers className="w-5 h-5 text-purple-500" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Actions */}
        {showOptions && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-between pt-4 border-t border-gray-100"
          >
            <button
              type="button"
              onClick={() => {
                setShowOptions(false);
                setContent('');
              }}
              className="btn-ghost"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={!content.trim() || creating}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {creating ? (
                <div className="flex items-center space-x-2">
                  <div className="loading-spinner w-4 h-4 border-2"></div>
                  <span>Đang đăng...</span>
                </div>
              ) : (
                'Đăng bài'
              )}
            </button>
          </motion.div>
        )}
      </form>
    </div>
  );
};

export default PostCreate;