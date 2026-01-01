import { motion } from 'framer-motion';
import { FiBookmark, FiFlag, FiEdit3, FiTrash2 } from 'react-icons/fi';

/**
 * Post menu component with context-sensitive options
 */
const PostMenu = ({ 
  isOwner, 
  onEdit, 
  onDelete, 
  onSave, 
  onReport, 
  onClose 
}) => {
  const menuItems = [
    {
      icon: FiBookmark,
      label: 'Lưu bài viết',
      onClick: onSave,
      show: true,
      className: 'text-gray-700 hover:bg-gray-50'
    },
    {
      icon: FiFlag,
      label: 'Báo cáo',
      onClick: onReport,
      show: !isOwner,
      className: 'text-gray-700 hover:bg-gray-50'
    },
    {
      icon: FiEdit3,
      label: 'Chỉnh sửa',
      onClick: onEdit,
      show: isOwner,
      className: 'text-gray-700 hover:bg-gray-50'
    },
    {
      icon: FiTrash2,
      label: 'Xóa bài viết',
      onClick: onDelete,
      show: isOwner,
      className: 'text-red-600 hover:bg-red-50'
    }
  ];

  const visibleItems = menuItems.filter(item => item.show);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="absolute right-0 top-8 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10"
    >
      {visibleItems.map((item, index) => {
        const Icon = item.icon;
        return (
          <button
            key={index}
            onClick={() => {
              item.onClick();
              onClose();
            }}
            className={`w-full flex items-center space-x-3 px-4 py-2 transition-colors ${item.className}`}
          >
            <Icon className="w-4 h-4" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </motion.div>
  );
};

export default PostMenu;