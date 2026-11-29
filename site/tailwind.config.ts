import type { Config } from "tailwindcss";

// Colours are CSS variables (see app/globals.css) so light and dark themes
// share the same class names.
const token = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: token("paper"),
        card: token("card"),
        ink: token("ink"),
        "ink-soft": token("ink-soft"),
        line: token("line"),
        signal: token("signal"),
        "signal-ink": token("signal-ink"),
        "signal-tint": token("signal-tint"),
        amber: token("amber"),
        "amber-tint": token("amber-tint"),
        terminal: "#181A15",
        "terminal-text": "#EEF0E8",
        "terminal-dim": "#8C8F80",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "1180px",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.35s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
