/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        card: "rgba(255,255,255,0.10)",
        primary: {
          DEFAULT: "#007AFF",
          dark: "#7C3AED",
        },
        success: "#22C55E",
        warning: "#F59E0B",
        protein: "#FF7A00",
        carbs: "#3B82F6",
        fat: "#A855F7",
        hydration: "#06B6D4",
        text: {
          primary: "#FFFFFF",
          secondary: "#A1A1AA",
        },
      },
      borderRadius: {
        DEFAULT: "24px",
        lg: "32px",
      },
      backdropBlur: {
        glass: "20px",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.3)",
        lg: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
      },
      fontFamily: {
        sans: ["Inter", "SF Pro Display", "system-ui", "sans-serif"],
      },
      animation: {
        fadeIn: "fadeIn 0.6s ease-in-out",
        slideUp: "slideUp 0.6s ease-out",
        slideInRight: "slideInRight 0.5s ease-out",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(30px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideInRight: {
          "0%": { transform: "translateX(30px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
}
