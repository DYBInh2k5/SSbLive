'use client';

import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
import { setSidebarOpen } from '../../store/slices/uiSlice';

const NAV_ITEMS = [
  { icon: Home,       label: 'Trang chủ',   href: '/'          },
  { icon: User,       label: 'Cá nhân',     href: '/profile'   },
  { icon: Users,      label: 'Bạn bè',      href: '/search?q=a'},
  { icon: MessageCircle, label: 'Tin nhắn', href: '/messages'  },
  { icon: Bell,       label: 'Thông báo',   href: '/notifications' },
  { icon: Bookmark,   label: 'Đã lưu',      href: '/saved'     },
  { icon: TrendingUp, label: 'Xu hướng',    href: '/trending'  },
];

const BOTTOM_ITEMS = [
  { icon: Settings,    label: 'Cài đặt', href: '/settings' },
  { icon: HelpCircle, label: 'Trợ giúp', href: '/help'    },
];

const Sidebar = () => {
  const dispatch = useDispatch();
  const pathname = usePathname();
  const { user } = useSelector((state) => state.auth);

  const avatarSrc = user?.avatarUrl || `https://i.pravatar.cc/150?img=10`;
  const initials = user ? `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase() : 'U';

  const isActive = (href) => {
    const base = href.split('?')[0].split('/')[1] || '';
    return pathname === (base ? `/${base}` : '/');
  };

  return (
    <aside className="h-full bg-white overflow-y-auto scrollbar-thin flex flex-col">
      <div className="flex flex-col h-full p-4">

        {/* ── User profile mini ── */}
        <Link href="/profile" className="mb-5 block group">
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-100 group-hover:border-pink-200 transition-colors">
            <div className="relative flex-shrink-0">
              <div className="ring-story rounded-full">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <img src={avatarSrc} alt={initials} className="w-full h-full object-cover" />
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
        </Link>

        {/* ── Navigation ── */}
        <nav className="space-y-0.5 flex-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => dispatch(setSidebarOpen(false))}
                className={`nav-link group relative ${active ? 'active' : ''}`}
              >
                {active && (
                  <span
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-full"
                    style={{ background: 'linear-gradient(180deg,#E91E63,#FF4081)' }}
                    aria-hidden="true"
                  />
                )}
                <div className="relative flex-shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                  <item.icon className="w-5 h-5" />
                </div>
                <span className="font-medium text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* ── Create post CTA ── */}
        <div className="my-4">
          <Link href="/" className="btn-primary-glow w-full py-3 text-sm rounded-xl">
            <PlusCircle className="w-4 h-4" />
            Tạo bài viết
          </Link>
        </div>

        {/* ── Bottom links ── */}
        <div className="border-t border-gray-100 pt-3 space-y-0.5">
          {BOTTOM_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-500 hover:bg-gradient-to-r hover:from-pink-50 hover:to-transparent hover:text-gray-900 transition-all duration-200 text-sm"
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
          <div className="pt-3 text-center">
            <p className="text-xs text-gray-400">© 2024 SSbLive</p>
          </div>
        </div>

      </div>
    </aside>
  );
};

export default Sidebar;
