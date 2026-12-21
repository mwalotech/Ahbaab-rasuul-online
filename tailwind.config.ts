import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./contexts/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Surfaces: near-black with a green undertone (from the mosque photo)
        obsidian: { 950: "#031503", 900: "#06120a", 800: "#0a1d10", 700: "#112a19" },
        // Brand green: taken from the logo
        emerald: { glow: "#31f531", DEFAULT: "#02b905", deep: "#086007" },
        // Accent gold: taken from the reference design
        gold: { DEFAULT: "#02b905", light: "#31f531", deep: "#086007" },
        paper: { DEFAULT: "#f7f4ec", card: "#ffffff" },
        ink: { DEFAULT: "#eef5ef", dim: "#a7b8ac", faint: "#667a6c" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        arabic: ["var(--font-arabic)", "Noto Naskh Arabic", "serif"],
      },
      boxShadow: { glow: "0 0 40px -10px rgba(2,185,5,.6)", gold: "0 8px 30px -10px rgba(2,185,5,.55)" },
    },
  },
  plugins: [],
};
export default config;
