/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'Cambria', 'serif'],
      },
      colors: {
        porcelain: '#FAF9F6',
        sand: '#F3F1EC',
        hairline: '#E5E2DA',
        ink: {
          DEFAULT: '#18222F',
          muted: '#52606D',
          subtle: '#6B7785',
        },
        clinical: {
          50: '#EEF6F6',
          100: '#D6E9EA',
          200: '#B0D4D6',
          600: '#0F6369',
          700: '#0B4F54',
          800: '#083D41',
          900: '#062D30',
        },
        // Keep subtle navy tokens mapped to restrained editorial slate for compatibility
        navy: {
          50: '#F4F6F8',
          100: '#E5EAF0',
          800: '#1D2C3D',
          900: '#142230',
          950: '#0E1721',
        },
        tealcare: {
          50: '#EEF6F6',
          100: '#D6E9EA',
          600: '#0F6369',
          700: '#0B4F54',
          800: '#083D41',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(24, 34, 47, 0.05)',
        soft: '0 4px 16px -4px rgba(24, 34, 47, 0.07)',
        elevated: '0 12px 32px -8px rgba(24, 34, 47, 0.12)',
      },
    },
  },
  plugins: [],
};
