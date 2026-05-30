/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#5c6bc0', dark: '#3f51b5', light: '#eef0fc' }
      }
    }
  },
  plugins: []
}
