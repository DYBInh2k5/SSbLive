'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Heart,
  Users,
  MessageCircle,
  Camera,
  Video,
  Star,
  Zap,
  Globe,
  ArrowRight,
  Play,
  Check,
  Share2,
  Quote,
} from 'lucide-react';
import AuthModal from '../auth/AuthModal';
import { AUTH_MODES } from '../../constants/auth';

/* ── Animated counter ───────────────────────────── */
function CountUp({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ── Star rating ────────────────────────────────── */
function Stars({ n = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: n }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

/* ── Main component ─────────────────────────────── */
const LandingPage = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState(AUTH_MODES.LOGIN);

  const handleAuthClick = (mode) => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  const features = [
    {
      icon: <Users className="w-7 h-7" />,
      title: 'Kết nối bạn bè',
      description: 'Tìm kiếm và kết nối với bạn bè, gia đình và những người có cùng sở thích trên toàn thế giới.',
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      icon: <MessageCircle className="w-7 h-7" />,
      title: 'Tin nhắn thời gian thực',
      description: 'Trò chuyện ngay lập tức với bạn bè qua tin nhắn, voice và video call chất lượng cao.',
      gradient: 'from-orange-400 to-amber-500',
    },
    {
      icon: <Camera className="w-7 h-7" />,
      title: 'Chia sẻ khoảnh khắc',
      description: 'Đăng ảnh, video và story đẹp để chia sẻ những khoảnh khắc đáng nhớ cùng mọi người.',
      gradient: 'from-violet-500 to-purple-600',
    },
    {
      icon: <Video className="w-7 h-7" />,
      title: 'Live Streaming',
      description: 'Phát trực tiếp và xem các buổi live stream sôi động từ cộng đồng mọi lúc mọi nơi.',
      gradient: 'from-blue-500 to-indigo-500',
    },
    {
      icon: <Zap className="w-7 h-7" />,
      title: 'Tương tác phong phú',
      description: 'Like, comment, share và react với nhiều emoji thú vị — phản hồi cảm xúc thật tự nhiên.',
      gradient: 'from-cyan-400 to-sky-500',
    },
    {
      icon: <Globe className="w-7 h-7" />,
      title: 'Nhóm & Sự kiện',
      description: 'Tham gia nhóm theo sở thích và tạo các sự kiện offline/online cùng bạn bè dễ dàng.',
      gradient: 'from-yellow-400 to-amber-400',
    },
  ];

  const testimonials = [
    {
      avatar: 'https://i.pravatar.cc/150?img=1',
      name: 'Nguyễn Thị Hoa',
      role: 'Content Creator',
      text: 'SSbLive đã thay đổi hoàn toàn cách tôi kết nối với khán giả. Giao diện đẹp, dễ dùng và cực kỳ nhanh!',
    },
    {
      avatar: 'https://i.pravatar.cc/150?img=2',
      name: 'Trần Minh Khoa',
      role: 'Photographer',
      text: 'Tính năng chia sẻ ảnh của SSbLive vượt trội hơn hẳn các nền tảng khác. Màu sắc, bố cục — hoàn hảo!',
    },
    {
      avatar: 'https://i.pravatar.cc/150?img=3',
      name: 'Lê Thúy Linh',
      role: 'Travel Blogger',
      text: 'Tôi đã kết nối được với hàng nghìn người yêu du lịch nhờ SSbLive. Cộng đồng ở đây thật tuyệt vời!',
    },
  ];

  const stats = [
    { label: 'Người dùng', value: 10, suffix: 'M+', unit: '' },
    { label: 'Bài viết', value: 50, suffix: 'M+', unit: '' },
    { label: 'Quốc gia', value: 100, suffix: '+', unit: '' },
  ];

  const footerLinks = {
    'Sản phẩm': ['Tính năng', 'Bảo mật', 'Doanh nghiệp', 'Giá cả'],
    'Công ty': ['Về chúng tôi', 'Blog', 'Tuyển dụng', 'Báo chí'],
    'Hỗ trợ': ['Trung tâm trợ giúp', 'Điều khoản', 'Quyền riêng tư', 'Liên hệ'],
  };

  const NOISE_URI =
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E\")";

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">

      {/* ── NAV ─────────────────────────────────────── */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-glass border-b border-pink-100/60">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                 style={{ background: 'linear-gradient(135deg,#E91E63,#FF4081)' }}>
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="text-xl font-bold text-gradient-primary inline-flex items-center">SSbLive</span>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse-soft"
                  style={{ background: 'linear-gradient(135deg,#E91E63,#FF4081)' }} aria-hidden="true" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <button
              onClick={() => handleAuthClick(AUTH_MODES.LOGIN)}
              className="hidden sm:block text-gray-700 font-medium px-4 py-2 rounded-xl hover:bg-pink-50 hover:text-pink-600 transition-all duration-200"
            >
              Đăng nhập
            </button>
            <button
              onClick={() => handleAuthClick(AUTH_MODES.REGISTER)}
              className="btn-primary-glow py-2.5 px-5 text-sm rounded-xl"
            >
              Đăng ký miễn phí
            </button>
          </motion.div>
        </div>
      </header>

      {/* ── HERO ────────────────────────────────────── */}
      <section className="relative pt-28 pb-20 px-6 overflow-hidden"
               style={{
                 background:
                   'radial-gradient(1100px 600px at 15% 0%, rgba(233,30,99,0.35), transparent 60%),' +
                   'radial-gradient(900px 500px at 85% 90%, rgba(255,64,129,0.28), transparent 60%),' +
                   'linear-gradient(135deg, #1A0B2E 0%, #2A0E4F 35%, #8b1a4a 100%)',
               }}>
        {/* Orbs mờ chuyển động chậm */}
        <motion.div
          animate={{ y: [0, -26, 0], x: [0, 14, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-6 left-4 w-96 h-96 rounded-full blur-3xl opacity-30 pointer-events-none"
          style={{ background: 'radial-gradient(circle,#E91E63,transparent)' }}
        />
        <motion.div
          animate={{ y: [0, 22, 0], x: [0, -16, 0] }}
          transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 right-0 w-80 h-80 rounded-full blur-3xl opacity-25 pointer-events-none"
          style={{ background: 'radial-gradient(circle,#9c27b0,transparent)' }}
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 left-1/2 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ background: 'radial-gradient(circle,#FF4081,transparent)' }}
        />

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Left copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm text-pink-200 mb-6 backdrop-blur-sm">
              <Zap className="w-3.5 h-3.5" />
              Mạng xã hội thế hệ mới ✨
            </div>
            <h1 className="text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Kết nối &amp; chia sẻ{' '}
              <span className="gradient-text-glow">không giới hạn</span>
            </h1>
            <p className="text-lg text-pink-100/80 mb-8 leading-relaxed max-w-lg">
              SSbLive mang đến trải nghiệm mạng xã hội hoàn toàn mới — kết nối thật, cảm xúc thật,
              khoảnh khắc thật cùng hàng triệu người trên toàn thế giới.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => handleAuthClick(AUTH_MODES.REGISTER)}
                className="btn-primary-glow gap-2 text-base px-7 py-4 rounded-xl"
              >
                Bắt đầu ngay
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => handleAuthClick(AUTH_MODES.LOGIN)}
                className="inline-flex items-center justify-center gap-2 font-semibold text-base px-7 py-4 rounded-xl text-white bg-white/10 border border-white/25 hover:bg-white/20 transition-all duration-300"
              >
                <Play className="w-4 h-4 fill-white" />
                Xem demo
              </button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-pink-200/70 text-sm">
              {['Miễn phí mãi mãi', 'Không quảng cáo rác', 'Bảo mật tuyệt đối'].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-pink-400" />
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right mock phone */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex justify-center"
          >
            <div className="relative w-72 lg:w-80 rotate-[3deg] hover:rotate-0 transition-transform duration-500 ease-out">
              {/* Phone frame */}
              <div className="relative rounded-[2.5rem] overflow-hidden border-4 border-white/20 shadow-2xl"
                   style={{ boxShadow: '0 30px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.1)' }}>
                <img
                  src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80"
                  alt="SSbLive app preview"
                  className="w-full h-auto"
                />
                {/* Overlay shimmer */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>

              {/* Floating like card */}
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-8 top-16 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-full overflow-hidden">
                  <img src="https://i.pravatar.cc/150?img=5" alt="" className="w-full h-full object-cover" />
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-gray-800">Minh Anh</p>
                  <p className="text-pink-500">đã thích ảnh của bạn ❤️</p>
                </div>
              </motion.div>

              {/* Floating comment card */}
              <motion.div
                animate={{ y: [6, -10, 6] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-4 bottom-40 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white flex-shrink-0"
                     style={{ background: 'linear-gradient(135deg,#2196F3,#64B5F6)' }}>
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-gray-800">12 bình luận mới</p>
                  <p className="text-gray-400">trên bài viết của bạn</p>
                </div>
              </motion.div>

              {/* Floating friends card */}
              <motion.div
                animate={{ y: [8, -8, 8] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-10 bottom-20 bg-white rounded-2xl shadow-xl px-4 py-3"
              >
                <p className="text-xs font-semibold text-gray-700 mb-2">Bạn mới 🎉</p>
                <div className="flex -space-x-2">
                  {[6, 7, 8].map((n) => (
                    <img key={n} src={`https://i.pravatar.cc/150?img=${n}`} alt=""
                         className="w-7 h-7 rounded-full border-2 border-white object-cover" />
                  ))}
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-pink-500 flex items-center justify-center text-white text-xs font-bold">
                    +5
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── STATS BAR ───────────────────────────────── */}
      <section className="py-14 px-6 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto card-glass rounded-2xl px-6 py-8">
          <div className="grid grid-cols-3 items-center gap-0">
            {stats.map(({ label, value, suffix }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`text-center px-2 ${i > 0 ? 'border-l border-gray-100' : ''}`}
              >
                <p className="text-4xl lg:text-5xl font-extrabold text-gradient-primary leading-none mb-2">
                  <CountUp target={value} suffix={suffix} />
                </p>
                <p className="text-gray-500 font-medium">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES GRID ───────────────────────────── */}
      <section className="py-24 px-6 bg-gray-50/60">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-pink-500 uppercase tracking-wider">Tính năng</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Tất cả những gì bạn cần</h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">
              SSbLive tích hợp đầy đủ công cụ kết nối, sáng tạo và giải trí trong một nền tảng duy nhất.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group bg-gradient-to-b from-white to-white hover:from-pink-50/70 hover:to-white rounded-2xl p-7 border border-gray-100 hover:border-pink-200 hover:shadow-pink-soft cursor-default transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LIFESTYLE IMAGE STRIP ───────────────────── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold text-pink-500 uppercase tracking-wider">Cộng đồng</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-5">
              Kết nối thật, cảm xúc thật
            </h2>
            <p className="text-gray-500 leading-relaxed mb-6">
              Hơn 10 triệu người đã chọn SSbLive để chia sẻ những khoảnh khắc ý nghĩa trong cuộc sống —
              từ những bữa sáng bình yên đến những chuyến phiêu lưu khó quên.
            </p>
            <ul className="space-y-3">
              {[
                'Chia sẻ ảnh và video chất lượng cao',
                'Stories 24h phong phú với sticker & filter',
                'Reels ngắn vui nhộn, trending mỗi ngày',
                'Live stream kết nối trực tiếp với fans',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-700">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                       style={{ background: 'linear-gradient(135deg,#E91E63,#FF4081)' }}>
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80"
              alt="Friends"
              className="rounded-2xl object-cover h-56 w-full hover:scale-[1.03] transition-transform duration-500"
            />
            <img
              src="https://images.unsplash.com/photo-1543269865-cbf427effbad?w=600&q=80"
              alt="Community"
              className="rounded-2xl object-cover h-56 w-full mt-8 hover:scale-[1.03] transition-transform duration-500"
            />
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ────────────────────────────── */}
      <section className="py-24 px-6 bg-gray-50/60">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-sm font-semibold text-pink-500 uppercase tracking-wider">Người dùng nói gì</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2">Hàng triệu người tin tưởng</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-pink-soft hover:border-pink-200 transition-all duration-300 overflow-hidden ${
                  i % 2 === 1 ? 'md:translate-y-4' : ''
                }`}
              >
                <Quote className="absolute -top-2 -left-1 w-20 h-20 text-pink-100 pointer-events-none select-none" />
                <div className="relative">
                  <Stars />
                  <p className="text-gray-600 leading-relaxed mt-4 mb-6 text-sm">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <img src={t.avatar} alt={t.name}
                         className="w-11 h-11 rounded-full object-cover border-2 border-pink-100" />
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                      <p className="text-gray-400 text-xs">{t.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ─────────────────────────────── */}
      <section className="py-24 px-6 relative overflow-hidden"
               style={{ background: 'linear-gradient(135deg,#AD1457 0%,#E91E63 50%,#FF4081 100%)' }}>
        <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none"
             style={{ backgroundImage: NOISE_URI }} />
        <div className="absolute inset-0 opacity-10"
             style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #fff 1px, transparent 1px), radial-gradient(circle at 80% 80%, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="relative max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm mb-6 animate-float">
              <Heart className="w-8 h-8 text-white fill-white" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-5 drop-shadow-lg">
              Sẵn sàng tham gia SSbLive?
            </h2>
            <p className="text-xl text-pink-100 mb-8 max-w-xl mx-auto">
              Hàng triệu người đã tin tưởng SSbLive. Hãy tham gia ngay hôm nay — hoàn toàn miễn phí!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => handleAuthClick(AUTH_MODES.REGISTER)}
                className="inline-flex items-center justify-center gap-2 bg-white text-pink-600 font-bold px-8 py-4 rounded-xl text-lg hover:bg-pink-50 transition-all duration-300 hover:-translate-y-0.5 shadow-[0_12px_36px_rgba(0,0,0,0.25)]"
              >
                Tạo tài khoản miễn phí
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => handleAuthClick(AUTH_MODES.LOGIN)}
                className="inline-flex items-center justify-center gap-2 bg-white/15 border border-white/30 text-white font-semibold px-8 py-4 rounded-xl text-lg hover:bg-white/25 transition-all duration-300"
              >
                Đăng nhập
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────── */}
      <footer className="bg-gray-950 text-gray-400 px-6 pt-16 pb-8">
        <div className="h-1 w-full rounded-full mb-10"
             style={{ background: 'linear-gradient(90deg,transparent,#E91E63,#FF4081,transparent)' }} />
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                     style={{ background: 'linear-gradient(135deg,#E91E63,#FF4081)' }}>
                  <Heart className="w-5 h-5 text-white fill-white" />
                </div>
                <span className="text-xl font-bold text-white">SSbLive</span>
              </div>
              <p className="text-sm leading-relaxed mb-5">
                Kết nối mọi người, chia sẻ mọi khoảnh khắc — SSbLive là mạng xã hội dành cho thế hệ mới.
              </p>
              <div className="flex gap-3">
                {[Share2, Share2, Share2].map((Icon, i) => (
                  <button key={i}
                    className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition-colors">
                    <Icon className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>
            {/* Links */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-white font-semibold mb-4">{title}</h4>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm hover:text-pink-400 transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
            <p>© 2024 SSbLive. Tất cả quyền được bảo vệ.</p>
            <p className="flex items-center gap-1">
              Được xây dựng với <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500 mx-0.5" /> bởi đội ngũ SSbLive
            </p>
          </div>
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
