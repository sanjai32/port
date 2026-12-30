/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#171717', // primary text
        muted: '#64748B', // secondary text; use on white or `canvas`, not on `surface` (contrast)
        accent: { DEFAULT: '#2457C5', dark: '#1D469E' },
        line: '#E5E7EB', // borders
        canvas: '#F8FAFC', // secondary background
        surface: '#F1F5F9', // subtle fills
      },
      fontFamily: {
        sans: ['Inter Variable', 'Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      maxWidth: { page: '75rem' }, // 1200px
    },
  },
  plugins: [],
}
