'use client';

import { Inter } from 'next/font/google';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { store } from '../store';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <head>
        <title>SSbLive - Mạng xã hội hiện đại</title>
        <meta name="description" content="SSbLive - Kết nối, chia sẻ và khám phá cùng bạn bè" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>
        <Provider store={store}>
          <div className="min-h-screen bg-gray-50">
            {children}
          </div>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#fff',
                color: '#333',
                border: '1px solid #F8BBD9',
              },
              success: {
                iconTheme: {
                  primary: '#E91E63',
                  secondary: '#fff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#F44336',
                  secondary: '#fff',
                },
              },
            }}
          />
        </Provider>
      </body>
    </html>
  );
}