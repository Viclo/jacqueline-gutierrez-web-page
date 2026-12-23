import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        rosa: "#F1D5DC",
        arena: "#EBD9CC",
        nude: "#D9BBA9",
        crema: "#F7F0E7",
        dorado: "#C5A36B",
        borgona: "#812D50",
        vino: "#5E1E39",
        cafe: "#382C2D",
      },
      fontFamily: {
        sans: ["var(--font-figtree)", "Helvetica Neue", "Arial", "sans-serif"],
        titulo: ["var(--font-gilda)", "Georgia", "serif"],
      },
      borderRadius: { DEFAULT: "6px", lg: "8px" },
      boxShadow: {
        barra: "0 -6px 20px rgb(56 44 45 / 0.1)",
        menu: "0 24px 40px rgb(56 44 45 / 0.1)",
      },
    },
  },
  plugins: [],
};

export default config;
