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
        ink: {
          DEFAULT: "#08090a",
          900: "#0b0c0e",
          800: "#111316",
          700: "#171a1e",
          600: "#20242a",
        },
        ivory: {
          DEFAULT: "#f3eee4",
          muted: "#cfc7b8",
          faint: "#9b9488",
        },
        champagne: {
          DEFAULT: "#d8c19a",
          bright: "#e7d3b0",
          deep: "#b99b6b",
        },
        bronze: "#8a7150",
        line: "rgba(243,238,228,0.12)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        eyebrow: "0.22em",
      },
      fontSize: {
        display: ["clamp(2.9rem, 7.2vw, 7rem)", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
        "display-sm": ["clamp(2.2rem, 4.6vw, 4rem)", { lineHeight: "1.02", letterSpacing: "-0.015em" }],
        lede: ["clamp(1.15rem, 1.8vw, 1.5rem)", { lineHeight: "1.55" }],
      },
      maxWidth: {
        page: "88rem",
        prose: "42rem",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s cubic-bezier(0.22,1,0.36,1) both",
        shimmer: "shimmer 2.4s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
