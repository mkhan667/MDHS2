/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f5fa',
          100: '#dce8f5',
          200: '#c0d5ec',
          300: '#94b8dd',
          400: '#6193c9',
          500: '#3d74b2',
          600: '#2d5b97',
          700: '#274a7b',
          800: '#243f66',
          900: '#1c3050',
          950: '#14203a',
        },
        accent: {
          50: '#effaf3',
          100: '#d9f2e3',
          200: '#b6e4cb',
          300: '#86cfab',
          400: '#53b287',
          500: '#2f966c',
          600: '#227857',
          700: '#1d6048',
          800: '#1b4c3a',
          900: '#173f31',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        urdu: ['"Noto Nastaliq Urdu"', 'serif'],
      },
    },
  },
  plugins: [],
};
