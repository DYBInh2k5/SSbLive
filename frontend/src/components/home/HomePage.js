'use client';

import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getCurrentUser } from '../../store/slices/authSlice';
import { fetchPosts } from '../../store/slices/postsSlice';
import { fetchUnreadCount } from '../../store/slices/notificationsSlice';
import Header from '../layout/Header';
import Sidebar from '../layout/Sidebar';
import RightSidebar from '../layout/RightSidebar';
import NewsFeed from '../feed/NewsFeed';

/* ── Skeleton card ── */
const PostSkeleton = () => (
  <div className="bg-white rounded-2xl border border-gray-100 p-5 animate-pulse">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-11 h-11 rounded-full bg-gray-200" />
      <div className="flex-1 space-y-2">
        <div className="h-3.5 bg-gray-200 rounded w-1/3" />
        <div className="h-3 bg-gray-200 rounded w-1/5" />
      </div>
    </div>
    <div className="space-y-2 mb-4">
      <div className="h-3.5 bg-gray-200 rounded w-full" />
      <div className="h-3.5 bg-gray-200 rounded w-5/6" />
      <div className="h-3.5 bg-gray-200 rounded w-3/4" />
    </div>
    <div className="h-48 bg-gray-100 rounded-xl" />
  </div>
);

/* ── Stories bar ── */
const STORY_USERS = [
  { img: 5, name: 'Linh' },
  { img: 6, name: 'Hùng' },
  { img: 7, name: 'Mai' },
  { img: 8, name: 'Tuấn' },
  { img: 9, name: 'Hoa' },
];

const StoriesBar = ({ user }) => {
  const avatarSrc = user?.avatarUrl || `https://i.pravatar.cc/150?img=10`;
  const initials = user ? `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase() : 'U';

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-4">
      <div className="flex gap-3 overflow-x-auto scrollbar-thin pb-1">
        {/* Add story */}
        <div className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer group">
          <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-dashed border-pink-300 group-hover:border-pink-500 transition-colors">
            <img src={avatarSrc} alt={initials} className="w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-7 h-7 rounded-full flex items-center justify-center shadow"
                   style={{ background: 'linear-gradient(135deg,#E91E63,#FF4081)' }}>
                <span className="text-white text-lg font-bold leading-none">+</span>
              </div>
            </div>
          </div>
          <span className="text-xs text-gray-500 font-medium">Thêm story</span>
        </div>

        {/* Others' stories */}
        {STORY_USERS.map((s) => (
          <div key={s.img} className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer group">
            <div className="relative w-16 h-16 rounded-2xl overflow-hidden p-0.5"
                 style={{ background: 'linear-gradient(135deg,#E91E63,#FF4081)' }}>
              <div className="w-full h-full rounded-xl overflow-hidden border-2 border-white">
                <img
                  src={`https://i.pravatar.cc/150?img=${s.img}`}
                  alt={s.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              {/* Online dot */}
              <span className="absolute bottom-1 right-1 w-3.5 h-3.5 bg-green-400 border-2 border-white rounded-full" />
            </div>
            <span className="text-xs text-gray-600 font-medium">{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── Main component ── */
const HomePage = () => {
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);
  const { posts, loading } = useSelector((state) => state.posts);

  // Fetch current user if token exists but no user data yet
  useEffect(() => {
    if (token && !user) {
      dispatch(getCurrentUser());
    }
  }, [token, user, dispatch]);

  // Load số thông báo chưa đọc
  useEffect(() => {
    if (token) {
      dispatch(fetchUnreadCount());
    }
  }, [token, dispatch]);

  // Initial posts load
  useEffect(() => {
    if (posts.length === 0) {
      dispatch(fetchPosts({ page: 1, limit: 10 }));
    }
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Main layout — 3 columns */}
      <div className="max-w-7xl mx-auto px-4 pt-20 pb-16">
        <div className="grid lg:grid-cols-4 xl:grid-cols-4 gap-5">

          {/* ── Left sidebar ── */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="sticky top-20 h-[calc(100vh-5rem)] rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <Sidebar />
            </div>
          </div>

          {/* ── Feed center ── */}
          <div className="col-span-4 lg:col-span-2">
            <StoriesBar user={user} />

            {loading && posts.length === 0 ? (
              <div className="space-y-4">
                {[0, 1, 2].map((i) => <PostSkeleton key={i} />)}
              </div>
            ) : (
              <NewsFeed />
            )}
          </div>

          {/* ── Right sidebar ── */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="sticky top-20">
              <RightSidebar />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HomePage;
