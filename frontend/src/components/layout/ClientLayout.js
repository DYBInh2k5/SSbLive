'use client';

import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { store } from '../../store';

export default function ClientLayout({ children }) {
  return (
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
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(233,30,99,0.15)',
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
  );
}
