import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      spacing: {
        // Page gutter. Past 1328px it grows, so content stops at that width.
        gutter: "max(clamp(18px, 4vw, 56px), (100vw - 1328px) / 2)",
      },
      colors: {
        ink: "#121314",
        soft: "#62666a",
        field: "#eef0f1",
        line: "#d9dcde",
      },
    },
  },
  plugins: [],
};
export default config;
