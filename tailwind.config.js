/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          50: '#f0f6fa',
          100: '#dceaf4',
          200: '#bed9ec',
          300: '#91bfdf',
          400: '#5d9dce',
          500: '#387fb8',
          600: '#27649b',
          700: '#1f507e',
          800: '#194469',
          900: '#0F3D5E',
          950: '#0a273d',
        },
        tealcare: {
          50: '#eefbfa',
          100: '#d4f5f2',
          200: '#aeeae5',
          300: '#76dad3',
          400: '#39c0b8',
          500: '#1ba39c',
          600: '#007c86',
          700: '#005B6A',
          800: '#084b57',
          900: '#0b3e49',
        },
      },
      boxShadow: {
        soft: '0 4px 24px -4px rgba(15, 61, 94, 0.08), 0 2px 8px -2px rgba(15, 61, 94, 0.04)',
        elevated: '0 16px 40px -8px rgba(15, 61, 94, 0.14), 0 4px 12px -4px rgba(15, 61, 94, 0.06)',
      },
    },
  },
  plugins: [],
};
