/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          charcoal: '#2D2A26',
          darkbrown: '#3E2723',
          saffron: '#F47A20',
          orange: '#FF8A65',
          cream: '#FAF8F5',
          green: '#4CAF50',
          red: '#F44336',
          gray: '#757575',
          lightgray: '#F5F5F5'
        }
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
