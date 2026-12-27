/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Primary brand: Emerald Green & Metallic Gold
        emerald: {
          DEFAULT: '#052D20',
          50: '#F7F8F5',
          100: '#E9EDE6',
          200: '#D0D6CD',
          300: '#9FAB9E',
          400: '#6F806F',
          500: '#4E5B4E',
          600: '#3A443A',
          700: '#2D342D',
          800: '#1A221A',
          900: '#052D20',
          950: '#031A13',
        },
        gold: {
          DEFAULT: '#D9A82E',
          dark: '#B8901E',
          light: '#F3D27A',
          50: '#FBF4E0',
          100: '#F7EAC9',
          200: '#F0D99F',
        },
        ink: {
          DEFAULT: '#090B0A',
          50: '#F7F8F5',
          100: '#EEF0EE',
          200: '#DADCDC',
          300: '#B9BCBB',
          400: '#8E9190',
          500: '#636665',
          600: '#4B4D4C',
          700: '#333433',
          800: '#232423',
          900: '#141514',
        },
        soft: {
          DEFAULT: '#F7F8F5',
          100: '#E9EDE6',
          200: '#D0D6CD',
        },
        line: {
          DEFAULT: '#E2E4DF',
        },
      },
      fontFamily: {
        display: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 35px -12px rgba(5,45,32,.16)',
        lift: '0 22px 45px -18px rgba(5,45,32,.28)',
        glow: '0 0 0 6px rgba(217,168,46,.16)',
        gold: '0 0 20px rgba(217,168,46,.35)',
      },
      keyframes: {
        rise: { '0%': { opacity: '0', transform: 'translateY(22px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'ticker-x': { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        rise: 'rise .7s cubic-bezier(.22,1,.36,1) both',
        'ticker-x': 'ticker-x 32s linear infinite',
        floaty: 'floaty 5s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D9A82E 0%, #F3D27A 100%)',
        'emerald-gradient': 'linear-gradient(135deg, #052D20 0%, #031A13 100%)',
      },
    },
  },
  plugins: [],
};
