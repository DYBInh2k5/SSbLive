import { FiHeart, FiMessageCircle, FiShare2 } from 'react-icons/fi';

/**
 * Post action buttons component
 */
const PostActions = ({ isLiked, onLike, onComment, onShare }) => {
  const actions = [
    {
      icon: FiHeart,
      label: 'Thích',
      onClick: onLike,
      isActive: isLiked,
      activeClass: 'text-pink-500 bg-pink-50',
      inactiveClass: 'text-gray-600 hover:bg-gray-50'
    },
    {
      icon: FiMessageCircle,
      label: 'Bình luận',
      onClick: onComment,
      isActive: false,
      activeClass: '',
      inactiveClass: 'text-gray-600 hover:bg-gray-50'
    },
    {
      icon: FiShare2,
      label: 'Chia sẻ',
      onClick: onShare,
      isActive: false,
      activeClass: '',
      inactiveClass: 'text-gray-600 hover:bg-gray-50'
    }
  ];

  return (
    <div className="flex items-center justify-between mb-4">
      {actions.map((action, index) => {
        const Icon = action.icon;
        const className = action.isActive ? action.activeClass : action.inactiveClass;
        
        return (
          <button
            key={index}
            onClick={action.onClick}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${className}`}
            aria-label={action.label}
          >
            <Icon className={`w-5 h-5 ${action.isActive && action.icon === FiHeart ? 'fill-current' : ''}`} />
            <span className="font-medium">{action.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default PostActions;