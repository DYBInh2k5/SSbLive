/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'ui-avatars.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: '**.railway.app' },
      { protocol: 'http',  hostname: 'localhost' },
      { protocol: 'https', hostname: 'i.pravatar.cc' },
    ],
  },
  // Không proxy /api ở production — frontend gọi thẳng NEXT_PUBLIC_API_URL
  ...(process.env.NODE_ENV !== 'production' && {
    async rewrites() {
      return [
        {
          source: '/api/:path*',
          destination: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/:path*`,
        },
      ];
    },
  }),
};

module.exports = nextConfig;