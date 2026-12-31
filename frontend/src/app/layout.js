import { Inter } from 'next/font/google';
import ClientLayout from '../components/layout/ClientLayout';
import './globals.css';

const inter = Inter({ subsets: ['latin', 'vietnamese'] });

export const metadata = {
  title: 'SSbLive — Mạng xã hội hiện đại',
  description: 'SSbLive — Kết nối, chia sẻ và khám phá cùng bạn bè. Trái tim của thế hệ mới.',
  icons: {
    icon: [
      { url: '/logo.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body className={inter.className}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
