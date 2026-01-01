#!/bin/bash

# SSbLive Git Setup Script
echo "🚀 Setting up Git for SSbLive project..."

# Initialize git repository
git init

# Configure git user (sử dụng email của bạn)
git config user.name "Duy Binh"
git config user.email "binh.vd01500@sinhvien.hoasen.edu.vn"

# Add all files
echo "📁 Adding files to git..."
git add .

# Initial commit
echo "💾 Creating initial commit..."
git commit -m "feat: initial commit - SSbLive social media platform

- Complete social media platform with pink theme
- Frontend: Next.js + React + Tailwind CSS
- Backend: Node.js + Express + PostgreSQL
- Features: Auth, Posts, Comments, Likes, Notifications, Media Upload
- Real-time messaging with Socket.io
- Responsive design with pink color scheme"

# Add remote repository
echo "🔗 Adding remote repository..."
git remote add origin https://github.com/DYBInh2k5/SSbLive.git

# Create and switch to main branch
git branch -M main

# Push to GitHub
echo "⬆️ Pushing to GitHub..."
git push -u origin main

echo "✅ Git setup complete!"
echo "🌐 Repository URL: https://github.com/DYBInh2k5/SSbLive"
echo ""
echo "Next steps:"
echo "1. Go to https://github.com/DYBInh2k5/SSbLive"
echo "2. Add repository description and topics"
echo "3. Enable GitHub Pages if needed"
echo "4. Set up GitHub Actions for CI/CD"