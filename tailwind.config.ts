import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#17191C',
        ink: '#0D0F11',
        volt: { DEFAULT: '#F5C400', dark: '#D9AE00', soft: '#FFF6CC' },
        mist: '#F4F5F6',
        steel: { 300: '#C9CDD2', 400: '#9AA0A6', 500: '#6B7178', 600: '#4A4F55', 700: '#2A2E33' },
      },
      fontFamily: {
        display: ['"Archivo Variable"', 'Archivo', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1280px' },
      boxShadow: {
        card: '0 1px 2px rgba(13,15,17,.06), 0 8px 24px -12px rgba(13,15,17,.18)',
        lift: '0 2px 4px rgba(13,15,17,.06), 0 24px 48px -20px rgba(13,15,17,.35)',
      },
      keyframes: {
        rise: { from: { opacity: '0', transform: 'translateY(18px)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: { rise: 'rise .9s cubic-bezier(.2,.7,.2,1) both' },
    },
  },
  plugins: [],
} satisfies Config;
