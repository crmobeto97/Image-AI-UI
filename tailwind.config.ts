import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Tokens sampled from the Figma "Be-to-system" exports (docs/design).
      colors: {
        brand: "#003F72",
        ink: "#151619",
        slate: "#4A4E5C",
        canvas: "#F0F0F0",
        surface: "#F4F4F4",
        line: "#9D9EA0",
        muted: "#494949",
        thumb: "#D1D5DB",
        selected: "#4D607C",
        track: "#D9D9D9",
        danger: "#B3261E",
        disabled: "#BFBFBF",
      },
      fontFamily: {
        sans: ["var(--font-montserrat)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        progress: "linear-gradient(90deg, #6B63A3 0%, #3E3585 50%, #14096E 100%)",
      },
      boxShadow: {
        pill: "0 4px 12px rgba(0, 0, 0, 0.08)",
        modal: "0 8px 32px rgba(0, 0, 0, 0.18)",
      },
    },
  },
  plugins: [],
} satisfies Config;
