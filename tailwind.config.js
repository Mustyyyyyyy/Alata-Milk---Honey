/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#D6A84F",
        darkBg: "#0f0f0d",
        softCard: "#171714",
      },
    },
  },
  plugins: [],
};