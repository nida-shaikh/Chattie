/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          purple: '#a855f7',
          cyan: '#06b6d4',
          pink: '#ec4899',
          dark: '#0a0a0f',
          panel: '#111119',
          surface: '#1a1a2e',
        }
      },
      boxShadow: {
        'neon-purple': '0 0 15px rgba(168, 85, 247, 0.5)',
        'neon-cyan': '0 0 15px rgba(6, 182, 212, 0.5)',
      }
    },
  },
  plugins: [],
}