import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#EAF4FB",
          100: "#D3E8F6",
          200: "#A8D1ED",
          300: "#74B4E0",
          400: "#3D93D1",
          500: "#1673B9",
          600: "#105E9A",
          700: "#0D4A79",
          800: "#0B3B61",
          900: "#0A304F",
        },
        sun: {
          50: "#FEF7E8",
          100: "#FDEBC5",
          200: "#FBD98D",
          300: "#F8C65A",
          400: "#F6B943",
          500: "#E9A62B",
          600: "#C98518",
        },
        ink: {
          DEFAULT: "#263648",
          soft: "#4A5B6E",
          muted: "#5C6C7E",
        },
        cloud: "#F1F7FC",
        mist: "#F5F6F8",
        line: "#E3EBF2",
        clay: "#E2725B",
        sage: "#7FA98E",
        plum: "#7B4E8C",
        teal: "#2E8B8B",
        coral: "#F08A5D",
        cream: "#F7F2E8",
        paper: "#FCF9F3",
        navy: "#0B2A45",
        cobalt: "#0E5A96",
        ocean: "#1673B9",
        terracotta: "#E2725B",
        lagoon: "#2E8B8B",
        orchid: "#7B4E8C",
        sageleaf: "#7FA98E",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Segoe UI", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "Segoe UI", "system-ui", "sans-serif"],
      },
      opacity: {
        8: "0.08",
        12: "0.12",
        14: "0.14",
        72: "0.72",
        78: "0.78",
        82: "0.82",
        92: "0.92",
      },
      boxShadow: {
        soft: "0 2px 8px -2px rgba(38, 54, 72, 0.08), 0 10px 30px -12px rgba(38, 54, 72, 0.12)",
        card: "0 1px 2px rgba(38, 54, 72, 0.04), 0 18px 40px -22px rgba(38, 54, 72, 0.22)",
        lift: "0 24px 55px -24px rgba(22, 115, 185, 0.32)",
        editorial: "0 30px 70px -38px rgba(11, 42, 69, 0.45)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0) rotate(-2deg)" },
          "50%": { transform: "translateY(-12px) rotate(1deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.6s ease both",
        float: "float 7s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(60% 70% at 75% 20%, rgba(246, 185, 67, 0.20) 0%, rgba(246, 185, 67, 0) 60%), radial-gradient(55% 65% at 90% 80%, rgba(22, 115, 185, 0.18) 0%, rgba(22, 115, 185, 0) 65%)",
      },
    },
  },
  plugins: [],
};

export default config;
