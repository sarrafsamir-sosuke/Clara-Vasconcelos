import type { Config } from "tailwindcss"
import tailwindcssAnimate from "tailwindcss-animate"

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "rose-bg":      "#FAF5F5",
        "rose-text":    "#1A1414",
        "rose-primary": "#825E5E",
        "rose-light":   "#C4A5A5",
        "rose-pale":    "#EDD9D9",
        "rose-dark":    "#4A3C3C",
        "rose-muted":   "#6B6B6B",
      },
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "Georgia", "serif"],
        inter:     ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [tailwindcssAnimate],
}

export default config
