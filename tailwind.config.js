/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          950: "var(--color-bg-950)",
          900: "var(--color-bg-900)",
          800: "var(--color-bg-800)",
          700: "var(--color-bg-700)",
          600: "var(--color-bg-600)",
        },
        cyan: {
          400: "var(--color-accent-1)",
          500: "var(--color-accent-1-soft)",
        },
        violet: {
          400: "var(--color-accent-2)",
          500: "var(--color-accent-2-soft)",
        },
        emerald: {
          400: "var(--color-accent-3)",
          500: "var(--color-accent-3)",
        },
        zinc: {
          100: "var(--color-text-primary)",
          300: "var(--color-text-secondary)",
          400: "var(--color-text-secondary)",
          500: "var(--color-text-muted)",
          600: "var(--color-text-muted)",
        },
      },
      fontFamily: {
        display: "var(--font-display)",
        body: "var(--font-body)",
        mono: "var(--font-mono)",
      },
      borderRadius: {
        card: "var(--radius-card)",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, var(--grid-line-color) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line-color) 1px, transparent 1px)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
