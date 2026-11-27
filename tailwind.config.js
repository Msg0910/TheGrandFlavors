/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "royal-sapphire": "#080E1A",
        "card-surface": "#10192D",
        "accent-gold": "#EAB308",
        "hover-gold": "#FACC15",
        "dietary-green": "#10B981",
        "primary-text": "#F8FAFC",
        "secondary-text": "#94A3B8",
      },
      fontFamily: {
        heading: ["'Cormorant Garamond'", "'Playfair Display'", "serif"],
        body: ["'Plus Jakarta Sans'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
