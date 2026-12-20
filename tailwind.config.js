/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          300: "#93C5FD",
          400: "#60A5FA",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8",
          800: "#1E40AF",
          900: "#1E3A8A",
        },
        quest: {
          green: "#10B981",
          purple: "#8B5CF6",
          amber: "#F59E0B",
          coral: "#EF4444",
          cyan: "#06B6D4",
          pink: "#EC4899",
          dark: "#0F172A",
          card: "#FFFFFF",
          surface: "#F8FAFC",
        },
      },
      fontFamily: {
        sans: ["Quicksand", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        cartoon: "0 6px 0 0 rgba(0, 0, 0, 0.12)",
        "cartoon-sm": "0 3px 0 0 rgba(0, 0, 0, 0.12)",
        "cartoon-lg": "0 8px 0 0 rgba(0, 0, 0, 0.15)",
        "cartoon-active": "0 1px 0 0 rgba(0, 0, 0, 0.12)",
        block: "0 5px 0 0 rgba(0, 0, 0, 0.15)",
        "block-active": "0 1px 0 0 rgba(0, 0, 0, 0.15)",
      },
      animation: {
        float: "float 3s ease-in-out infinite",
        pulseFast: "pulse 1.2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        bounceSlow: "bounce 2s infinite",
        wiggle: "wiggle 0.5s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
      },
    },
  },
  plugins: [],
};
