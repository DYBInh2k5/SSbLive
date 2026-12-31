'use client';

import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import {
  Home,
  Users,
  MessageCircle,
  Bell,
  Bookmark,
  Settings,
  User,
  PlusCircle,
  TrendingUp,
  HelpCircle,
} from 'lucide-react';

const NAV_ITEMS = [
  { icon: Home,          label: 'Trang chủ',   href: '/',             active: true  },
  { icon: User,          label: 'Cá nhân',      href: '/profile',      active: false },
  { icon: Users,         label: 'Bạn bè',       href: '/friends',      active: false, badge: 0 },
  { icon: MessageCircle, label: 'Tin nhắn',     href: '/messages',     active: false, badge: 3 },
  { icon: Bell,          label: 'Thông báo',    href: '/notifications',active: false, badge: 5 },
  { icon: Bookmark,      label: 'Đã lưu',       href: '/saved',        active: false },
  { icon: TrendingUp,    label: 'Xu hướng',     href: '/trending',     active: false },
];

const BOTTOM_ITEMS = [
  { icon: Settings, label: 'Cài đặt', href: '/settings' },
  { icon: HelpCircle, label: 'Trợ giúp', href: '/help' },
];

const Sidebar = () => {
  const { user } = useSelector((state) => state.auth);
  const avatarSrc = user?.avatarUrl || `https://i.pravatar.cc/150?img=10`;
  const initials = user ? `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase() : 'U';

  return (
    <aside className="h-full bg-white border-r border-gray-100 overflow-y-auto scrollbar-thin flex flex-col">
      <div className="flex flex-col h-full p-4">

        {/* ── User profile mini ── */}
        <div className="mb-5">
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-100">
            <div className="relative flex-shrink-0">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-sm">
                <img src={avatarSrc} alt={initials} className="w-full h-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white"
                     style={{ background: 'linear-gradient(135deg,#E91E63,#FF4081)' }}>
                  {initials}
                </div>
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900 truncate text-sm">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-xs text-gray-400 truncate">@{user?.username}</p>
            </div>
          </div>
        </div>

        {/* ── Navigation ── */}
        <nav className="space-y-0.5 flex-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${item.active ? 'active' : ''}`}
            >
              <div className="relative flex-shrink-0">
                <item.icon className="w-5 h-5" />
                {item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 bg-pink-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {item.badge > 9 ? '9+' : item.badge}
                  </span>
                )}
              </div>
              <span className="font-medium text-sm">{item.label}</span>
            </a>
          ))}
        </nav>

        {/* ── Create post CTA ── */}
        <div className="my-4">
          <button className="btn-primary w-full flex items-center justify-center gap-2 py-3 text-sm">
            <PlusCircle className="w-4 h-4" />
            Tạo bài viết
          </button>
        </div>

        {/* ── Bottom links ── */}
        <div className="border-t border-gray-100 pt-3 space-y-0.5">
          {BOTTOM_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200 text-sm"
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </a>
          ))}
          <div className="pt-3 text-center">
            <p className="text-xs text-gray-400">© 2024 SSbLive</p>
            <div className="flex justify-center gap-3 mt-1 text-xs text-gray-300">
              <a href="/privacy" className="hover:text-pink-400 transition-colors">Riêng tư</a>
              <a href="/terms" className="hover:text-pink-400 transition-colors">Điều khoản</a>
            </div>
          </div>
        </div>

      </div>
    </aside>
  );
};

export default Sidebar;
