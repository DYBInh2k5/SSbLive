'use client';

import { useSelector } from 'react-redux';
import { 
  FiHome, 
  FiUser, 
  FiUsers, 
  FiMessageCircle, 
  FiBell,
  FiBookmark,
  FiCalendar,
  FiTrendingUp,
  FiSettings,
  FiHelpCircle
} from 'react-icons/fi';

const Sidebar = () => {
  const { user } = useSelector((state) => state.auth);

  const navigationItems = [
    {
      icon: <FiHome className="w-6 h-6" />,
      label: 'Trang chủ',
      href: '/',
      active: true
    },
    {
      icon: <FiUser className="w-6 h-6" />,
      label: 'Trang cá nhân',
      href: '/profile',
      active: false
    },
    {
      icon: <FiUsers className="w-6 h-6" />,
      label: 'Bạn bè',
      href: '/friends',
      active: false
    },
    {
      icon: <FiMessageCircle className="w-6 h-6" />,
      label: 'Tin nhắn',
      href: '/messages',
      active: false,
      badge: 3
    },
    {
      icon: <FiBell className="w-6 h-6" />,
      label: 'Thông báo',
      href: '/notifications',
      active: false,
      badge: 5
    },
    {
      icon: <FiBookmark className="w-6 h-6" />,
      label: 'Đã lưu',
      href: '/saved',
      active: false
    },
    {
      icon: <FiCalendar className="w-6 h-6" />,
      label: 'Sự kiện',
      href: '/events',
      active: false
    },
    {
      icon: <FiTrendingUp className="w-6 h-6" />,
      label: 'Xu hướng',
      href: '/trending',
      active: false
    }
  ];

  const quickActions = [
    {
      icon: <FiSettings className="w-5 h-5" />,
      label: 'Cài đặt',
      href: '/settings'
    },
    {
      icon: <FiHelpCircle className="w-5 h-5" />,
      label: 'Trợ giúp',
      href: '/help'
    }
  ];

  return (
    <aside className="h-full bg-white border-r border-gray-200 overflow-y-auto scrollbar-thin">
      <div className="p-4">
        {/* User Profile Section */}
        <div className="mb-6">
          <div className="flex items-center space-x-3 p-3 rounded-xl bg-gradient-soft">
            <img
              src={user?.avatarUrl || '/default-avatar.png'}
              alt={user?.firstName || 'User'}
              className="w-12 h-12 rounded-full object-cover border-2 border-white"
            />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900 truncate">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-sm text-gray-600 truncate">
                @{user?.username}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1 mb-6">
          {navigationItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className={`nav-link ${item.active ? 'active' : ''}`}
            >
              <div className="relative">
                {item.icon}
                {item.badge && (
                  <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="font-medium">{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Quick Actions */}
        <div className="border-t border-gray-200 pt-4">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Khác
          </h3>
          <div className="space-y-1">
            {quickActions.map((action, index) => (
              <a
                key={index}
                href={action.href}
                className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all duration-200"
              >
                {action.icon}
                <span className="text-sm font-medium">{action.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-4 border-t border-gray-200">
          <div className="text-center">
            <p className="text-xs text-gray-500 mb-2">
              © 2024 SSbLive
            </p>
            <div className="flex justify-center space-x-4 text-xs text-gray-400">
              <a href="/privacy" className="hover:text-pink-500">
                Quyền riêng tư
              </a>
              <a href="/terms" className="hover:text-pink-500">
                Điều khoản
              </a>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;