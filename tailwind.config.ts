import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#0a1f1a",
          deep: "#061410",
          mist: "#14332b",
          card: "#102820",
        },
        gold: {
          DEFAULT: "#d4af37",
          bright: "#f0d78c",
          dim: "#8c7330",
        },
        bone: "#f3efe4",
        moss: "#8ea394",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        gold: "0 0 0 1px rgba(212,175,55,0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
