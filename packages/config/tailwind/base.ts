import type { Config } from "tailwindcss";

/** Base Tailwind config shared across apps. Extend in app-specific configs. */
const config: Omit<Config, "content"> = {
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#94A3B8", // Slate 400 — strategic accent, used sparingly
        },
        background: {
          primary: "#09090B", // Obsidian
          elevated: "#18181B", // Zinc 900
          surface: "#27272A", // Zinc 800
          hover: "#3F3F46", // Zinc 700
          light: "#FAFAFA", // Zinc 50 — future light mode
        },
        foreground: {
          primary: "#FAFAFA", // White
          secondary: "#D4D4D8", // Zinc 300
          muted: "#A1A1AA", // Zinc 400
          caption: "#71717A", // Zinc 500 — body copy, descriptions
        },
        border: {
          DEFAULT: "#3F3F46", // Zinc 700
          hover: "#94A3B8", // Slate 400
        },
        success: "#10B981",
        warning: "#F59E0B",
        error: "#EF4444",
      },
      fontFamily: {
        sans: ["Inter", "var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      fontSize: {
        display: ["3.5rem", { lineHeight: "1.1", fontWeight: "800" }],
        h1: ["2.25rem", { lineHeight: "1.2", fontWeight: "700" }],
        h2: ["1.5rem", { lineHeight: "1.3", fontWeight: "600" }],
        h3: ["1.125rem", { lineHeight: "1.4", fontWeight: "600" }],
        body: ["1rem", { lineHeight: "1.5", fontWeight: "400" }],
        caption: ["0.75rem", { lineHeight: "1.5", fontWeight: "400" }],
        overline: ["0.6875rem", { lineHeight: "1.5", fontWeight: "600", letterSpacing: "0.1em" }],
      },
      letterSpacing: {
        label: "0.1em",
        wide: "0.15em",
      },
      spacing: {
        "18": "4.5rem",
        "88": "22rem",
        "128": "32rem",
      },
    },
  },
};

export default config;
