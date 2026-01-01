# SSbLive - Mạng xã hội hiện đại

<div align="center">

![SSbLive Logo](https://ui-avatars.com/api/?name=SSbLive&background=E91E63&color=fff&size=200&rounded=true)

**SSbLive** là một nền tảng mạng xã hội hiện đại được xây dựng với React.js, Next.js, Node.js và PostgreSQL, sử dụng tone màu hồng làm chủ đạo.

[![GitHub license](https://img.shields.io/github/license/DYBInh2k5/SSbLive)](https://github.com/DYBInh2k5/SSbLive/blob/main/LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/DYBInh2k5/SSbLive)](https://github.com/DYBInh2k5/SSbLive/stargazers)
[![GitHub issues](https://img.shields.io/github/issues/DYBInh2k5/SSbLive)](https://github.com/DYBInh2k5/SSbLive/issues)
[![CI/CD](https://github.com/DYBInh2k5/SSbLive/workflows/CI/CD%20Pipeline/badge.svg)](https://github.com/DYBInh2k5/SSbLive/actions)

[Demo Live](https://ssblive.vercel.app) • [Báo cáo Bug](https://github.com/DYBInh2k5/SSbLive/issues) • [Đóng góp](CONTRIBUTING.md)

</div>

## � pTính năng

### ✅ Đã hoàn thành
- **🔐 Authentication** - Đăng ký/Đăng nhập với JWT
- **📝 Posts System** - Tạo, chỉnh sửa, xóa bài viết
- **💖 Interactions** - Like, comment, share với real-time updates
- **�i Notifications** - Thông báo real-time qua Socket.io
- **�️ Medcia Upload** - Upload ảnh/video với Cloudinary
- **� User  Profiles** - Trang cá nhân với avatar và cover photo
- **� Searpch** - Tìm kiếm người dùng và bài viết
- **💬 Real-time Chat** - Tin nhắn tức thời
- **📱 Responsive Design** - Tối ưu cho mobile và desktop
- **🎨 Pink Theme** - Giao diện đẹp mắt với tone màu hồng

### 🔄 Đang phát triển
- **📹 Stories** - Bài viết 24 giờ
- **👥 Groups** - Nhóm và cộng đồng
- **📅 Events** - Tạo và quản lý sự kiện
- **🛒 Marketplace** - Mua bán trực tuyến

### 📋 Kế hoạch tương lai
- **📺 Live Streaming** - Phát trực tiếp
- **📞 Video Calls** - Gọi video nhóm
- **📱 Mobile App** - Ứng dụng di động
- **🤖 AI Features** - Gợi ý nội dung thông minh

## 🛠 Tech Stack

### Frontend
- **Next.js 14** - React framework
- **Tailwind CSS** - Styling với custom pink theme
- **Redux Toolkit** - State management
- **Framer Motion** - Animations
- **Socket.io Client** - Real-time communication
- **React Hook Form** - Form handling
- **React Hot Toast** - Notifications

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **PostgreSQL** - Database
- **Sequelize** - ORM
- **Socket.io** - Real-time communication
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Cloudinary** - Media storage

## 📦 Cài đặt

### Yêu cầu hệ thống
- Node.js 18+
- PostgreSQL 12+
- npm hoặc yarn

### 1. Clone repository
```bash
git clone <repository-url>
cd SSbLive
```

### 2. Setup Backend
```bash
cd backend
npm install

# Tạo file .env từ .env.example
cp .env.example .env

# Cấu hình database trong .env
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=ssblive_db
# DB_USER=postgres
# DB_PASSWORD=your_password
# JWT_SECRET=your_super_secret_jwt_key

# Tạo database
createdb ssblive_db

# Chạy server
npm run dev
```

### 3. Setup Frontend
```bash
cd frontend
npm install

# Tạo file .env.local từ .env.example
cp .env.example .env.local

# Cấu hình API URL
# NEXT_PUBLIC_API_URL=http://localhost:5000
# NEXT_PUBLIC_SOCKET_URL=http://localhost:5000

# Chạy development server
npm run dev
```

### 4. Truy cập ứng dụng
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Health check: http://localhost:5000/health

## 🎨 Design System

### Color Palette
```css
/* Primary Colors */
--primary-pink: #E91E63;        /* Material Pink 500 */
--primary-pink-light: #F8BBD9;  /* Light pink backgrounds */
--primary-pink-dark: #AD1457;   /* Dark variant */
--accent-pink: #FF4081;         /* Accent color */

/* Gradients */
--gradient-primary: linear-gradient(135deg, #E91E63 0%, #FF4081 100%);
--gradient-soft: linear-gradient(135deg, #F8BBD9 0%, #E1BEE7 100%);
```

### Components
- **Buttons**: Primary, Secondary, Ghost variants
- **Cards**: Post cards, Profile cards với pink theme
- **Inputs**: Custom styled với pink focus states
- **Navigation**: Sidebar và header với pink accents

## 📁 Cấu trúc dự án

```
SSbLive/
├── frontend/                    # Next.js Frontend
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── pages/             # Next.js pages
│   │   ├── store/             # Redux store
│   │   ├── services/          # API services
│   │   └── styles/            # Global styles
│   └── package.json
├── backend/                     # Node.js Backend
│   ├── src/
│   │   ├── routes/            # API routes
│   │   ├── models/            # Database models
│   │   ├── middleware/        # Custom middleware
│   │   └── config/            # Configuration
│   └── server.js
└── README.md
```

## 🔧 Scripts

### Backend
```bash
npm run dev      # Development server với nodemon
npm start        # Production server
npm test         # Chạy tests
```

### Frontend
```bash
npm run dev      # Development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # ESLint check
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Đăng ký
- `POST /api/auth/login` - Đăng nhập
- `GET /api/auth/me` - Lấy thông tin user hiện tại
- `POST /api/auth/logout` - Đăng xuất

### Posts
- `GET /api/posts` - Lấy danh sách bài viết
- `POST /api/posts` - Tạo bài viết mới
- `POST /api/posts/:id/like` - Like/Unlike bài viết
- `POST /api/posts/:id/comments` - Bình luận
- `DELETE /api/posts/:id` - Xóa bài viết

### Users
- `GET /api/users/search` - Tìm kiếm người dùng
- `GET /api/users/suggested` - Gợi ý kết bạn
- `GET /api/users/:id` - Lấy profile người dùng
- `PUT /api/users/profile` - Cập nhật profile

## 🔒 Bảo mật

- JWT authentication
- Password hashing với bcrypt
- Rate limiting cho API
- Input validation
- CORS configuration
- Helmet.js security headers

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly interface
- Optimized cho mobile và desktop

## 🚀 Deployment

### Frontend (Vercel)
```bash
npm run build
# Deploy to Vercel
```

### Backend (Railway/Heroku)
```bash
# Set environment variables
# Deploy to cloud platform
```

### Database
- PostgreSQL trên cloud (Railway, Supabase, AWS RDS)

## 🤝 Contributing

1. Fork repository
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Contact

- Email: contact@ssblive.com
- Website: https://ssblive.com
- GitHub: https://github.com/ssblive

## 🙏 Acknowledgments

- [Material Design](https://material.io/) - Color palette inspiration
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Next.js](https://nextjs.org/) - React framework
- [Socket.io](https://socket.io/) - Real-time communication