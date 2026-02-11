/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        deepVoid: "#0f172a",
        holoBlue: "#06b6d4",
        alertRed: "#ef4444",
        successGreen: "#10b981",
        textPrimary: "#f8fafc",
        textMuted: "#94a3b8",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        tech: ['Orbitron', 'sans-serif'], // Optional for headers
      },
    },
  },
  plugins: [],
}
