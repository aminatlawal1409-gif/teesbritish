/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "2.5rem",
        "2xl": "3rem",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1440px",
      },
    },
    extend: {
      colors: {
        // Brand palette
        navy: {
          DEFAULT: "#071B55",
          50: "#EAEFF8",
          100: "#CFD9EE",
          200: "#9DB1DB",
          300: "#6C89C8",
          400: "#3B62B5",
          500: "#1646A0",
          600: "#102B72",
          700: "#0B2160",
          800: "#071B55",
          900: "#04113B",
        },
        royal: {
          DEFAULT: "#1646A0",
          light: "#2E63C0",
          dark: "#0E3380",
        },
        gold: {
          DEFAULT: "#F5B82E",
          light: "#FBD66B",
          dark: "#D89A12",
        },
        ink: {
          DEFAULT: "#101A38",
          light: "#2A3556",
          soft: "#5B6480",
        },
        cloud: "#F5F7FC",
        crimson: "#C92535",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        display: ['"Playfair Display"', "Georgia", "serif"],
        body: ['"Inter"', "system-ui", "sans-serif"],
      },
      fontSize: {
        "hero": ["clamp(2.5rem, 6vw, 5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em", fontWeight: "800" }],
        "display": ["clamp(2rem, 4.5vw, 3.75rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        "soft": "0 4px 20px -2px rgba(7, 27, 85, 0.08)",
        "soft-lg": "0 12px 40px -8px rgba(7, 27, 85, 0.12)",
        "glow-gold": "0 0 40px -8px rgba(245, 184, 46, 0.45)",
        "glow-navy": "0 0 50px -10px rgba(22, 70, 160, 0.45)",
        "card": "0 10px 30px -12px rgba(16, 26, 56, 0.18)",
        "card-hover": "0 24px 50px -16px rgba(16, 26, 56, 0.28)",
      },
      backgroundImage: {
        "navy-gradient": "linear-gradient(135deg, #071B55 0%, #102B72 45%, #1646A0 100%)",
        "navy-radial": "radial-gradient(1200px 600px at 20% 0%, rgba(22,70,160,0.55), transparent 60%), radial-gradient(900px 500px at 90% 100%, rgba(245,184,46,0.12), transparent 55%), linear-gradient(160deg, #04113B 0%, #071B55 50%, #102B72 100%)",
        "gold-gradient": "linear-gradient(135deg, #F5B82E 0%, #FBD66B 50%, #D89A12 100%)",
        "gold-navy-gradient": "linear-gradient(135deg, #1646A0 0%, #071B55 50%, #0B2160 100%)",
        "mesh-light": "radial-gradient(800px 400px at 80% -10%, rgba(22,70,160,0.08), transparent 60%), radial-gradient(600px 300px at 10% 110%, rgba(245,184,46,0.10), transparent 60%)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "marquee": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.6s ease-out both",
        "float-slow": "float-slow 6s ease-in-out infinite",
        "shimmer": "shimmer 2.5s linear infinite",
        "marquee": "marquee 28s linear infinite",
      },
      transitionTimingFunction: {
        "smooth": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
