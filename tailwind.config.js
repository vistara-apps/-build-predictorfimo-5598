/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(220 89% 52%)",
        accent: "hsl(150 80% 40%)",
        bg: "hsl(222 47% 11%)",
        surface: "hsl(217 32% 16%)",
        text: "hsl(210 20% 98%)",
        subtle: "hsl(215 14% 34%)",
      },
    },
  },
  plugins: [],
}