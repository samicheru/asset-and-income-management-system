import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ledger: {
          bg: "#F6F7F5",
          panel: "#FFFFFF",
          line: "#DFE3DF",
          ink: "#14201C",
          muted: "#5B6B65",
        },
        forest: {
          50: "#EAF1EE",
          100: "#CFDFD8",
          300: "#6E9686",
          500: "#0B4A3D",
          600: "#093D33",
          700: "#072F27",
          900: "#04211B",
        },
        gold: {
          100: "#F3E6C4",
          300: "#DCB35F",
          500: "#C89B3C",
          600: "#A87F2C",
        },
        brick: {
          100: "#F3DEDB",
          500: "#B23A32",
          600: "#932E28",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        panel: "0 1px 2px rgba(20, 32, 28, 0.06)",
      },
    },
  },
  plugins: [],
};
export default config;
