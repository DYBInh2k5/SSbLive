'use client';

import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search as SearchIcon, UserPlus, UserCheck, FileText, Loader2 } from 'lucide-react';
import Header from '../layout/Header';
import PostCard from '../post/PostCard';
import { getCurrentUser } from '../../store/slices/authSlice';
import { searchUsers, followUser, unfollowUser } from '../../store/slices/usersSlice';
import api from '../../services/api';

export default function SearchClient() {
  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { token } = useSelector((state) => state.auth);
  const { searchResults, searchLoading } = useSelector((state) => state.users);

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [postsTab, setPostsTab] = useState('users');
  const [foundPosts, setFoundPosts] = useState([]);
  const [postsLoading, setPostsLoading] = useState(false);

  useEffect(() => {
    if (token) dispatch(getCurrentUser());
  }, [token, dispatch]);

  const runSearch = async (q) => {
    if (!q.trim()) return;
    dispatch(searchUsers(q.trim()));
    setPostsLoading(true);
    try {
      const res = await api.get('/posts/search', { params: { q: q.trim(), page: 1, limit: 10 } });
      setFoundPosts(res.data.posts || []);
    } catch {
      setFoundPosts([]);
    } finally {
      setPostsLoading(false);
    }
  };

  // Chạy search khi có ?q=
  useEffect(() => {
    const q = searchParams.get('q');
    if (q) {
      setQuery(q);
      runSearch(q);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  const handleFollowToggle = async (u) => {
    if (u.isFollowing) {
      await dispatch(unfollowUser(u.id));
    } else {
      await dispatch(followUser(u.id));
    }
    dispatch(searchUsers(searchParams.get('q')));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="pt-16 max-w-3xl mx-auto px-4 pb-16">
        {/* Search hero */}
        <div className="mt-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <SearchIcon className="w-6 h-6 text-pink-500" />
            Tìm kiếm
          </h1>
          <form onSubmit={handleSubmit}>
            <div className="relative">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm bạn bè, bài viết..."
                className="w-full bg-white border border-gray-200 rounded-2xl pl-12 pr-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-pink-100 focus:border-pink-300 shadow-sm transition-all"
              />
            </div>
          </form>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mt-6 mb-5">
          {[
            { key: 'users', label: 'Người dùng', icon: UserCheck },
            { key: 'posts', label: 'Bài viết', icon: FileText },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setPostsTab(t.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                postsTab === t.key
                  ? 'text-white shadow-pink-soft'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-pink-200'
              }`}
              style={postsTab === t.key ? { background: 'linear-gradient(135deg,#E91E63,#FF4081)' } : {}}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Results */}
        {postsTab === 'users' ? (
          searchLoading ? (
            <div className="flex justify-center py-14">
              <Loader2 className="w-7 h-7 text-pink-500 animate-spin" />
            </div>
          ) : searchResults.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 py-16 text-center">
              <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center animate-float"
                   style={{ background: 'linear-gradient(135deg,#FCE4EC,#F3E5F5)' }}>
                <SearchIcon className="w-9 h-9 text-pink-400" />
              </div>
              <p className="text-gray-500 font-medium mb-1">Nhập từ khóa để tìm kiếm bạn bè</p>
              <p className="text-gray-400 text-sm">Tìm theo tên hoặc tên người dùng, ví dụ: "hoa"</p>
            </div>
          ) : (
            <div className="space-y-3">
              {searchResults.map((u, i) => (
                <motion.div
                  key={u.id ?? i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center justify-between hover:border-pink-200 hover:shadow-pink-soft hover:translate-x-1 transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative w-11 h-11 rounded-full overflow-hidden border border-pink-100 flex-shrink-0">
                      <img src={u.avatarUrl || `https://i.pravatar.cc/150?img=${(i % 60) + 1}`} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-gray-900 text-sm truncate">
                        {`${u.firstName ?? ''} ${u.lastName ?? ''}`.trim()}
                      </p>
                      <p className="text-xs text-gray-400 truncate">@{u.username}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleFollowToggle(u)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold flex-shrink-0 active:scale-95 transition-all ${
                      u.isFollowing ? 'bg-gray-100 text-gray-600' : 'btn-primary-glow'
                    }`}
                  >
                    {u.isFollowing ? <UserCheck className="w-3.5 h-3.5" /> : <UserPlus className="w-3.5 h-3.5" />}
                    {u.isFollowing ? 'Đang theo dõi' : 'Theo dõi'}
                  </button>
                </motion.div>
              ))}
            </div>
          )
        ) : postsLoading ? (
          <div className="flex justify-center py-14">
            <Loader2 className="w-7 h-7 text-pink-500 animate-spin" />
          </div>
        ) : foundPosts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 py-16 text-center">
            <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center animate-float"
                 style={{ background: 'linear-gradient(135deg,#FCE4EC,#F3E5F5)' }}>
              <SearchIcon className="w-9 h-9 text-pink-400" />
            </div>
            <p className="text-gray-500 font-medium mb-1">Không tìm thấy bài viết nào</p>
            <p className="text-gray-400 text-sm">Thử đổi sang tab Người dùng hoặc từ khóa khác</p>
          </div>
        ) : (
          <div className="space-y-4">
            {foundPosts.map((p, i) => <PostCard key={p.id ?? i} post={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
