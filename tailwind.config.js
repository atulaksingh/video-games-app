/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        bgStart: "#081221",
        bgEnd: "#03080f",
        panel: "#0e1a2b",
        inputBg: "#182c47",
        textLight: "#c1d1e8",
        accent: "#5692e8",
      },
      fontFamily: {
        body: ["Mulish", "sans-serif"],
        heading: ["Montserrat", "sans-serif"],
      },
    },
  },
  plugins: [],
};
