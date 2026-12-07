/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"IBM Plex Sans Arabic"',
          '"Cairo"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Arabic"',
          '"Segoe UI"',
          'Tahoma',
          'sans-serif',
        ],
      },
      colors: {
        calm: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
        },
        night: {
          950: '#050c17',
          900: '#081324',
          850: '#0d1c33',
          800: '#122642',
          700: '#1b3559',
        },
      },
      boxShadow: {
        'ios-card': '0 10px 35px -10px rgba(15, 23, 42, 0.10), 0 2px 8px -2px rgba(15, 23, 42, 0.05)',
        'ios-card-dark': '0 14px 40px -12px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(148, 163, 184, 0.12)',
        'ios-dock': '0 16px 40px -10px rgba(15, 23, 42, 0.22), 0 4px 12px -2px rgba(15, 23, 42, 0.12)',
        'ios-dock-dark': '0 20px 45px -10px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(148, 163, 184, 0.16)',
      },
      keyframes: {
        'sheet-up': {
          '0%': { transform: 'translateY(100%)', opacity: '0.6' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'gentle-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.65' },
        },
      },
      animation: {
        'sheet-up': 'sheet-up 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in': 'fade-in 0.25s ease-out forwards',
        'gentle-pulse': 'gentle-pulse 2.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
