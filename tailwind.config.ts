import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", ...fontFamily.sans]
      },
      colors: {
        primary: {
          50: "#f1f5ff",
          100: "#dce6ff",
          200: "#b8ccff",
          300: "#8ea8ff",
          400: "#6a86ff",
          500: "#4c64ff",
          600: "#384be6",
          700: "#2b3bb4",
          800: "#212c82",
          900: "#141c4f"
        }
      }
    }
  },
  plugins: [require("@tailwindcss/typography"), require("@tailwindcss/forms"), require("tailwindcss-animate")]
};

export default config;
