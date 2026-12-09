/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Lato', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
      colors: {
        gold: { 400: '#D4AF37', 500: '#C5A028', 600: '#B08D1A' },
        burgundy: { 900: '#4A0404' },
        dark: { 900: '#0F0F0F', 800: '#1A1A1A', 700: '#2A2A2A' },
      },
    },
  },
};
