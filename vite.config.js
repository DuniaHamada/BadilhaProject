/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brown: {
          50: "#fdf8f6",
          100: "#f2e8e5",
          200: "#eaddd7",
          300: "#e0cec7",
          400: "#d2bab0",
          500: "#bfa094",
          600: "#a18072",
          700: "#977669",
          800: "#846358",
          900: "#43302b",
        },
        beige: {
          50: "#fefcf8",
          100: "#fdf6f0",
          200: "#faeedb",
          300: "#f7e6c6",
          400: "#f4debb",
          500: "#e8c9a0",
          600: "#d4b28b",
          700: "#c19a76",
          800: "#ad8361",
          900: "#7a5d48",
        },
      },
    },
  },
  plugins: [],
};
