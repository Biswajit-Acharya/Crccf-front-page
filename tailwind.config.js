/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          primary: "#0ea5e9", // Sky-500
          secondary: "#06b6d4", // Cyan-500
          accent: "#22d3ee", // Cyan-400
          dark: "#0f172a", // Slate-900
          darker: "#020617", // Slate-950
        }
      }
    },
  },
  plugins: [],
}