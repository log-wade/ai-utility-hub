import type { Config } from "tailwindcss";
import baseTheme from "@nextgen/config/tailwind/base";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    ...baseTheme.theme,
  },
  plugins: [],
};

export default config;
