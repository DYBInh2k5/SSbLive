'use client';

import { useState, useCallback, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';
import { 
  FiHeart, 
  FiMessageCircle, 
  FiShare2, 
  FiMoreHorizontal,
  FiBookmark,
  FiFlag,
  FiTrash2,
  FiEdit3
} from 'react-icons/fi';
import { likePost, commentOnPost, sharePost, deletePost } from '../../store/slices/postsSlice';
import CommentSection from './CommentSection';
import PostHeader from './PostHeader';
import PostActions from './PostActions';
import PostMenu from './PostMenu';
import PostContent from './PostContent';
import PostStats from './PostStats';
import CommentInput from './CommentInput';
import { usePostInteractions } from '../../hooks/usePostInteractions';

const PostCard = ({ post }) => {
  const { user } = useSelector((state) => state.auth);
  const [showComments, setShowComments] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  // Custom hook for post interactions
  const {
    isLiked,
    likesCount,
    handleLike,
    handleComment,
    handleShare,
    handleDelete,
    commentText,
    setCommentText
  } = usePostInteractions(post);

  // Memoized values
  const timeAgo = useMemo(() => 
    formatDistanceToNow(new Date(post.createdAt), {
      addSuffix: true,
      locale: vi
    }), [post.createdAt]
  );

  const isOwner = useMemo(() => user?.id === post.userId, [user?.id, post.userId]);

  // Event handlers
  const handleCommentSubmit = useCallback(async (e) => {
    e.preventDefault();
    const success = await handleComment();
    if (success) {
      setShowComments(true);
    }
  }, [handleComment]);

  const handleDeleteWithConfirm = useCallback(async () => {
    if (window.confirm('Bạn có chắc chắn muốn xóa bài viết này?')) {
      await handleDelete();
    }
    setShowMenu(false);
  }, [handleDelete]);

  const toggleComments = useCallback(() => {
    setShowComments(prev => !prev);
  }, []);

  const toggleMenu = useCallback(() => {
    setShowMenu(prev => !prev);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-post relative"
    >
      {/* Header */}
      <PostHeader 
        post={post}
        timeAgo={timeAgo}
        onMenuToggle={toggleMenu}
      />

      {/* Menu */}
      {showMenu && (
        <PostMenu
          isOwner={isOwner}
          onEdit={() => console.log('Edit post')}
          onDelete={handleDeleteWithConfirm}
          onSave={() => console.log('Save post')}
          onReport={() => console.log('Report post')}
          onClose={() => setShowMenu(false)}
        />
      )}

      {/* Content */}
      <PostContent post={post} />

      {/* Stats */}
      <PostStats 
        likesCount={likesCount}
        commentsCount={post.commentsCount}
        sharesCount={post.sharesCount}
      />

      {/* Actions */}
      <PostActions
        isLiked={isLiked}
        onLike={handleLike}
        onComment={toggleComments}
        onShare={handleShare}
      />

      {/* Comment Input */}
      <CommentInput
        user={user}
        commentText={commentText}
        onCommentChange={setCommentText}
        onSubmit={handleCommentSubmit}
      />

      {/* Comments Section */}
      {showComments && (
        <CommentSection postId={post.id} />
      )}

      {/* Overlay for menu */}
      {showMenu && (
        <div
          className="fixed inset-0 z-5"
          onClick={() => setShowMenu(false)}
        />
      )}
    </motion.div>
  );
};

export default PostCard;