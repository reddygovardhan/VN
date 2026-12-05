import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#122D51",
          secondary: "#2B939B",
          green: "#209A65",
          cyan: "#2B939B",
          purple: "#209A65",
          darkBg: "#0A0F1C",
          darkCard: "#111827",
          lightBg: "#F8FAFF"
        }
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "var(--font-inter)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"]
      },
      fontSize: {
        h1: ["56px", { lineHeight: "1.1", fontWeight: "700" }],
        h2: ["40px", { lineHeight: "1.15", fontWeight: "700" }],
        h3: ["28px", { lineHeight: "1.2", fontWeight: "600" }],
        body: ["16px", { lineHeight: "1.65", fontWeight: "400" }]
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        }
      },
      animation: {
        marquee: "marquee 22s linear infinite",
        float: "float 4s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
