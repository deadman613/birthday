/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx,mdx}",
    "./components/**/*.{js,jsx,ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: "#f7e5e8",
        roseGold: "#b77e78",
        ink: "#35232a",
      },
    },
  },
  plugins: [],
};
