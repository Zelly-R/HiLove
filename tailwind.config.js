/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        dusty: '#c98a96',
        blush: '#f6dde0',
        burgundy: { DEFAULT: '#6b1a2e', deep: '#2a0a14', light: '#8f2a43' },
        cream: '#fbf3e6',
        beige: '#e9d8bd',
        gold: '#d8b66a',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        hand: ['Caveat', '"Segoe Script"', 'cursive'],
      },
    },
  },
  plugins: [],
};
