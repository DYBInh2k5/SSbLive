<div align="center">

<img src="frontend/public/logo-horizontal.svg" width="420" alt="SSbLive logo" />

# SSbLive

**Mạng xã hội hiện đại với tone màu hồng — đã chạy thực tế trên production**

[Live Demo](https://frontend-ten-theta-46.vercel.app) ·
[API Health](https://backend-eta-livid-3qpedlk11g.vercel.app/health) ·
[Repo](https://github.com/DYBInh2k5/SSbLive) ·
[Hướng dẫn triển khai](DEPLOYMENT.md)

![CI/CD](https://img.shields.io/badge/deploy-Vercel-black?logo=vercel)
![Database](https://img.shields.io/badge/database-Neon-00E599?logo=neon)
![Media](https://img.shields.io/badge/media-Cloudinary-3448C5)
![License](https://img.shields.io/badge/license-MIT-blue)

</div>

---

## Tổng quan

SSbLive là nền tảng mạng xã hội fullstack: đăng ký/đăng nhập JWT, feed bài viết, like /
comment / share, upload ảnh/video lên Cloudinary, theo dõi người dùng, chat hai chiều,
thông báo và tìm kiếm — tất cả lưu trữ thật trên PostgreSQL (Neon), đã deploy toàn bộ
lên Vercel với CI/CD tự động từ GitHub.

## Tính năng

### Hoạt động trên production
- **Xác thực JWT** — đăng ký, đăng nhập, làm mới token, khôi phục phiên đăng nhập
- **Bài viết** — soạn nội dung, đính kèm nhiều ảnh/video (upload trực tiếp Cloudinary kèm progress), cấu hình quyền riêng tư
- **Tương tác** — like (optimistic update), bình luận, chia sẻ, lưu bài
- **Theo dõi** — follow/unfollow, gợi ý người dùng, số liệu thống kê profile
- **Chat** — hội thoại hai chiều, đánh dấu đã đọc, danh sách hội thoại
- **Thông báo** — tự sinh khi có lượt like / comment / follow mới, badge số chưa đọc
- **Tìm kiếm** — cả người dùng lẫn nội dung bài viết
- **Trang cá nhân & cài đặt** — xem profile bất kỳ ai, sửa thông tin, đổi ảnh đại diện / ảnh bìa

### Đang phát triển
- Stories 24 giờ (giao diện đã có khung)
- Nhóm và sự kiện
- Marketplace

## Kiến trúc production

```
GitHub (main push)
   └──> Vercel CI/CD — deploy đồng thời 2 project
          ├── frontend/  → Next.js 14 App Router     → frontend-ten-theta-46.vercel.app
          └── backend/   → Express serverless API    → backend-eta-livid-3qpedlk11g.vercel.app
                          ├── Neon PostgreSQL (pooler) — ssblive-db, region Singapore
                          └── Cloudinary — lưu trữ ảnh/video
```

Chi tiết biến môi trường và quy trình làm việc với nhánh: xem [DEPLOYMENT.md](DEPLOYMENT.md).

## Tech stack

| Layer | Công nghệ |
|---|---|
| Frontend | Next.js 14 (App Router), React 18, Redux Toolkit, Tailwind CSS, Framer Motion, lucide-react |
| Backend | Node.js, Express, Sequelize 6 |
| Database | PostgreSQL (Neon, pooled connection) |
| Realtime | Polling tin nhắn 4s (Socket.io không chạy trên serverless) |
| Auth | JWT + bcrypt, rate limiting |
| Media | Multer + Cloudinary |
| Infra | Vercel (CI/CD từ GitHub), Neon, Cloudinary |

## Chạy local

Yêu cầu: Node 18+, npm 9+.

```bash
git clone https://github.com/DYBInh2k5/SSbLive.git
cd SSbLive
```

**Backend:**
```bash
cd backend
npm install
cp .env.example .env
# Điền DATABASE_URL (Neon pooled), JWT_SECRET, CLOUDINARY_*
npm run dev    # http://localhost:5000
```

**Frontend:**
```bash
cd frontend
npm install
cp .env.example .env.local
# NEXT_PUBLIC_API_URL=http://localhost:5000
npm run dev    # http://localhost:3000
```

## API chính

| Method | Endpoint | Mô tả |
|---|---|---|
| POST | `/api/auth/register` | Đăng ký |
| POST | `/api/auth/login` | Đăng nhập |
| GET | `/api/auth/me` | Thông tin user hiện tại |
| GET | `/api/posts` | Feed (phân trang, gắn author + isLiked) |
| POST | `/api/posts` | Tạo bài viết (mediaUrls từ Cloudinary) |
| POST | `/api/posts/:id/like` | Like/unlike |
| GET/POST | `/api/posts/:id/comments` | Xem/thêm bình luận |
| GET | `/api/posts/search?q=` | Tìm bài viết |
| GET | `/api/posts/user/:userId` | Bài viết của một user |
| GET | `/api/users/search?q=` | Tìm người dùng |
| GET | `/api/users/suggested` | Gợi ý theo dõi |
| POST/DELETE | `/api/users/:id/follow` · `/unfollow` | Theo dõi / bỏ theo dõi |
| GET | `/api/messages/conversations` | Danh sách hội thoại |
| POST | `/api/messages/send` | Gửi tin nhắn |
| GET | `/api/notifications` · `/unread-count` | Thông báo |

Toàn bộ response theo cấu trúc thống nhất `{ success, message, ...data }`.

## Cấu trúc repo

```
SSbLive/
├── frontend/
│   └── src/
│       ├── app/                 # App Router: /, /profile, /messages, /search, /settings
│       ├── components/          # landing, home, feed, post, layout, notifications, auth...
│       ├── store/slices/        # auth, posts, users, notifications, ui (Redux Toolkit)
│       └── services/            # axios instance + endpoint map
├── backend/
│   ├── api/index.js             # Entry serverless cho Vercel
│   ├── server.js                # Entry dev/self-hosted (kèm Socket.io)
│   └── src/
│       ├── app.js               # Express app factory
│       ├── models/              # User, Post, Comment, Like, Follow, Conversation,
│       │                        # Message, Notification + associations
│       ├── routes/              # auth, users, posts, messages, notifications, upload
│       ├── services/             # postsService, notificationService
│       └── middleware/           # auth (JWT), upload (multer + Cloudinary)
├── DEPLOYMENT.md                # Kiến trúc deploy + CI/CD
└── README.md
```

## Bảo mật

- JWT + bcrypt, middleware `auth` / `optionalAuth` / `adminAuth`
- Helmet, CORS whitelist theo `APP_URL`, rate limit toàn API và riêng route auth
- Input validation bằng express-validator ở mọi route ghi dữ liệu
- Password/secret không bao giờ nằm trong response

## Đóng góp

1. Tạo nhánh `feature/ten-tinh-nang` từ `main`
2. Commit theo chuẩn Conventional Commits (`feat:`, `fix:`, `docs:`...)
3. Push — Vercel tự tạo preview deployment cho nhánh
4. Mở Pull Request vào `main`; khi merge, production tự deploy

## License

MIT — xem [LICENSE](LICENSE).
