/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#002147',
          50: '#E8EEF5',
          100: '#C5D4E8',
          200: '#8FA8CC',
          300: '#5A7BAF',
          400: '#2E5085',
          500: '#002147',
          600: '#001A38',
          700: '#00132A',
          800: '#000D1C',
          900: '#00060E',
        },
        gold: {
          DEFAULT: '#B8860B',
          light: '#C5A059',
          50: '#FBF6EB',
          100: '#F3E8CC',
          200: '#E8D099',
          300: '#D4B366',
          400: '#C5A059',
          500: '#B8860B',
          600: '#967009',
          700: '#705607',
        },
        warm: {
          DEFAULT: '#FDFCF9',
          50: '#FDFCF9',
          100: '#FAF8F4',
          200: '#F5F2EB',
          300: '#EDE8DE',
        },
        charcoal: {
          DEFAULT: '#2D3748',
          light: '#4A5568',
        },
        'brand-red': {
          DEFAULT: '#C8102E',
        },
        ivory: {
          DEFAULT: '#FDFCF9',
          50: '#FDFCF9',
          100: '#FAF8F4',
          200: '#F5F2EB',
        },
        cream: {
          DEFAULT: '#FDFCF9',
          50: '#FDFCF9',
          100: '#FAF8F4',
        },
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        poppins: ['Plus Jakarta Sans', 'Poppins', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Poppins', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'fade-up': 'fade-up 0.8s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        regal: '0 20px 60px -15px rgba(0, 33, 71, 0.12)',
        gold: '0 8px 30px -8px rgba(184, 134, 11, 0.35)',
        card: '0 4px 24px rgba(0, 33, 71, 0.08)',
      },
    },
  },
  plugins: [],
};
