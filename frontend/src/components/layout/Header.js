'use client';

import { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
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
  Home,
} from 'lucide-react';
import { logoutUser } from '../../store/slices/authSlice';
import { toggleSidebar } from '../../store/slices/uiSlice';
import NotificationDropdown from '../notifications/NotificationDropdown';
import Sidebar from './Sidebar';

const Header = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { user } = useSelector((state) => state.auth);
  const { unreadCount } = useSelector((state) => state.notifications);
  const { sidebarOpen } = useSelector((state) => state.ui);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const menuRef = useRef(null);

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
    router.push('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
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
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                 style={{ background: 'linear-gradient(135deg,#E91E63,#FF4081)' }}>
              <Heart className="w-4 h-4 text-white fill-white" />
            </div>
            <span className="text-xl font-bold text-gradient-primary hidden sm:flex items-center select-none">
              SSbLive
              <span className="ml-0.5 w-1.5 h-1.5 rounded-full animate-pulse-soft"
                    style={{ background: 'linear-gradient(135deg,#E91E63,#FF4081)' }} aria-hidden="true" />
            </span>
          </Link>
        </div>

        {/* ── Center: search ── */}
        <form
          onSubmit={handleSearch}
          className={`flex-1 transition-all duration-300 ease-out ${searchFocused ? 'max-w-md' : 'max-w-sm'}`}
        >
          <div className="relative">
            <Search className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${searchFocused ? 'left-3 text-pink-500' : 'left-3 text-gray-400'}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              placeholder="Tìm kiếm..."
              className={`input-search w-full pl-9 py-2 text-sm transition-all duration-300 ${searchFocused ? 'bg-white shadow-pink-soft' : ''}`}
            />
          </div>
        </form>

        {/* ── Right: actions + profile ── */}
        <div className="flex items-center gap-1">
          <Link href="/messages" className="btn-icon relative hidden md:flex" aria-label="Tin nhắn">
            <MessageCircle className="w-5 h-5" />
          </Link>

          <NotificationDropdown />

          {/* Profile dropdown */}
          <div className="relative ml-1" ref={menuRef}>
            <button
              onClick={() => setShowProfileMenu((v) => !v)}
              className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-pink-200 flex-shrink-0">
                <img src={avatarSrc} alt={initials} className="w-full h-full object-cover" />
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
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-pink-200 flex-shrink-0">
                        <img src={avatarSrc} alt={initials} className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-900 truncate">
                          {user?.firstName} {user?.lastName}
                        </p>
                        <p className="text-sm text-gray-400 truncate">@{user?.username}</p>
                      </div>
                    </div>
                  </div>

                  <div className="py-1.5">
                    <Link href="/profile"
                          onClick={() => setShowProfileMenu(false)}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-pink-50 hover:to-transparent hover:text-pink-600 rounded-xl transition-all mx-1">
                      <User className="w-4 h-4 text-gray-400" />
                      Trang cá nhân
                    </Link>
                    <Link href="/settings"
                          onClick={() => setShowProfileMenu(false)}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-pink-50 hover:to-transparent hover:text-pink-600 rounded-xl transition-all mx-1">
                      <Settings className="w-4 h-4 text-gray-400" />
                      Cài đặt
                    </Link>
                  </div>

                  <div className="border-t border-gray-100 pt-1.5">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-all mx-1"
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
        <Link href="/" className="btn-icon"><Home className="w-5 h-5" /></Link>
        <Link href="/messages" className="btn-icon"><MessageCircle className="w-5 h-5" /></Link>
        <NotificationDropdown />
        <Link href="/profile" className="btn-icon"><User className="w-5 h-5" /></Link>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <div className="lg:hidden fixed inset-0 z-[60] bg-black/40" onClick={() => dispatch(toggleSidebar())} />
            <motion.div
              initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 z-[70] w-64 bg-white border-r border-gray-100 overflow-y-auto scrollbar-thin"
            >
              <Sidebar />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
