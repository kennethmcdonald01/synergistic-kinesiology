/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#eef3f1",
          100: "#d3e0da",
          200: "#a7c1b6",
          400: "#4f7d6c",
          600: "#2c5546",
          800: "#173029",
          900: "#0f201b",
        },
        sand: {
          50: "#faf7f0",
          100: "#f3ecdc",
          200: "#e8dcc0",
        },
        ochre: {
          400: "#c08a2e",
          500: "#a8741f",
          600: "#8c5f19",
        },
        sage: {
          300: "#b7c4b2",
          400: "#8fa998",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-plex)", "sans-serif"],
      },
      keyframes: {
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.55" },
          "50%": { transform: "scale(1.08)", opacity: "0.9" },
        },
      },
      animation: {
        breathe: "breathe 6s ease-in-out infinite",
        "breathe-slow": "breathe 9s ease-in-out infinite",
        "breathe-slower": "breathe 12s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
