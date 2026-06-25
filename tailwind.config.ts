import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Journey palette: warm tropical light -> cool Nordic light
        ink: {
          950: "#0a0d13",
          900: "#0d1119",
          800: "#141a25",
          700: "#1c2433",
        },
        paper: {
          50: "#faf8f4",
          100: "#f3efe7",
          200: "#e7e0d3",
        },
        amber: {
          // Sri Lankan golden hour
          DEFAULT: "#e09a3e",
          soft: "#f0c07a",
          deep: "#c47b2a",
        },
        steel: {
          // Finnish winter blue
          DEFAULT: "#5b8fb9",
          soft: "#8fb6d6",
          deep: "#3f6e96",
        },
        aurora: "#4fb7a5",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        journal: "0.22em",
      },
      maxWidth: {
        prose: "68ch",
      },
      backgroundImage: {
        "journey-gradient":
          "linear-gradient(100deg, #e09a3e 0%, #c47b2a 28%, #4fb7a5 60%, #5b8fb9 100%)",
        "journey-soft":
          "linear-gradient(100deg, rgba(224,154,62,0.16) 0%, rgba(79,183,165,0.14) 55%, rgba(91,143,185,0.16) 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
