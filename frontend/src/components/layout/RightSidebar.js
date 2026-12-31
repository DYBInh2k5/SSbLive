'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { UserPlus, TrendingUp, Flame, UserCheck } from 'lucide-react';
import { getSuggestedUsers, followUser, unfollowUser } from '../../store/slices/usersSlice';

const TRENDING = [
  { tag: '#SSbLive',      count: '1.2k' },
  { tag: '#Photography',  count: '856'  },
  { tag: '#Travel',       count: '642'  },
  { tag: '#Food',         count: '421'  },
  { tag: '#Technology',   count: '389'  },
];

const ONLINE_FRIENDS = [
  { img: 11, name: 'Lan Anh' },
  { img: 12, name: 'Minh Tú' },
  { img: 13, name: 'Hải Nam' },
  { img: 14, name: 'Thanh Hà' },
];

const RightSidebar = () => {
  const dispatch = useDispatch();
  const { suggestedUsers, loading } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(getSuggestedUsers());
  }, [dispatch]);

  const handleFollowToggle = async (u) => {
    const id = u.id ?? u._id;
    if (!id) return;
    if (u.isFollowing) {
      await dispatch(unfollowUser(id));
    } else {
      await dispatch(followUser(id));
    }
    // Refresh danh sách gợi ý
    dispatch(getSuggestedUsers());
  };

  return (
    <div className="space-y-4">

      {/* ── Suggested friends ── */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 text-sm">Gợi ý kết bạn</h3>
          <UserPlus className="w-4 h-4 text-gray-400" />
        </div>

        {loading && suggestedUsers.length === 0 ? (
          <div className="space-y-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full shimmer flex-shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3 shimmer rounded w-2/3" />
                  <div className="h-2.5 shimmer rounded w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ) : suggestedUsers.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-4">Bạn đã theo dõi tất cả mọi người 🎉</p>
        ) : (
          <div className="space-y-3">
            {suggestedUsers.slice(0, 4).map((u, i) => {
              const id = u.id ?? u._id ?? i;
              const avatarSrc = u.avatarUrl || `https://i.pravatar.cc/150?img=${(i % 60) + 15}`;
              const name = `${u.firstName ?? ''} ${u.lastName ?? ''}`.trim();
              const isFollowing = !!u.isFollowing;
              return (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center justify-between gap-3 rounded-xl p-2 -mx-2 hover:bg-pink-50/70 transition-colors group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden border border-pink-100 flex-shrink-0 group-hover:scale-105 transition-transform duration-200">
                      <img src={avatarSrc} alt={name} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-gray-900 text-sm truncate">{name}</p>
                      <p className="text-xs text-gray-400 truncate">
                        {u.followersCount > 0 ? `${u.followersCount} người theo dõi` : `@${u.username}`}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleFollowToggle(u)}
                    className={`flex-shrink-0 flex items-center gap-1.5 text-xs font-semibold rounded-lg py-1.5 px-3 transition-all duration-200 active:scale-95 ${
                      isFollowing ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' : 'btn-primary-glow'
                    }`}
                  >
                    {isFollowing ? <UserCheck className="w-3.5 h-3.5" /> : <UserPlus className="w-3.5 h-3.5" />}
                    {isFollowing ? 'Đã theo dõi' : 'Theo dõi'}
                  </button>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Trending hashtags ── */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 text-sm">Xu hướng</h3>
          <TrendingUp className="w-4 h-4 text-gray-400" />
        </div>
        <div className="space-y-2.5">
          {TRENDING.map((t, i) => (
            <motion.div
              key={t.tag}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              className="flex items-center justify-between p-2.5 rounded-xl hover:bg-pink-50 cursor-pointer transition-colors group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {i === 0 && (
                  <span className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: 'linear-gradient(135deg,#FF9800,#FFC107)' }}>
                    <Flame className="w-3.5 h-3.5 text-white" />
                  </span>
                )}
                <div className="min-w-0">
                  <p className="font-medium text-pink-600 text-sm group-hover:text-pink-700 truncate">{t.tag}</p>
                  <p className="text-xs text-gray-400">{t.count} bài viết</p>
                </div>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-pink-300 group-hover:bg-pink-500 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Online friends ── */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <div className="flex items-center gap-2 mb-4">
          <Flame className="w-4 h-4 text-orange-500" />
          <h3 className="font-semibold text-gray-900 text-sm">Đang online</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {ONLINE_FRIENDS.map((f) => (
            <div key={f.img} className="relative cursor-pointer group" title={f.name}>
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm group-hover:scale-110 transition-transform duration-200">
                <img
                  src={`https://i.pravatar.cc/150?img=${f.img}`}
                  alt={f.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full" />
            </div>
          ))}
          <div className="w-10 h-10 rounded-full border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-400 text-xs font-semibold cursor-pointer hover:border-pink-300 hover:text-pink-500 transition-colors">
            +12
          </div>
        </div>
      </div>

    </div>
  );
};

export default RightSidebar;
