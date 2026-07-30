/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Design tokens — "Bishkek night lantern" palette:
        // deep indigo night sky, warm gold lanterns, teal + coral feedback.
        night: {
          DEFAULT: "#14123A",
          deep: "#0D0B26",
          light: "#241B54",
        },
        lantern: {
          gold: "#FDC55A",
          amber: "#F4A322",
        },
        verb: {
          violet: "#7C5CFF",
          violetDeep: "#5B3DE0",
        },
        correct: {
          DEFAULT: "#2FE6B8",
          dark: "#12B892",
        },
        wrong: {
          DEFAULT: "#FF6B7A",
          dark: "#E23F52",
        },
        mist: "#F5F3FF",
      },
      fontFamily: {
        display: ["'Baloo 2'", "system-ui", "sans-serif"],
        body: ["Nunito", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "night-gradient":
          "radial-gradient(circle at 50% 0%, #241B54 0%, #14123A 45%, #0D0B26 100%)",
        "card-gradient":
          "linear-gradient(160deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 100%)",
        "gold-gradient": "linear-gradient(135deg, #FDC55A 0%, #F4A322 100%)",
        "violet-gradient": "linear-gradient(135deg, #8F73FF 0%, #5B3DE0 100%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(124, 92, 255, 0.35)",
        goldGlow: "0 0 30px rgba(253, 197, 90, 0.45)",
        card: "0 20px 60px rgba(0,0,0,0.35)",
      },
      keyframes: {
        "pop-in": {
          "0%": { transform: "scale(0.9)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "correct-pulse": {
          "0%": { transform: "scale(1)" },
          "40%": { transform: "scale(1.05)", boxShadow: "0 0 0 8px rgba(47,230,184,0.25)" },
          "100%": { transform: "scale(1)" },
        },
        "wrong-shake": {
          "0%, 100%": { transform: "translateX(0)" },
          "20%": { transform: "translateX(-8px)" },
          "40%": { transform: "translateX(8px)" },
          "60%": { transform: "translateX(-6px)" },
          "80%": { transform: "translateX(6px)" },
        },
        "coin-float": {
          "0%": { transform: "translateY(0) scale(1)", opacity: "1" },
          "100%": { transform: "translateY(-40px) scale(1.3)", opacity: "0" },
        },
        "twinkle": {
          "0%, 100%": { opacity: "0.25" },
          "50%": { opacity: "0.9" },
        },
      },
      animation: {
        "pop-in": "pop-in 0.35s ease-out",
        "correct-pulse": "correct-pulse 0.5s ease-out",
        "wrong-shake": "wrong-shake 0.45s ease-in-out",
        "coin-float": "coin-float 0.7s ease-out forwards",
        "twinkle": "twinkle 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
