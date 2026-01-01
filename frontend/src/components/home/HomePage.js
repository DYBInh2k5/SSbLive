'use client';

import { motion } from 'framer-motion';
import { FiHome, FiUsers, FiMessageCircle, FiSettings, FiHeart } from 'react-icons/fi';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                <FiHeart className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gradient-primary">SSbLive</span>
            </div>
            
            {/* Search */}
            <div className="flex-1 max-w-lg mx-8">
              <input
                type="text"
                placeholder="Tìm kiếm bạn bè, bài viết..."
                className="input-search"
              />
            </div>
            
            {/* User menu */}
            <div className="flex items-center space-x-4">
              <button className="btn-icon">
                <FiMessageCircle className="w-6 h-6" />
              </button>
              <button className="btn-icon">
                <FiUsers className="w-6 h-6" />
              </button>
              <button className="btn-icon">
                <FiSettings className="w-6 h-6" />
              </button>
              <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">U</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <nav className="space-y-2">
                <a href="#" className="nav-link active">
                  <FiHome className="w-5 h-5" />
                  <span>Trang chủ</span>
                </a>
                <a href="#" className="nav-link">
                  <FiUsers className="w-5 h-5" />
                  <span>Bạn bè</span>
                </a>
                <a href="#" className="nav-link">
                  <FiMessageCircle className="w-5 h-5" />
                  <span>Tin nhắn</span>
                </a>
                <a href="#" className="nav-link">
                  <FiSettings className="w-5 h-5" />
                  <span>Cài đặt</span>
                </a>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Create Post */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-post mb-6"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">U</span>
                </div>
                <input
                  type="text"
                  placeholder="Bạn đang nghĩ gì?"
                  className="flex-1 bg-gray-100 rounded-full px-4 py-3 focus:bg-white focus:ring-2 focus:ring-pink-100 outline-none transition-all"
                />
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-4">
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-pink-500 transition-colors">
                    <span>📷</span>
                    <span>Ảnh/Video</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-pink-500 transition-colors">
                    <span>😊</span>
                    <span>Cảm xúc</span>
                  </button>
                </div>
                <button className="btn-primary">
                  Đăng bài
                </button>
              </div>
            </motion.div>

            {/* Posts Feed */}
            <div className="space-y-6">
              {/* Sample Post 1 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="card-post"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">A</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Anna Nguyen</h4>
                    <p className="text-sm text-gray-500">2 giờ trước</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">
                  Hôm nay thật tuyệt vời! Cảm ơn SSbLive đã giúp tôi kết nối với nhiều bạn mới 💕
                </p>
                <div className="bg-gradient-soft rounded-lg h-48 flex items-center justify-center mb-4">
                  <span className="text-pink-400 text-lg">📷 Hình ảnh</span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-6">
                    <button className="flex items-center space-x-2 text-gray-500 hover:text-pink-500 transition-colors">
                      <FiHeart className="w-5 h-5" />
                      <span>24</span>
                    </button>
                    <button className="flex items-center space-x-2 text-gray-500 hover:text-pink-500 transition-colors">
                      <FiMessageCircle className="w-5 h-5" />
                      <span>8</span>
                    </button>
                  </div>
                  <button className="text-gray-500 hover:text-pink-500 transition-colors">
                    Chia sẻ
                  </button>
                </div>
              </motion.div>

              {/* Sample Post 2 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="card-post"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">B</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Bình Trần</h4>
                    <p className="text-sm text-gray-500">4 giờ trước</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">
                  Cuối tuần vui vẻ cùng gia đình! 🏖️ #weekend #family
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-6">
                    <button className="flex items-center space-x-2 text-gray-500 hover:text-pink-500 transition-colors">
                      <FiHeart className="w-5 h-5" />
                      <span>15</span>
                    </button>
                    <button className="flex items-center space-x-2 text-gray-500 hover:text-pink-500 transition-colors">
                      <FiMessageCircle className="w-5 h-5" />
                      <span>3</span>
                    </button>
                  </div>
                  <button className="text-gray-500 hover:text-pink-500 transition-colors">
                    Chia sẻ
                  </button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* Trending */}
              <div className="card p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Xu hướng</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">#SSbLive</span>
                    <span className="text-xs text-gray-400">1.2k bài viết</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">#Weekend</span>
                    <span className="text-xs text-gray-400">856 bài viết</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">#Photography</span>
                    <span className="text-xs text-gray-400">642 bài viết</span>
                  </div>
                </div>
              </div>

              {/* Suggested Friends */}
              <div className="card p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Gợi ý kết bạn</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">C</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">Chi Nguyễn</p>
                        <p className="text-xs text-gray-500">5 bạn chung</p>
                      </div>
                    </div>
                    <button className="btn-primary text-sm px-3 py-1">
                      Kết bạn
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">D</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">Dũng Lê</p>
                        <p className="text-xs text-gray-500">3 bạn chung</p>
                      </div>
                    </div>
                    <button className="btn-primary text-sm px-3 py-1">
                      Kết bạn
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;