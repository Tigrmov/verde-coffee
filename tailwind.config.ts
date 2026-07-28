import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        moss: { 950: "#101a14", 900: "#16241B", 800: "#24352A", 700: "#3D5A40", 600: "#58745B" },
        gold: "#C5A46D",
        cream: "#F7F7F5",
        muted: "#AEB7AF",
      },
      boxShadow: {
        premium: "0 24px 80px rgba(4, 10, 6, .32)",
        glow: "0 18px 60px rgba(197, 164, 109, .12)",
      },
      borderRadius: { "4xl": "2rem" },
    },
  },
  plugins: [],
};

export default config;
