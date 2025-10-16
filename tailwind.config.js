export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand1: "#22c55e",
        brand2: "#60a5fa",
      },
      boxShadow: {
        soft: "0 12px 32px rgba(15,23,42,.06)"
      },
      borderRadius: {
        xl2: "1rem"
      }
    },
  },
  plugins: [],
};