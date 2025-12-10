/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FDF6ED',
        peach: '#F3D8C7',
        'slate-gray': '#4A5568', // Using standard slate-700 often matches, but keeping custom for specificity
        'warm-red': '#E07A5F',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Will add Google Fonts link in index.html later
      },
    },
  },
  plugins: [],
}
