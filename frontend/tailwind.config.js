/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // SSbLive Pink Theme
        pink: {
          50: '#FCE4EC',
          100: '#F8BBD9',
          200: '#F48FB1',
          300: '#F06292',
          400: '#EC407A',
          500: '#E91E63', // Primary pink
          600: '#D81B60',
          700: '#C2185B',
          800: '#AD1457', // Dark pink
          900: '#880E4F',
        },
        accent: {
          pink: '#FF4081',
          light: '#F8BBD9',
        },
        gray: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#EEEEEE',
          300: '#E0E0E0',
          400: '#BDBDBD',
          500: '#9E9E9E',
          600: '#757575',
          700: '#616161',
          800: '#424242',
          900: '#212121',
        },
        success: '#4CAF50',
        warning: '#FF9800',
        error: '#F44336',
        info: '#2196F3',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #E91E63 0%, #FF4081 100%)',
        'gradient-soft': 'linear-gradient(135deg, #F8BBD9 0%, #E1BEE7 100%)',
        'gradient-dark': 'linear-gradient(135deg, #AD1457 0%, #E91E63 100%)',
        'gradient-sunset': 'linear-gradient(135deg, #FF4081 0%, #FF6EC7 50%, #FFB74D 100%)',
      },
      boxShadow: {
        'pink': '0 4px 20px rgba(233, 30, 99, 0.3)',
        'pink-soft': '0 2px 10px rgba(233, 30, 99, 0.1)',
        'pink-lg': '0 8px 30px rgba(233, 30, 99, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'bounce-soft': 'bounceSoft 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceSoft: {
          '0%, 20%, 50%, 80%, 100%': { transform: 'translateY(0)' },
          '40%': { transform: 'translateY(-10px)' },
          '60%': { transform: 'translateY(-5px)' },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}