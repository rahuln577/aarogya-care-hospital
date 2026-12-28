/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-body)', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['var(--font-heading)', '"Source Serif 4"', 'Georgia', 'serif'],
      },
      colors: {
        porcelain: 'rgb(var(--bg-page) / <alpha-value>)',
        sand: 'rgb(var(--bg-band) / <alpha-value>)',
        hairline: 'rgb(var(--border-hairline) / <alpha-value>)',
        ink: {
          DEFAULT: 'rgb(var(--text-ink) / <alpha-value>)',
          muted: 'rgb(var(--text-muted) / <alpha-value>)',
          subtle: 'rgb(var(--text-subtle) / <alpha-value>)',
        },
        clinical: {
          50: 'rgb(var(--brand-50) / <alpha-value>)',
          100: 'rgb(var(--brand-100) / <alpha-value>)',
          200: 'rgb(var(--brand-200) / <alpha-value>)',
          600: 'rgb(var(--brand-600) / <alpha-value>)',
          700: 'rgb(var(--brand-700) / <alpha-value>)',
          800: 'rgb(var(--brand-800) / <alpha-value>)',
          900: 'rgb(var(--brand-900) / <alpha-value>)',
        },
        footerbg: 'rgb(var(--bg-footer) / <alpha-value>)',
        navy: {
          50: 'rgb(var(--brand-50) / <alpha-value>)',
          100: 'rgb(var(--brand-100) / <alpha-value>)',
          800: 'rgb(var(--brand-800) / <alpha-value>)',
          900: 'rgb(var(--brand-900) / <alpha-value>)',
          950: 'rgb(var(--bg-footer) / <alpha-value>)',
        },
        tealcare: {
          50: 'rgb(var(--brand-50) / <alpha-value>)',
          100: 'rgb(var(--brand-100) / <alpha-value>)',
          600: 'rgb(var(--brand-600) / <alpha-value>)',
          700: 'rgb(var(--brand-700) / <alpha-value>)',
          800: 'rgb(var(--brand-800) / <alpha-value>)',
        },
      },
      borderRadius: {
        lg: 'var(--radius-btn)',
        xl: 'var(--radius-card)',
      },
      boxShadow: {
        card: '0 1px 2px rgba(24, 34, 47, 0.05)',
        soft: '0 4px 16px -4px rgba(24, 34, 47, 0.08)',
        elevated: '0 12px 32px -8px rgba(24, 34, 47, 0.14)',
      },
    },
  },
  plugins: [],
};
