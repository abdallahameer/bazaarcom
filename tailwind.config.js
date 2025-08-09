/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // عدل المسارات حسب مشروعك
  ],
  theme: {
    extend: {
      fontFamily: {
        tajawal: ["Tajawal", "sans-serif"],
      },
      colors: {
        primary: "#6b2e14", // اللون الأساسي حسب طلبك
      },
    },
  },
  plugins: [],
};
