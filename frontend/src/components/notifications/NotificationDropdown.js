'use client';

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';
import { 
  FiBell, 
  FiHeart, 
  FiMessageCircle, 
  FiUserPlus, 
  FiUsers,
  FiCheck,
  FiX,
  FiMoreHorizontal
} from 'react-icons/fi';
import { 
  fetchNotifications, 
  markNotificationAsRead, 
  markAllNotificationsAsRead,
  clearNotifications
} from '../../store/slices/notificationsSlice';

const NotificationDropdown = () => {
  const dispatch = useDispatch();
  const { notifications, unreadCount, loading } = useSelector((state) => state.notifications);
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    if (isOpen) {
      dispatch(fetchNotifications({ page: 1, limit: 20 }));
    }
  }, [isOpen, dispatch]);

  const handleNotificationClick = async (notification) => {
    if (!notification.isRead) {
      await dispatch(markNotificationAsRead(notification.id));
    }
    
    // Navigate to notification target
    if (notification.actionUrl) {
      window.location.href = notification.actionUrl;
    }
    
    setIsOpen(false);
  };

  const handleMarkAllAsRead = () => {
    dispatch(markAllNotificationsAsRead());
  };

  const handleClearAll = () => {
    dispatch(clearNotifications());
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'like':
        return <FiHeart className="w-4 h-4 text-pink-500" />;
      case 'comment':
        return <FiMessageCircle className="w-4 h-4 text-blue-500" />;
      case 'follow':
        return <FiUserPlus className="w-4 h-4 text-green-500" />;
      case 'friend_request':
        return <FiUsers className="w-4 h-4 text-purple-500" />;
      case 'friend_accept':
        return <FiCheck className="w-4 h-4 text-teal-500" />;
      default:
        return <FiBell className="w-4 h-4 text-gray-500" />;
    }
  };

  const getIconContainerClass = (type) => {
    switch (type) {
      case 'like':
        return 'bg-pink-100';
      case 'comment':
        return 'bg-blue-100';
      case 'follow':
      case 'friend_accept':
        return 'bg-green-100';
      case 'friend_request':
        return 'bg-purple-100';
      default:
        return 'bg-gray-100';
    }
  };

  const filteredNotifications = notifications.filter(notification => {
    if (activeTab === 'unread') return !notification.isRead;
    if (activeTab === 'mentions') return notification.type === 'mention';
    return true;
  });

  return (
    <div className="relative">
      {/* Notification Bell */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative btn-icon"
      >
        <FiBell className="w-6 h-6" />
        {unreadCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium"
          >
            {unreadCount > 99 ? '99+' : unreadCount}
          </motion.span>
        )}
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            
            {/* Dropdown Content */}
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 max-h-96 overflow-hidden"
            >
              {/* Header */}
              <div className="p-4 border-b border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Thông báo
                  </h3>
                  <div className="flex items-center space-x-2">
                    {unreadCount > 0 && (
                      <button
                        onClick={handleMarkAllAsRead}
                        className="text-sm text-pink-500 hover:text-pink-600 font-medium"
                      >
                        Đánh dấu đã đọc
                      </button>
                    )}
                    <button
                      onClick={handleClearAll}
                      className="text-sm text-gray-500 hover:text-gray-600"
                    >
                      <FiX className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
                  {[
                    { key: 'all', label: 'Tất cả' },
                    { key: 'unread', label: 'Chưa đọc' },
                    { key: 'mentions', label: 'Nhắc đến' }
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`flex-1 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                        activeTab === tab.key
                          ? 'bg-white text-pink-600 shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notifications List */}
              <div className="max-h-80 overflow-y-auto scrollbar-thin">
                {loading ? (
                  <div className="p-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="flex space-x-3 mb-4">
                        <div className="w-10 h-10 shimmer rounded-full"></div>
                        <div className="flex-1 space-y-2">
                          <div className="h-4 shimmer rounded w-3/4"></div>
                          <div className="h-3 shimmer rounded w-1/2"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : filteredNotifications.length === 0 ? (
                  <div className="p-8 text-center">
                    <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center animate-float"
                         style={{ background: 'linear-gradient(135deg,#FCE4EC,#F3E5F5)' }}>
                      <span className="text-3xl" role="img" aria-label="Thông báo">🔔</span>
                    </div>
                    <p className="text-gray-500">
                      {activeTab === 'unread' 
                        ? 'Không có thông báo chưa đọc' 
                        : 'Chưa có thông báo nào'
                      }
                    </p>
                  </div>
                ) : (
                  <div className="py-2">
                    {filteredNotifications.map((notification) => (
                      <motion.div
                        key={notification.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`flex items-start space-x-3 p-4 hover:bg-pink-50/60 cursor-pointer transition-colors ${
                          !notification.isRead
                            ? 'bg-gradient-to-r from-pink-50/90 to-transparent border-l-4 border-pink-500'
                            : ''
                        }`}
                        onClick={() => handleNotificationClick(notification)}
                      >
                        {/* Avatar or Icon */}
                        <div className="flex-shrink-0">
                          {notification.fromUser ? (
                            <div className="relative">
                              <div className="ring-story rounded-full">
                                <img
                                  src={notification.fromUser.avatarUrl}
                                  alt={notification.fromUser.firstName}
                                  className="w-10 h-10 rounded-full object-cover border-2 border-white"
                                />
                              </div>
                              <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-sm">
                                {getNotificationIcon(notification.type)}
                              </div>
                            </div>
                          ) : (
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getIconContainerClass(notification.type)}`}>
                              {getNotificationIcon(notification.type)}
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-900 font-medium mb-1">
                            {notification.title}
                          </p>
                          <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                            {notification.message}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatDistanceToNow(new Date(notification.createdAt), {
                              addSuffix: true,
                              locale: vi
                            })}
                          </p>
                        </div>

                        {/* Unread Indicator */}
                        {!notification.isRead && (
                          <div className="w-2.5 h-2.5 rounded-full flex-shrink-0 mt-2"
                               style={{ background: 'linear-gradient(135deg,#E91E63,#FF4081)' }}></div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {filteredNotifications.length > 0 && (
                <div className="p-3 border-t border-gray-100 text-center">
                  <button className="text-sm text-pink-500 hover:text-pink-600 font-medium">
                    Xem tất cả thông báo
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationDropdown;