import type { Config } from "tailwindcss";

// Tokens live as CSS variables in app/globals.css (light + dark).
// See docs/DESIGN.md for the system.
const token = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: token("paper"),
        card: token("card"),
        sunk: token("sunk"),
        ink: token("ink"),
        "ink-soft": token("ink-soft"),
        "ink-faint": token("ink-faint"),
        line: token("line"),
        accent: token("accent"),
        "accent-soft": token("accent-soft"),
        terminal: "#111111",
        "terminal-text": "#F4F4F4",
        "terminal-dim": "#9A9A9A",
      },
      fontFamily: {
        // Dealt pairing "familjen": Familjen Grotesk + IBM Plex Mono
        display: ["Familjen Grotesk", "system-ui", "sans-serif"],
        sans: ["Familjen Grotesk", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"],
      },
      fontSize: {
        display: ["clamp(2.75rem, 6vw, 4.5rem)", { lineHeight: "0.96", letterSpacing: "-0.04em" }],
        h1: ["clamp(2.25rem, 4.6vw, 3.5rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        h2: ["1.75rem", { lineHeight: "1.12", letterSpacing: "-0.02em" }],
        title: ["1.0625rem", { lineHeight: "1.35" }],
        body: ["1rem", { lineHeight: "1.6" }],
        small: ["0.875rem", { lineHeight: "1.5" }],
        micro: ["0.75rem", { lineHeight: "1.4" }],
      },
      borderRadius: {
        // "sharp" radius scale from the dealt system (developer tools)
        sm: "4px",
        md: "4px",
        lg: "8px",
      },
      maxWidth: {
        content: "1200px",
        prose: "56ch",
      },
      boxShadow: {
        lift: "0 12px 32px -16px rgb(var(--c-ink) / 0.28)",
        frame: "0 1px 0 rgb(var(--c-ink) / 0.04), 0 24px 48px -32px rgb(var(--c-ink) / 0.35)",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out": "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      transitionDuration: {
        press: "120ms",
        hover: "200ms",
        state: "220ms",
        reveal: "320ms",
      },
    },
  },
  plugins: [],
};

export default config;
