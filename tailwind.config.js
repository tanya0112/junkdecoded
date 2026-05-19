/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: "#fff6e8",
        ink: "#17120f",
        tomato: "#ff5b2e",
        lime: "#d7ff57",
        blush: "#ffcfbf"
      },
      boxShadow: {
        punch: "0 14px 0 0 #17120f"
      }
    }
  },
  plugins: []
};
