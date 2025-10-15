/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        wine: {
          dark: '#2c1810',
          primary: '#6b1f4e',
          secondary: '#8b2f5a',
          gold: '#d4af37',
        },
      },
    },
  },
  plugins: [],
}
