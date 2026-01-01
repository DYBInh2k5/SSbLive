# Contributing to SSbLive

Cảm ơn bạn đã quan tâm đến việc đóng góp cho SSbLive! 🎉

## Cách đóng góp

### 1. Fork Repository
- Fork repository này về GitHub của bạn
- Clone về máy local: `git clone https://github.com/your-username/SSbLive.git`

### 2. Setup Development Environment
```bash
# Install dependencies
npm run install:all

# Setup environment variables
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local

# Start development servers
npm run dev
```

### 3. Tạo Branch mới
```bash
git checkout -b feature/your-feature-name
# hoặc
git checkout -b fix/your-bug-fix
```

### 4. Code Guidelines

#### Frontend (React/Next.js)
- Sử dụng functional components với hooks
- Follow naming convention: PascalCase cho components, camelCase cho functions
- Sử dụng Tailwind CSS với pink theme
- Thêm PropTypes hoặc TypeScript types
- Viết tests cho components quan trọng

#### Backend (Node.js/Express)
- Sử dụng async/await thay vì callbacks
- Validate input với express-validator
- Handle errors properly
- Follow RESTful API conventions
- Viết JSDoc cho functions

#### Database
- Sử dụng Sequelize migrations cho schema changes
- Tạo seeders cho test data
- Index các columns thường query

### 5. Commit Messages
Sử dụng conventional commits:
```
feat: add user profile page
fix: resolve login authentication bug
docs: update API documentation
style: improve button hover effects
refactor: optimize database queries
test: add unit tests for auth service
```

### 6. Pull Request Process
1. Đảm bảo code pass tất cả tests: `npm test`
2. Update documentation nếu cần
3. Tạo Pull Request với mô tả chi tiết
4. Link đến issues liên quan
5. Request review từ maintainers

## Code Style

### JavaScript/React
```javascript
// ✅ Good
const UserProfile = ({ userId }) => {
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    fetchUserData(userId);
  }, [userId]);
  
  return (
    <div className="card p-6">
      {/* Component content */}
    </div>
  );
};

// ❌ Bad
function userProfile(props) {
  var loading = false;
  // Missing useEffect, poor naming
}
```

### CSS/Tailwind
```javascript
// ✅ Good - Sử dụng pink theme classes
<button className="btn-primary">
  Click me
</button>

// ❌ Bad - Hardcode colors
<button style={{backgroundColor: '#ff1493'}}>
  Click me
</button>
```

## Bug Reports

Khi báo cáo bug, vui lòng include:
- **Mô tả**: Mô tả ngắn gọn về bug
- **Steps to reproduce**: Các bước để tái hiện bug
- **Expected behavior**: Hành vi mong đợi
- **Actual behavior**: Hành vi thực tế
- **Screenshots**: Ảnh chụp màn hình nếu có
- **Environment**: OS, browser, Node.js version

## Feature Requests

Khi đề xuất tính năng mới:
- **Use case**: Tại sao tính năng này cần thiết?
- **Description**: Mô tả chi tiết tính năng
- **Mockups**: Wireframes hoặc mockups nếu có
- **Implementation**: Ý tưởng về cách implement

## Development Setup

### Prerequisites
- Node.js 18+
- PostgreSQL 12+
- Redis (optional, for caching)
- Cloudinary account (for media upload)

### Environment Variables
```bash
# Backend (.env)
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_NAME=ssblive_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Frontend (.env.local)
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

### Database Setup
```bash
# Create database
createdb ssblive_db

# Run migrations
cd backend
npm run migrate

# Seed data (optional)
npm run seed
```

## Testing

### Frontend Tests
```bash
cd frontend
npm test
```

### Backend Tests
```bash
cd backend
npm test
```

### E2E Tests
```bash
npm run test:e2e
```

## Questions?

Nếu có câu hỏi, hãy:
1. Check existing issues và discussions
2. Tạo issue mới với label "question"
3. Liên hệ qua email: binh.vd01500@sinhvien.hoasen.edu.vn

## Code of Conduct

- Tôn trọng mọi người trong cộng đồng
- Sử dụng ngôn ngữ tích cực và xây dựng
- Chấp nhận feedback và criticism một cách tích cực
- Focus vào điều tốt nhất cho cộng đồng

Cảm ơn bạn đã đóng góp cho SSbLive! 💖