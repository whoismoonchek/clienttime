/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/renderer/**/*.html",
    "./src/renderer/**/*.js"
  ],
  theme: {
    extend: {
      brightness: {
        115: '1.15'
      },
      scale: {
        115: '1.15'
      }
    }
  },
  plugins: []
};
