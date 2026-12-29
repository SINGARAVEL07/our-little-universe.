/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#fffdf9',
          100: '#fdf8f3',
          200: '#f7eee4',
          300: '#eedfd0',
        },
        blush: {
          50: '#fef7f8',
          100: '#fcecf0',
          200: '#f7d6df',
          300: '#eeb3c3',
          400: '#e08aa3',
          500: '#c96885',
          600: '#a84d69',
        },
        lavender: {
          50: '#f8f6fc',
          100: '#efeaf8',
          200: '#dfd6f0',
          300: '#c5b4e2',
          400: '#a48dcd',
          500: '#8267b2',
        },
        rosewood: {
          50: '#faf4f5',
          500: '#b85d76',
          700: '#7f3e51',
          900: '#3d252c',
        },
        sage: {
          100: '#eaf1ec',
          300: '#b5cbbd',
          500: '#769682',
          700: '#4f6b5a',
        },
        butter: {
          100: '#fef7df',
          200: '#fcebb3',
          300: '#f6d87e',
          500: '#d9aa38',
        },
        night: {
          700: '#3a2d47',
          800: '#2a2036',
          900: '#1d1527',
        },
        ink: {
          DEFAULT: '#3b2f35',
          soft: '#6d5a63',
          muted: '#938089',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Quicksand"', 'system-ui', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        paper: '0 8px 30px -10px rgba(61, 37, 44, 0.12), 0 2px 6px rgba(61, 37, 44, 0.05)',
        polaroid: '0 10px 28px -8px rgba(61, 37, 44, 0.18), 0 2px 8px rgba(61, 37, 44, 0.06)',
        soft: '0 4px 18px rgba(184, 93, 118, 0.12)',
        glow: '0 0 28px rgba(246, 216, 126, 0.35)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        drift: {
          '0%, 100%': { transform: 'translateX(0px) translateY(0px)' },
          '50%': { transform: 'translateX(14px) translateY(-6px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(0.85)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        drift: 'drift 11s ease-in-out infinite',
        twinkle: 'twinkle 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
