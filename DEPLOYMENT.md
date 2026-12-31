# SSbLive — Triển khai & CI/CD

## Kiến trúc production

| Thành phần | Nền tảng | URL |
|---|---|---|
| Frontend (Next.js 14) | Vercel | https://frontend-ten-theta-46.vercel.app |
| Backend API (Express) | Vercel serverless | https://backend-eta-livid-3qpedlk11g.vercel.app |
| Database (PostgreSQL) | Neon — `ssblive-db` | region `aws-ap-southeast-1` |
| Media (ảnh/video) | Cloudinary | cloud `datppeuru` |

## CI/CD — push GitHub là tự deploy

Repo `DYBInh2k5/SSbLive` đã được kết nối với 2 project Vercel:

- Project **`frontend`** — `rootDirectory: frontend/`
- Project **`backend`** — `rootDirectory: backend/`

Mỗi push vào nhánh `main` sẽ kích hoạt đồng thời 2 bản deploy production.
Nhánh khác (feature/*) tạo preview deployment tự động.

## Luồng làm việc đề xuất

```bash
git checkout -b feature/xxx
# ... code ...
git commit -m "feat: ..."
git push origin feature/xxx
# xem preview URL ở https://vercel.com/duybinhs-projects
# sau khi review, merge vào main qua Pull Request
```

## Biến môi trường production (đã set trên Vercel)

**Backend (`backend` project):**
- `DATABASE_URL` — Neon pooled connection (`-pooler` hostname)
- `JWT_SECRET`, `JWT_EXPIRE`
- `APP_URL` — URL frontend (CORS)
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- `RATE_LIMIT_WINDOW_MS`, `RATE_LIMIT_MAX_REQUESTS`

**Frontend (`frontend` project):**
- `NEXT_PUBLIC_API_URL` — URL backend
- `NEXT_PUBLIC_SOCKET_URL` — URL backend (chat hiện dùng polling)
- `NEXT_PUBLIC_APP_NAME`, `NEXT_PUBLIC_APP_URL`

## Ghi chú kỹ thuật

- **Socket.io không chạy trên Vercel serverless.** Trang `/messages` dùng polling
  4s cho tin nhắn và 8s cho danh sách hội thoại. Muốn real-time đúng nghĩa, chuyển
  backend sang nền tảng giữ kết nối lâu (Railway/Render/Fly) hoặc dùng Neon Realtime.
- **Schema DB** được đồng bộ qua `sequelize.sync()` khi cold start. Bảng mới
  (`follows`, `conversations`, `messages`) tự tạo ở lần chạy đầu sau deploy.
  Với thay đổi schema lớn, chạy migration thủ công qua connection trực tiếp Neon.
- **Upload media** đi qua backend (`/api/upload/*`) rồi Cloudinary lưu trữ, trả về URL công khai.
