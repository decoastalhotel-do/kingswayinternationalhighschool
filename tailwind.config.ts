import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#eef3fc",
          100: "#d9e4f7",
          200: "#b3c9ee",
          300: "#84a6e0",
          400: "#527fc9",
          500: "#2f5cab",
          600: "#1d448a",
          700: "#14336b",
          800: "#0e2652",
          900: "#0a1c3f",
          950: "#06122b",
        },
        gold: {
          50: "#fffaf0",
          100: "#fff0c7",
          200: "#ffe08a",
          300: "#ffcc4d",
          400: "#f7b500",
          500: "#e8a200",
          600: "#c77f00",
          700: "#9c5d02",
          800: "#7a4806",
          900: "#5f3807",
        },
        cream: "#fffbf2",
        ink: "#101828",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        premium: "0 24px 48px -16px rgba(10, 28, 63, 0.22)",
        card: "0 8px 24px -8px rgba(10, 28, 63, 0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
