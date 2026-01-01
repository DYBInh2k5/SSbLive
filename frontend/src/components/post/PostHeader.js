import { FiMoreHorizontal } from 'react-icons/fi';
import { PRIVACY_ICONS, PRIVACY_LABELS } from '../../constants/posts';

/**
 * Post header component showing user info and metadata
 */
const PostHeader = ({ post, timeAgo, onMenuToggle }) => {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center space-x-3">
        <img
          src={post.user?.avatarUrl || '/default-avatar.png'}
          alt={post.user?.firstName || 'User'}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h4 className="font-semibold text-gray-900">
            {post.user?.firstName} {post.user?.lastName}
          </h4>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <span>@{post.user?.username}</span>
            <span>•</span>
            <span>{timeAgo}</span>
            {post.privacy !== 'public' && (
              <>
                <span>•</span>
                <span className="flex items-center space-x-1">
                  <span>{PRIVACY_ICONS[post.privacy]}</span>
                  <span>{PRIVACY_LABELS[post.privacy]}</span>
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      <button
        onClick={onMenuToggle}
        className="btn-icon"
        aria-label="Tùy chọn bài viết"
      >
        <FiMoreHorizontal className="w-5 h-5" />
      </button>
    </div>
  );
};

export default PostHeader;