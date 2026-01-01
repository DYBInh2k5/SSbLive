'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiUsers, FiMessageCircle, FiCamera, FiVideo, FiStar } from 'react-icons/fi';
import AuthModal from '../auth/AuthModal';

const LandingPage = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'register'

  const features = [
    {
      icon: <FiUsers className="w-8 h-8" />,
      title: 'Kết nối bạn bè',
      description: 'Tìm kiếm và kết nối với bạn bè, gia đình và những người có cùng sở thích'
    },
    {
      icon: <FiMessageCircle className="w-8 h-8" />,
      title: 'Tin nhắn thời gian thực',
      description: 'Trò chuyện ngay lập tức với bạn bè qua tin nhắn, voice và video call'
    },
    {
      icon: <FiCamera className="w-8 h-8" />,
      title: 'Chia sẻ khoảnh khắc',
      description: 'Đăng ảnh, video và story để chia sẻ những khoảnh khắc đáng nhớ'
    },
    {
      icon: <FiVideo className="w-8 h-8" />,
      title: 'Live streaming',
      description: 'Phát trực tiếp và xem các buổi live stream từ cộng đồng'
    },
    {
      icon: <FiHeart className="w-8 h-8" />,
      title: 'Tương tác phong phú',
      description: 'Like, comment, share và react với nhiều emoji thú vị'
    },
    {
      icon: <FiStar className="w-8 h-8" />,
      title: 'Nhóm & Sự kiện',
      description: 'Tham gia nhóm theo sở thích và tạo các sự kiện cùng bạn bè'
    }
  ];

  const handleAuthClick = (mode) => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      {/* Header */}
      <header className="relative z-10 px-6 py-4">
        <nav className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2"
          >
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
              <FiHeart className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gradient-primary">SSbLive</span>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-4"
          >
            <button
              onClick={() => handleAuthClick('login')}
              className="btn-ghost"
            >
              Đăng nhập
            </button>
            <button
              onClick={() => handleAuthClick('register')}
              className="btn-primary"
            >
              Đăng ký
            </button>
          </motion.div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Kết nối và chia sẻ với{' '}
                <span className="text-gradient-primary">SSbLive</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Mạng xã hội hiện đại giúp bạn kết nối với bạn bè, chia sẻ khoảnh khắc 
                đáng nhớ và khám phá những điều thú vị mỗi ngày.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => handleAuthClick('register')}
                  className="btn-primary text-lg px-8 py-4"
                >
                  Bắt đầu ngay
                </button>
                <button
                  onClick={() => handleAuthClick('login')}
                  className="btn-secondary text-lg px-8 py-4"
                >
                  Đã có tài khoản?
                </button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="relative"
            >
              <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8">
                <div className="space-y-4">
                  {/* Mock post */}
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">A</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Anna Nguyen</h4>
                      <p className="text-sm text-gray-500">2 giờ trước</p>
                    </div>
                  </div>
                  <p className="text-gray-700">
                    Hôm nay thật tuyệt vời! Cảm ơn SSbLive đã giúp tôi kết nối với nhiều bạn mới 💕
                  </p>
                  <div className="bg-gradient-soft rounded-lg h-32 flex items-center justify-center">
                    <FiCamera className="w-8 h-8 text-pink-400" />
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center space-x-4">
                      <button className="flex items-center space-x-2 text-pink-500">
                        <FiHeart className="w-5 h-5" />
                        <span>24</span>
                      </button>
                      <button className="flex items-center space-x-2 text-gray-500">
                        <FiMessageCircle className="w-5 h-5" />
                        <span>8</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center shadow-pink-glow"
              >
                <FiHeart className="w-8 h-8 text-white" />
              </motion.div>
              
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 w-12 h-12 bg-accent-pink rounded-full flex items-center justify-center shadow-lg"
              >
                <FiMessageCircle className="w-6 h-6 text-white" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Tính năng nổi bật
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              SSbLive mang đến trải nghiệm mạng xã hội hoàn hảo với những tính năng hiện đại và thú vị
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-8 text-center hover-lift"
              >
                <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6 text-white">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-gradient-primary">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Sẵn sàng tham gia SSbLive?
            </h2>
            <p className="text-xl text-pink-100 mb-8 max-w-2xl mx-auto">
              Hàng triệu người đã tin tưởng SSbLive để kết nối và chia sẻ. 
              Hãy tham gia cộng đồng ngay hôm nay!
            </p>
            <button
              onClick={() => handleAuthClick('register')}
              className="bg-white text-pink-500 font-semibold px-8 py-4 rounded-lg text-lg hover:bg-pink-50 transform hover:-translate-y-1 transition-all duration-300 shadow-lg"
            >
              Tạo tài khoản miễn phí
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white px-6 py-12">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <FiHeart className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">SSbLive</span>
          </div>
          <p className="text-gray-400 mb-4">
            Kết nối mọi người, chia sẻ mọi khoảnh khắc
          </p>
          <p className="text-sm text-gray-500">
            © 2024 SSbLive. Tất cả quyền được bảo lưu.
          </p>
        </div>
      </footer>

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          mode={authMode}
          onClose={() => setShowAuthModal(false)}
          onSwitchMode={(mode) => setAuthMode(mode)}
        />
      )}
    </div>
  );
};

export default LandingPage;