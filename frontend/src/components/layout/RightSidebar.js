'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FiUserPlus, FiTrendingUp, FiCalendar, FiUsers } from 'react-icons/fi';
import { getSuggestedUsers } from '../../store/slices/usersSlice';

const RightSidebar = () => {
  const dispatch = useDispatch();
  const { suggestedUsers, loading } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(getSuggestedUsers());
  }, [dispatch]);

  const trendingTopics = [
    { tag: '#SSbLive', posts: '1.2k bài viết' },
    { tag: '#Photography', posts: '856 bài viết' },
    { tag: '#Travel', posts: '642 bài viết' },
    { tag: '#Food', posts: '423 bài viết' },
    { tag: '#Technology', posts: '389 bài viết' }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'SSbLive Community Meetup',
      date: '2024-02-15',
      time: '19:00',
      attendees: 45
    },
    {
      id: 2,
      title: 'Photography Workshop',
      date: '2024-02-18',
      time: '14:00',
      attendees: 23
    }
  ];

  return (
    <div className="space-y-6">
      {/* Suggested Users */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Gợi ý kết bạn
          </h3>
          <FiUserPlus className="w-5 h-5 text-gray-400" />
        </div>

        {loading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {suggestedUsers.slice(0, 3).map((user, index) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between"
              >
                <div className="flex items-center space-x-3">
                  <img
                    src={user.avatarUrl || '/default-avatar.png'}
                    alt={user.firstName}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium text-gray-900">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="text-sm text-gray-500">
                      @{user.username}
                    </p>
                  </div>
                </div>
                <button className="btn-primary text-sm px-3 py-1">
                  Kết bạn
                </button>
              </motion.div>
            ))}
            
            {suggestedUsers.length > 3 && (
              <button className="w-full text-center text-pink-500 hover:text-pink-600 font-medium text-sm py-2">
                Xem thêm
              </button>
            )}
          </div>
        )}
      </div>

      {/* Trending Topics */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Xu hướng
          </h3>
          <FiTrendingUp className="w-5 h-5 text-gray-400" />
        </div>

        <div className="space-y-3">
          {trendingTopics.map((topic, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <div>
                <p className="font-medium text-pink-600">
                  {topic.tag}
                </p>
                <p className="text-sm text-gray-500">
                  {topic.posts}
                </p>
              </div>
              <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Sự kiện sắp tới
          </h3>
          <FiCalendar className="w-5 h-5 text-gray-400" />
        </div>

        <div className="space-y-4">
          {upcomingEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-lg border border-gray-100 hover:border-pink-200 transition-colors cursor-pointer"
            >
              <h4 className="font-medium text-gray-900 mb-2">
                {event.title}
              </h4>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{event.date} • {event.time}</span>
                <div className="flex items-center space-x-1">
                  <FiUsers className="w-4 h-4" />
                  <span>{event.attendees}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <button className="w-full mt-4 text-center text-pink-500 hover:text-pink-600 font-medium text-sm py-2">
          Xem tất cả sự kiện
        </button>
      </div>

      {/* Quick Stats */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Thống kê
        </h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-gradient-soft rounded-lg">
            <p className="text-2xl font-bold text-pink-600">1.2k</p>
            <p className="text-sm text-gray-600">Bài viết hôm nay</p>
          </div>
          <div className="text-center p-3 bg-gradient-soft rounded-lg">
            <p className="text-2xl font-bold text-pink-600">856</p>
            <p className="text-sm text-gray-600">Người dùng online</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;