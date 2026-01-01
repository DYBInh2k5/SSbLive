import { INTERACTION_LIMITS } from '../../constants/posts';

/**
 * Comment input component for adding new comments
 */
const CommentInput = ({ 
  user, 
  commentText, 
  onCommentChange, 
  onSubmit 
}) => {
  return (
    <form onSubmit={onSubmit} className="flex items-center space-x-3 mb-4">
      <img
        src={user?.avatarUrl || '/default-avatar.png'}
        alt={user?.firstName || 'User'}
        className="w-8 h-8 rounded-full object-cover"
      />
      <div className="flex-1 relative">
        <input
          type="text"
          value={commentText}
          onChange={(e) => onCommentChange(e.target.value)}
          placeholder="Viết bình luận..."
          className="w-full px-4 py-2 bg-gray-100 rounded-full border-none outline-none focus:bg-white focus:ring-2 focus:ring-pink-100 transition-all"
          maxLength={INTERACTION_LIMITS.COMMENT_MAX_LENGTH}
        />
        {commentText.trim() && (
          <button
            type="submit"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-pink-500 hover:text-pink-600 font-medium text-sm transition-colors"
          >
            Gửi
          </button>
        )}
      </div>
    </form>
  );
};

export default CommentInput;