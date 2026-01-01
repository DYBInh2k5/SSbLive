# SSbLive Project Structure

## Recommended Folder Structure

```
SSbLive/
├── frontend/                    # React.js Frontend
│   ├── public/
│   │   ├── index.html
│   │   ├── favicon.ico
│   │   └── logo-ssblive.png
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── common/
│   │   │   │   ├── Button/
│   │   │   │   ├── Input/
│   │   │   │   ├── Modal/
│   │   │   │   └── Loading/
│   │   │   ├── layout/
│   │   │   │   ├── Header/
│   │   │   │   ├── Sidebar/
│   │   │   │   └── Footer/
│   │   │   ├── auth/
│   │   │   │   ├── LoginForm/
│   │   │   │   ├── RegisterForm/
│   │   │   │   └── ForgotPassword/
│   │   │   ├── post/
│   │   │   │   ├── PostCard/
│   │   │   │   ├── PostCreate/
│   │   │   │   ├── PostList/
│   │   │   │   └── PostActions/
│   │   │   ├── profile/
│   │   │   │   ├── ProfileCard/
│   │   │   │   ├── ProfileEdit/
│   │   │   │   └── ProfileStats/
│   │   │   ├── messaging/
│   │   │   │   ├── ChatList/
│   │   │   │   ├── ChatWindow/
│   │   │   │   └── MessageInput/
│   │   │   └── feed/
│   │   │       ├── NewsFeed/
│   │   │       ├── Stories/
│   │   │       └── Trending/
│   │   ├── pages/               # Page components
│   │   │   ├── Home/
│   │   │   ├── Profile/
│   │   │   ├── Messages/
│   │   │   ├── Groups/
│   │   │   ├── Events/
│   │   │   ├── Settings/
│   │   │   └── Search/
│   │   ├── hooks/               # Custom React hooks
│   │   │   ├── useAuth.js
│   │   │   ├── useSocket.js
│   │   │   ├── usePosts.js
│   │   │   └── useInfiniteScroll.js
│   │   ├── services/            # API calls
│   │   │   ├── api.js
│   │   │   ├── auth.js
│   │   │   ├── posts.js
│   │   │   ├── users.js
│   │   │   └── messaging.js
│   │   ├── store/               # Redux store
│   │   │   ├── index.js
│   │   │   ├── slices/
│   │   │   │   ├── authSlice.js
│   │   │   │   ├── postsSlice.js
│   │   │   │   ├── usersSlice.js
│   │   │   │   └── uiSlice.js
│   │   │   └── middleware/
│   │   ├── utils/               # Utility functions
│   │   │   ├── constants.js
│   │   │   ├── helpers.js
│   │   │   ├── validation.js
│   │   │   └── formatters.js
│   │   ├── styles/              # Global styles
│   │   │   ├── globals.css
│   │   │   ├── variables.css
│   │   │   └── components.css
│   │   ├── assets/              # Static assets
│   │   │   ├── images/
│   │   │   ├── icons/
│   │   │   └── fonts/
│   │   ├── App.js
│   │   ├── index.js
│   │   └── setupTests.js
│   ├── package.json
│   ├── tailwind.config.js
│   └── .env.example
│
├── backend/                     # Node.js Backend
│   ├── src/
│   │   ├── controllers/         # Route handlers
│   │   │   ├── authController.js
│   │   │   ├── userController.js
│   │   │   ├── postController.js
│   │   │   ├── messageController.js
│   │   │   └── groupController.js
│   │   ├── models/              # Database models
│   │   │   ├── User.js
│   │   │   ├── Post.js
│   │   │   ├── Comment.js
│   │   │   ├── Message.js
│   │   │   ├── Group.js
│   │   │   └── Friendship.js
│   │   ├── routes/              # API routes
│   │   │   ├── auth.js
│   │   │   ├── users.js
│   │   │   ├── posts.js
│   │   │   ├── messages.js
│   │   │   └── groups.js
│   │   ├── middleware/          # Custom middleware
│   │   │   ├── auth.js
│   │   │   ├── validation.js
│   │   │   ├── upload.js
│   │   │   └── rateLimiting.js
│   │   ├── services/            # Business logic
│   │   │   ├── authService.js
│   │   │   ├── userService.js
│   │   │   ├── postService.js
│   │   │   ├── messageService.js
│   │   │   └── notificationService.js
│   │   ├── utils/               # Utility functions
│   │   │   ├── database.js
│   │   │   ├── jwt.js
│   │   │   ├── upload.js
│   │   │   ├── email.js
│   │   │   └── validation.js
│   │   ├── config/              # Configuration files
│   │   │   ├── database.js
│   │   │   ├── cloudinary.js
│   │   │   ├── redis.js
│   │   │   └── socket.js
│   │   ├── socket/              # Socket.io handlers
│   │   │   ├── index.js
│   │   │   ├── messageHandlers.js
│   │   │   └── notificationHandlers.js
│   │   ├── migrations/          # Database migrations
│   │   └── seeders/             # Database seeders
│   ├── tests/                   # Test files
│   │   ├── unit/
│   │   ├── integration/
│   │   └── e2e/
│   ├── package.json
│   ├── .env.example
│   └── server.js
│
├── mobile/                      # React Native App (Future)
│   ├── src/
│   ├── android/
│   ├── ios/
│   └── package.json
│
├── admin/                       # Admin Dashboard (Future)
│   ├── src/
│   └── package.json
│
├── docs/                        # Documentation
│   ├── api/                     # API documentation
│   ├── deployment/              # Deployment guides
│   ├── development/             # Development setup
│   └── user-guide/              # User documentation
│
├── scripts/                     # Build and deployment scripts
│   ├── build.sh
│   ├── deploy.sh
│   └── backup.sh
│
├── docker/                      # Docker configurations
│   ├── Dockerfile.frontend
│   ├── Dockerfile.backend
│   └── docker-compose.yml
│
├── .github/                     # GitHub workflows
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
│
├── README.md
├── .gitignore
└── LICENSE
```

## Key Technologies per Folder

### Frontend (`/frontend`)
- **React.js** với hooks và functional components
- **Next.js** cho SSR và routing
- **Tailwind CSS** với custom pink theme
- **Redux Toolkit** cho state management
- **Socket.io-client** cho real-time features
- **Axios** cho API calls
- **React Hook Form** cho form handling
- **Framer Motion** cho animations

### Backend (`/backend`)
- **Node.js** với Express.js framework
- **PostgreSQL** với Sequelize ORM
- **Redis** cho caching và sessions
- **Socket.io** cho real-time communication
- **JWT** cho authentication
- **Multer** + **Cloudinary** cho file uploads
- **Nodemailer** cho email services
- **Jest** cho testing

### Database Schema (PostgreSQL)
```sql
-- Users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(50),
  last_name VARCHAR(50),
  bio TEXT,
  avatar_url VARCHAR(255),
  cover_url VARCHAR(255),
  is_verified BOOLEAN DEFAULT FALSE,
  is_private BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Posts table
CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  content TEXT,
  media_urls JSON,
  post_type VARCHAR(20) DEFAULT 'text',
  privacy VARCHAR(20) DEFAULT 'public',
  likes_count INTEGER DEFAULT 0,
  comments_count INTEGER DEFAULT 0,
  shares_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Comments table
CREATE TABLE comments (
  id SERIAL PRIMARY KEY,
  post_id INTEGER REFERENCES posts(id),
  user_id INTEGER REFERENCES users(id),
  parent_id INTEGER REFERENCES comments(id),
  content TEXT NOT NULL,
  likes_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Friendships table
CREATE TABLE friendships (
  id SERIAL PRIMARY KEY,
  requester_id INTEGER REFERENCES users(id),
  addressee_id INTEGER REFERENCES users(id),
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(requester_id, addressee_id)
);
```

## Development Workflow

1. **Setup Environment**
   ```bash
   # Clone repository
   git clone <repository-url>
   cd SSbLive
   
   # Setup backend
   cd backend
   npm install
   cp .env.example .env
   # Configure database và environment variables
   
   # Setup frontend
   cd ../frontend
   npm install
   cp .env.example .env
   ```

2. **Development Commands**
   ```bash
   # Backend development
   cd backend && npm run dev
   
   # Frontend development
   cd frontend && npm run dev
   
   # Run tests
   npm run test
   
   # Build for production
   npm run build
   ```

3. **Git Workflow**
   - `main` branch cho production
   - `develop` branch cho development
   - Feature branches: `feature/user-authentication`
   - Hotfix branches: `hotfix/login-bug`

## Next Steps

1. Tạo repository trên GitHub
2. Setup initial project structure
3. Configure development environment
4. Start với authentication system
5. Implement basic UI components với pink theme

Bạn muốn tôi bắt đầu tạo project structure thực tế không?