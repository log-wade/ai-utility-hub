import type { Config } from "tailwindcss";

/** Base Tailwind config shared across apps. Extend in app-specific configs. */
const config: Omit<Config, "content"> = {
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#00C2FF",
          secondary: "#0066FF",
          accent: "#00E5A0",
        },
        background: {
          primary: "#06090F",
          elevated: "#0B1120",
          surface: "#111827",
          hover: "#1A2332",
        },
        foreground: {
          primary: "#F8FAFC",
          secondary: "rgba(248, 250, 252, 0.72)",
          muted: "rgba(248, 250, 252, 0.48)",
        },
        border: {
          DEFAULT: "rgba(255, 255, 255, 0.08)",
          hover: "rgba(0, 194, 255, 0.3)",
        },
        success: "#10B981",
        warning: "#F59E0B",
        error: "#EF4444",
      },
      fontFamily: {
        sans: ["Inter", "var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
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
