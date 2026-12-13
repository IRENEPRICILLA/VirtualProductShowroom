/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          50: '#f6f5f3',
          100: '#e9e6e1',
          200: '#d4cec6',
          300: '#b3a99c',
          400: '#8d8172',
          500: '#6f6559',
          600: '#574f46',
          700: '#453f39',
          800: '#2e2a26',
          900: '#1b1917',
          950: '#111010',
        },
        brass: {
          50: '#fbf7ea',
          100: '#f5ecd0',
          200: '#ead7a1',
          300: '#ddbb6c',
          400: '#d3a246',
          500: '#c48a33',
          600: '#a86c26',
          700: '#875122',
          800: '#704223',
          900: '#5f3821',
        },
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
      },
    },
  },
  plugins: [],
};
