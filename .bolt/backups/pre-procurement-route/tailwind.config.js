/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f4f6fa',
          100: '#e6ebf3',
          200: '#c9d5e6',
          300: '#9db4d1',
          400: '#6a8cb5',
          500: '#476d9c',
          600: '#365681',
          700: '#2c4568',
          800: '#243a57',
          900: '#1a2b44',
          950: '#0e1b2e',
        },
        accent: {
          50: '#fdf2f3',
          100: '#fbe3e5',
          200: '#f6ccd0',
          300: '#eda6ac',
          400: '#e3717d',
          500: '#d24a5c',
          600: '#bf3348',
          700: '#a0273a',
          800: '#842335',
          900: '#722233',
        },
      },
      fontFamily: {
        sans: ['Lato', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.2em',
      },
    },
  },
  plugins: [],
};
