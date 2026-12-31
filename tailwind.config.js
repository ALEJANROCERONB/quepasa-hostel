/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        lime:   '#C3D42C',
        orange: '#EC6B37',
        teal:   '#5CBEBD',
        pink:   '#E94087',
        yellow: '#F2BE35',
        blue:   '#0144AF',
      },
      fontFamily: {
        nunito:  ['Nunito', 'sans-serif'],
        title:   ['Vacances', '"Lilita One"', 'sans-serif'],
        dm:      ['"DM Sans"', 'sans-serif'],
        pacifico: ['Pacifico', 'cursive'],
      },
    },
  },
  plugins: [],
}
