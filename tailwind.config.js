/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('nativewind/preset')],
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#2ECC71',
        secondary: '#1A2A3A',
        accent: '#F39C12',
      },
    },
  },
  plugins: [],
}
