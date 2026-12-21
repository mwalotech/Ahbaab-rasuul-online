import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./contexts/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Surfaces: near-black with a green undertone (from the mosque photo)
        obsidian: { 950: "#030805", 900: "#06120a", 800: "#0a1d10", 700: "#112a19" },
        // Brand green: taken from the logo
        emerald: { glow: "#4ff06e", DEFAULT: "#22c14b", deep: "#0b5d1f" },
        // Accent gold: taken from the reference design
        gold: { DEFAULT: "#e5a823", light: "#f3c65a", deep: "#b98313" },
        paper: { DEFAULT: "#f7f4ec", card: "#ffffff" },
        ink: { DEFAULT: "#eef5ef", dim: "#a7b8ac", faint: "#667a6c" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        arabic: ["var(--font-arabic)", "Noto Naskh Arabic", "serif"],
      },
      boxShadow: { glow: "0 0 40px -10px rgba(34,193,75,.45)", gold: "0 8px 30px -10px rgba(229,168,35,.55)" },
    },
  },
  plugins: [],
};
export default config;
