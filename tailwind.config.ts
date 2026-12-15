import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.ts"],
  theme: { extend: {
    colors: { lav: { DEFAULT: "#EDE8FB", deep: "#D9D0F8" }, violet: { DEFAULT: "#8B7CF6", ink: "#5B49D6" }, ink: "#1A1625" },
    fontFamily: { sans: ["Poppins", "system-ui", "sans-serif"], script: ["Caveat", "cursive"] },
    boxShadow: { card: "0 8px 30px rgba(91,73,214,0.14)" },
  } },
  plugins: [],
};
export default config;
