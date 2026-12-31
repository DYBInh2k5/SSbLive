'use client';

import { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Search,
  MessageCircle,
  Bell,
  User,
  Settings,
  LogOut,
  Menu,
  ChevronDown,
} from 'lucide-react';
import { logoutUser } from '../../store/slices/authSlice';
import { toggleSidebar } from '../../store/slices/uiSlice';
import NotificationDropdown from '../notifications/NotificationDropdown';

const Header = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { unreadCount } = useSelector((state) => state.notifications);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const menuRef = useRef(null);

  // Close menu on outside click
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    dispatch(logoutUser());
    setShowProfileMenu(false);
  };

  const avatarSrc = user?.avatarUrl || `https://i.pravatar.cc/150?img=10`;
  const initials = user ? `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase() : 'U';

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-16 backdrop-blur-glass border-b border-gray-200/70 flex items-center">
      <div className="max-w-7xl mx-auto w-full px-4 flex items-center justify-between gap-4">

        {/* ── Left: logo + mobile menu ── */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="lg:hidden btn-icon"
            aria-label="Mở menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                 style={{ background: 'linear-gradient(135deg,#E91E63,#FF4081)' }}>
              <Heart className="w-4 h-4 text-white fill-white" />
            </div>
            <span className="text-xl font-bold text-gradient-primary hidden sm:block select-none">SSbLive</span>
          </div>
        </div>

        {/* ── Center: search ── */}
        <form
          onSubmit={(e) => { e.preventDefault(); }}
          className="flex-1 max-w-sm"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm..."
              className="input-search w-full pl-9 py-2 text-sm"
            />
          </div>
        </form>

        {/* ── Right: actions + profile ── */}
        <div className="flex items-center gap-1">
          {/* Messages */}
          <button className="btn-icon relative hidden md:flex" aria-label="Tin nhắn">
            <MessageCircle className="w-5 h-5" />
          </button>

          {/* Notifications */}
          <NotificationDropdown />

          {/* Profile dropdown */}
          <div className="relative ml-1" ref={menuRef}>
            <button
              onClick={() => setShowProfileMenu((v) => !v)}
              className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-pink-200 flex-shrink-0">
                <img
                  src={avatarSrc}
                  alt={initials}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white"
                     style={{ background: 'linear-gradient(135deg,#E91E63,#FF4081)' }}>
                  {initials}
                </div>
              </div>
              <span className="hidden sm:block text-sm font-medium text-gray-700 max-w-[80px] truncate">
                {user?.firstName ?? 'Bạn'}
              </span>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${showProfileMenu ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {showProfileMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 overflow-hidden"
                >
                  {/* User info */}
                  <div className="px-4 py-3 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-pink-200 flex-shrink-0">
                        <img src={avatarSrc} alt={initials} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white"
                             style={{ background: 'linear-gradient(135deg,#E91E63,#FF4081)' }}>
                          {initials}
                        </div>
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-900 truncate">
                          {user?.firstName} {user?.lastName}
                        </p>
                        <p className="text-sm text-gray-400 truncate">@{user?.username}</p>
                      </div>
                    </div>
                  </div>

                  {/* Menu items */}
                  <div className="py-1.5">
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                      <User className="w-4 h-4 text-gray-400" />
                      Trang cá nhân
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                      <Settings className="w-4 h-4 text-gray-400" />
                      Cài đặt
                    </button>
                  </div>

                  <div className="border-t border-gray-100 pt-1.5">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Đăng xuất
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-gray-200 flex items-center justify-around py-2 px-4">
        <button className="btn-icon">
          <Heart className="w-5 h-5" />
        </button>
        <button className="btn-icon">
          <MessageCircle className="w-5 h-5" />
        </button>
        <NotificationDropdown />
        <button className="btn-icon">
          <User className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};

export default Header;
