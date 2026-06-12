import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0b0e14", panel: "#11151c", border: "#1f2630",
        muted: "#7a8699", text: "#e6edf3",
        up: "#26a69a", down: "#ef5350", accent: "#3b82f6"
      }
    }
  },
  plugins: []
};
export default config;
