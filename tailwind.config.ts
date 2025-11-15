import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"]
      },
      colors: {
        earthen: {
          50: "#f9f4ef",
          100: "#f4e8db",
          200: "#e8d2b6",
          300: "#dbbb90",
          400: "#cfa46b",
          500: "#b67f41",
          600: "#945f27",
          700: "#70431d",
          800: "#4c2f14",
          900: "#2a190b"
        }
      }
    }
  },
  plugins: []
};

export default config;
