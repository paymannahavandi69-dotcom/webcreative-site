import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#02040a",
          900: "#050816",
          800: "#0a1026",
          700: "#111a3a"
        },
        electric: "#38bdf8",
        neon: "#a855f7"
      },
      boxShadow: {
        glowCyan: "0 0 24px rgba(56, 189, 248, 0.35)",
        glowPurple: "0 0 26px rgba(168, 85, 247, 0.38)",
        glowGreen: "0 0 24px rgba(16, 185, 129, 0.32)"
      }
    }
  },
  plugins: []
};
export default config;
