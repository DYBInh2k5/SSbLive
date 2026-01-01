'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';
import { FiHeart, FiMoreHorizontal, FiReply } from 'react-icons/fi';

const CommentSection = ({ postId }) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock comments data
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setComments([
        {
          id: 1,
          postId,
          content: 'Bài viết rất hay! Cảm ơn bạn đã chia sẻ 👍',
          likesCount: 3,
          isLiked: false,
          createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          user: {
            id: 2,
            username: 'anna_nguyen',
            firstName: 'Anna',
            lastName: 'Nguyen',
            avatarUrl: 'https://ui-avatars.com/api/?name=Anna+Nguyen&background=E91E63&color=fff&size=200'
          }
        },
        {
          id: 2,
          postId,
          content: 'Mình cũng nghĩ vậy! SSbLive thật tuyệt vời 💕',
          likesCount: 1,
          isLiked: true,
          createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
          user: {
            id: 3,
            username: 'john_doe',
            firstName: 'John',
            lastName: 'Doe',
            avatarUrl: 'https://ui-avatars.com/api/?name=John+Doe&background=FF4081&color=fff&size=200'
          }
        }
      ]);
      setLoading(false);
    }, 500);
  }, [postId]);

  const handleLikeComment = (commentId) => {
    setComments(prev => prev.map(comment => {
      if (comment.id === commentId) {
        const newIsLiked = !comment.isLiked;
        return {
          ...comment,
          isLiked: newIsLiked,
          likesCount: newIsLiked ? comment.likesCount + 1 : Math.max(0, comment.likesCount - 1)
        };
      }
      return comment;
    }));
  };

  if (loading) {
    return (
      <div className="space-y-3 pt-4 border-t border-gray-100">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="animate-pulse flex space-x-3">
            <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              <div className="h-3 bg-gray-200 rounded w-3/4"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (comments.length === 0) {
    return (
      <div className="pt-4 border-t border-gray-100 text-center text-gray-500">
        <p>Chưa có bình luận nào</p>
      </div>
    );
  }

  return (
    <div className="pt-4 border-t border-gray-100">
      <div className="space-y-4">
        {comments.map((comment, index) => (
          <motion.div
            key={comment.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex space-x-3"
          >
            <img
              src={comment.user.avatarUrl}
              alt={comment.user.firstName}
              className="w-8 h-8 rounded-full object-cover flex-shrink-0"
            />
            
            <div className="flex-1 min-w-0">
              <div className="bg-gray-100 rounded-2xl px-4 py-3">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="font-semibold text-sm text-gray-900">
                    {comment.user.firstName} {comment.user.lastName}
                  </span>
                  <span className="text-xs text-gray-500">
                    {formatDistanceToNow(new Date(comment.createdAt), {
                      addSuffix: true,
                      locale: vi
                    })}
                  </span>
                </div>
                <p className="text-gray-900 text-sm leading-relaxed">
                  {comment.content}
                </p>
              </div>
              
              {/* Comment Actions */}
              <div className="flex items-center space-x-4 mt-2 ml-4">
                <button
                  onClick={() => handleLikeComment(comment.id)}
                  className={`flex items-center space-x-1 text-xs font-medium transition-colors ${
                    comment.isLiked 
                      ? 'text-pink-500' 
                      : 'text-gray-500 hover:text-pink-500'
                  }`}
                >
                  <FiHeart className={`w-3 h-3 ${comment.isLiked ? 'fill-current' : ''}`} />
                  <span>Thích</span>
                  {comment.likesCount > 0 && (
                    <span>({comment.likesCount})</span>
                  )}
                </button>
                
                <button className="flex items-center space-x-1 text-xs font-medium text-gray-500 hover:text-pink-500 transition-colors">
                  <FiReply className="w-3 h-3" />
                  <span>Trả lời</span>
                </button>
                
                <button className="text-gray-400 hover:text-gray-600 transition-colors">
                  <FiMoreHorizontal className="w-3 h-3" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Load more comments */}
      {comments.length >= 2 && (
        <button className="mt-4 text-sm text-pink-500 hover:text-pink-600 font-medium">
          Xem thêm bình luận
        </button>
      )}
    </div>
  );
};

export default CommentSection;