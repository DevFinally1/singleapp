/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef1fb',
          100: '#d4daf2',
          200: '#a9b6e5',
          300: '#7e92d8',
          400: '#536ecb',
          500: '#284abe',
          600: '#203c9e',
          700: '#0d2e8e',
          800: '#001e80',
          900: '#001660',
          950: '#000e40',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
