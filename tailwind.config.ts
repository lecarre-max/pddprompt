import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FFFDF7",
          100: "#FFF8E8",
          200: "#FDEFCF",
          300: "#F7E3B0",
          400: "#EFD18A",
        },
        ink: {
          900: "#241A1A",
          700: "#3A2B2B",
          500: "#5A4545",
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.08)",
      }
    },
  },
  plugins: [],
} satisfies Config;
