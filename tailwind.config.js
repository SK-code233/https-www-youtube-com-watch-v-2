/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#153b2e', sand: '#f4f0e8', coral: '#ef7356', aqua: '#5fd5cb', ink: '#18352a', moss: '#dce7d7'
      },
      fontFamily: { sans: ['DM Sans', 'sans-serif'], display: ['Playfair Display', 'serif'] },
      boxShadow: { soft: '0 18px 60px rgba(21,59,46,0.10)' }
    }
  },
  plugins: []
}
