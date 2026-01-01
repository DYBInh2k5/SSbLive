'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import LandingPage from '../components/landing/LandingPage';
import HomePage from '../components/home/HomePage';

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, loading } = useSelector((state) => state.auth);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner w-12 h-12"></div>
      </div>
    );
  }

  return (
    <main>
      {isAuthenticated ? <HomePage /> : <LandingPage />}
    </main>
  );
}