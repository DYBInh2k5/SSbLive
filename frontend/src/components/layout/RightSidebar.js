'use client';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { UserPlus, TrendingUp, Flame } from 'lucide-react';
import { getSuggestedUsers } from '../../store/slices/usersSlice';
import api from '../../services/api';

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

const FALLBACK_SUGGESTIONS = [
  { id: 1, firstName: 'Ngọc', lastName: 'Trinh', username: 'ngoctrinh', mutual: 5, img: 15 },
  { id: 2, firstName: 'Văn',  lastName: 'Hùng',  username: 'vanhung',   mutual: 3, img: 16 },
  { id: 3, firstName: 'Thúy', lastName: 'Hằng',  username: 'thuyhang',  mutual: 8, img: 17 },
];

const RightSidebar = () => {
  const dispatch = useDispatch();
  const { suggestedUsers, loading } = useSelector((state) => state.users);
  const [followed, setFollowed] = useState({});

  useEffect(() => {
    dispatch(getSuggestedUsers());
  }, [dispatch]);

  const displayUsers = suggestedUsers.length > 0
    ? suggestedUsers.slice(0, 4)
    : FALLBACK_SUGGESTIONS;

  const handleFollow = (id) => {
    setFollowed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-4">

      {/* ── Suggested friends ── */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 text-sm">Gợi ý kết bạn</h3>
          <UserPlus className="w-4 h-4 text-gray-400" />
        </div>

        {loading ? (
          <div className="space-y-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-3 animate-pulse">
                <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3 bg-gray-200 rounded w-2/3" />
                  <div className="h-2.5 bg-gray-200 rounded w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {displayUsers.map((u, i) => {
              const id = u.id ?? u._id ?? i;
              const avatarSrc = u.avatarUrl || `https://i.pravatar.cc/150?img=${u.img ?? (i + 15)}`;
              const name = `${u.firstName ?? ''} ${u.lastName ?? ''}`.trim();
              const mutual = u.mutual ?? u.mutualFriends ?? 0;
              return (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden border border-pink-100 flex-shrink-0">
                      <img src={avatarSrc} alt={name} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-gray-900 text-sm truncate">{name}</p>
                      {mutual > 0 && (
                        <p className="text-xs text-gray-400">{mutual} bạn chung</p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => handleFollow(id)}
                    className={`flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-200 ${
                      followed[id]
                        ? 'bg-gray-100 text-gray-600'
                        : 'text-white'
                    }`}
                    style={!followed[id] ? { background: 'linear-gradient(135deg,#E91E63,#FF4081)' } : {}}
                  >
                    {followed[id] ? 'Đã theo dõi' : 'Theo dõi'}
                  </button>
                </motion.div>
              );
            })}
          </div>
        )}

        <button className="w-full mt-3 text-center text-pink-500 text-xs font-semibold hover:text-pink-600 transition-colors py-1.5">
          Xem tất cả gợi ý
        </button>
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
              <div>
                <p className="font-medium text-pink-600 text-sm group-hover:text-pink-700">{t.tag}</p>
                <p className="text-xs text-gray-400">{t.count} bài viết</p>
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
