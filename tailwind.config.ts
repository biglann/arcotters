import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep pine-dusk base rather than pure black — the riverside forest at night.
        ink: {
          DEFAULT: "#0F1613",
          800: "#141D18",
          700: "#1B2620",
          600: "#243228",
        },
        moss: {
          DEFAULT: "#6FA05C",
          light: "#8FBB7C",
          dark: "#42603A",
        },
        amber: {
          DEFAULT: "#E3A15B",
          light: "#F0C08A",
          dark: "#B87A3B",
        },
        sand: {
          DEFAULT: "#F1E9D8",
          dim: "#C9C0AC",
          muted: "#8F9488",
        },
        river: {
          DEFAULT: "#5C90A8",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        pixel: ["var(--font-pixel)", "monospace"],
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(circle at 50% 0%, rgba(111,160,92,0.16), transparent 60%)",
        "hero-fade":
          "linear-gradient(180deg, rgba(15,22,19,0.15) 0%, rgba(15,22,19,0.55) 55%, rgba(15,22,19,0.98) 100%)",
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(111,160,92,0.45)",
        "glow-amber": "0 0 40px -8px rgba(227,161,91,0.45)",
        panel: "0 8px 30px -12px rgba(0,0,0,0.5)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        float: "float 5s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2.4s ease-in-out infinite",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
