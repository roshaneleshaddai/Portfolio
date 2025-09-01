/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        base: "#0a0a0a",
        soft: "#111111",
        accent: "#16a34a"
      },
      boxShadow: {
        smooth: "0 10px 30px rgba(0,0,0,0.2)"
      }
    },
  },
  plugins: [],
}
