/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
      extend: {
          colors: {
              "primary": "#ff5c8a", // Rose Pink
              "cranberry": "#d64568", // Cranberry for Super Like
              "blush": "#f8f5f6", // Blush / Off-white
              "medium-gray": "#a0a0a0",
              "dark-gray": "#181013",
              "background-light": "#f8f5f6",
              "background-dark": "#181013", // Adjusted dark bg for better contrast
          },
          fontFamily: {
              "display": ["Plus Jakarta Sans", "Noto Sans", "sans-serif"]
          },
          borderRadius: {
              "DEFAULT": "1rem",
              "lg": "2rem",
              "xl": "3rem",
              "full": "9999px"
          },
      },
  },
  plugins: [],
}