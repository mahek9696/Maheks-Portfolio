import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/pages/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}", "./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101316",
        muted: "#697078",
        line: "#dce2e5",
        paper: "#f5f7f6",
        acid: "#c8f169",
        teal: "#087f78",
      },
      fontFamily: {
        sans: ["var(--font-geist)", "Arial", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      boxShadow: {
        soft: "0 20px 70px rgba(16, 19, 22, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
