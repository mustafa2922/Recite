/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable dark mode with class strategy
  theme: {
    extend: {
      colors: {
        // Custom Mushaf colors
        mushaf: {
          light: '#fdfbf7',
          dark: '#1a1a1a',
          gold: '#d4af37',
          'gold-dark': '#b8941f',
          cream: '#f8f6f0',
        },
        // Teal for highlighting (like your screenshot)
        highlight: {
          light: '#7dd3c0',
          DEFAULT: '#5dbeaa',
          dark: '#3d9e8a',
        }
      },
      fontFamily: {
        // We'll add Arabic fonts later
        arabic: ['Traditional Arabic', 'Arial', 'sans-serif'],
        uthmanic: ['Uthmanic Hafs', 'Traditional Arabic', 'serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
    },
  },
  plugins: [],
}