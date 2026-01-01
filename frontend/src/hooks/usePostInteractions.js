import { useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { likePost, commentOnPost, sharePost, deletePost } from '../store/slices/postsSlice';

/**
 * Custom hook for handling post interactions
 * Encapsulates all post-related actions and state management
 */
export const usePostInteractions = (post) => {
  const dispatch = useDispatch();
  
  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [likesCount, setLikesCount] = useState(post.likesCount || 0);
  const [commentText, setCommentText] = useState('');

  const handleLike = useCallback(async () => {
    try {
      const newIsLiked = !isLiked;
      
      // Optimistic update
      setIsLiked(newIsLiked);
      setLikesCount(prev => newIsLiked ? prev + 1 : Math.max(0, prev - 1));
      
      await dispatch(likePost(post.id)).unwrap();
      return true;
    } catch (error) {
      // Revert optimistic update on error
      setIsLiked(isLiked);
      setLikesCount(prev => isLiked ? prev + 1 : Math.max(0, prev - 1));
      return false;
    }
  }, [dispatch, post.id, isLiked]);

  const handleComment = useCallback(async () => {
    if (!commentText.trim()) return false;

    try {
      await dispatch(commentOnPost({
        postId: post.id,
        content: commentText.trim()
      })).unwrap();
      
      setCommentText('');
      return true;
    } catch (error) {
      return false;
    }
  }, [dispatch, post.id, commentText]);

  const handleShare = useCallback(async () => {
    try {
      await dispatch(sharePost(post.id)).unwrap();
      return true;
    } catch (error) {
      return false;
    }
  }, [dispatch, post.id]);

  const handleDelete = useCallback(async () => {
    try {
      await dispatch(deletePost(post.id)).unwrap();
      return true;
    } catch (error) {
      return false;
    }
  }, [dispatch, post.id]);

  return {
    isLiked,
    likesCount,
    commentText,
    setCommentText,
    handleLike,
    handleComment,
    handleShare,
    handleDelete
  };
};

export default usePostInteractions;