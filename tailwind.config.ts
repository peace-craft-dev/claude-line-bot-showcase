import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#f7faf7",
          card: "#ffffff",
          chat: "#f7f6f1",
          accent: "#fef9e7",
        },
        border: {
          DEFAULT: "#e6efe7",
          strong: "#c9d9c9",
        },
        ink: {
          DEFAULT: "#1c2620",
          soft: "#5a685e",
          muted: "#8b988f",
        },
        line: {
          50: "#e6f9ee",
          100: "#c5f0d6",
          200: "#92e5b1",
          300: "#5dd58c",
          400: "#2cc46a",
          500: "#06c755",
          600: "#05a747",
          700: "#04893a",
          800: "#03682c",
          900: "#024b1f",
        },
        sun: {
          200: "#fef0a3",
          300: "#fde87a",
          400: "#fcde52",
          500: "#f5cb2c",
        },
        pop: {
          pink: "#ff7a9c",
          peach: "#ffb088",
          mint: "#7be3c8",
          sky: "#7dc8f5",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-rounded)",
          "var(--font-inter)",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "var(--font-rounded)",
          "system-ui",
          "sans-serif",
        ],
      },
      backgroundImage: {
        "line-gradient":
          "linear-gradient(135deg, #06c755 0%, #2cc46a 100%)",
        "sun-gradient":
          "linear-gradient(135deg, #fcde52 0%, #ff7a9c 100%)",
        "dots-pattern":
          "radial-gradient(rgba(6,199,85,0.10) 1.5px, transparent 1.5px)",
      },
      backgroundSize: {
        dots: "20px 20px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(6,82,42,0.04), 0 4px 16px rgba(6,82,42,0.06)",
        pop: "0 4px 0 rgba(4,137,58,0.20), 0 8px 24px rgba(6,199,85,0.16)",
        focus: "0 0 0 4px rgba(6,199,85,0.25)",
      },
      keyframes: {
        "pop-in": {
          "0%": { opacity: "0", transform: "scale(0.92) translateY(8px)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        "typing-bounce": {
          "0%, 80%, 100%": { transform: "scale(0.6)", opacity: "0.4" },
          "40%": { transform: "scale(1)", opacity: "1" },
        },
        wave: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(15deg)" },
          "75%": { transform: "rotate(-10deg)" },
        },
      },
      animation: {
        "pop-in": "pop-in 0.3s ease-out",
        "typing-bounce": "typing-bounce 1.2s ease-in-out infinite",
        wave: "wave 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
