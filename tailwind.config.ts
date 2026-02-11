import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1e1e85",
          foreground: "#ffffff",
        },
        accent: {
          DEFAULT: "#c9aa5e",
          foreground: "#ffffff",
        },
        background: "#f7f4f0",
        foreground: "#434343",
      },
      fontFamily: {
        sans: ["var(--font-hanken)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
