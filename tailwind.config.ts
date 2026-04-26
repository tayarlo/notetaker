import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: "#2383E2",
        "accent-hover": "#1E6FC6",
        "ink-primary": "#191919",
        "ink-secondary": "#6B6B6B",
        "ink-tertiary": "#9B9B9B",
        border: "#E8E8E8",
        canvas: "#FFFFFF",
        surface: "#F7F6F3",
        "hover-surface": "#EFEFED",
        danger: "#EB5757",
        "code-bg": "#F7F6F3",
        selection: "rgba(35, 131, 226, 0.15)",
        "shadow-card": "#0000000A",
        "shadow-pop": "#00000026",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        lg: "8px",
        md: "6px",
        sm: "4px",
      },
      spacing: {
        "2xl": "32px",
        "3xl": "48px",
        lg: "16px",
        md: "12px",
        sm: "8px",
        xl: "24px",
        xs: "4px",
      },
      transitionDuration: {
        DEFAULT: "150ms",
        fast: "100ms",
        slow: "200ms",
      },
      boxShadow: {
        card: "0 1px 3px #0000000A",
        pop: "0 8px 24px #00000026",
      },
      letterSpacing: {
        tighter: "-0.02em",
        tight: "-0.01em",
        wider: "0.02em",
        widest: "0.08em",
      },
      fontSize: {
        h1: ["36px", { lineHeight: "1.2", fontWeight: "600" }],
        h2: ["24px", { lineHeight: "1.3", fontWeight: "600" }],
        h3: ["20px", { lineHeight: "1.3", fontWeight: "600" }],
        body: ["16px", { lineHeight: "1.6" }],
        small: ["14px", { lineHeight: "1.5" }],
        tiny: ["12px", { lineHeight: "1.4" }],
      },
    },
  },
  plugins: [],
};
export default config;