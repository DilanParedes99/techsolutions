/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      // Paleta clara y cálida: cercana para un dueño de negocio, no "de programador".
      colors: {
        bg: "#FFFAF3",
        surface: "#FFFFFF",
        "surface-alt": "#FFF1E3",
        border: "#EEDFCC",
        ink: "#1F1A17",
        muted: "#62574F",
        accent: {
          DEFAULT: "#C2410C",
          hover: "#A8380A",
          soft: "#FDE6D6",
        },
        teal: {
          DEFAULT: "#0F766E",
          soft: "#D7F0EC",
        },
        whatsapp: "#1F9D55",
        success: "#15803D",
        danger: "#B91C1C",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      maxWidth: {
        content: "1120px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(31,26,23,0.04), 0 8px 24px -12px rgba(31,26,23,0.12)",
        phone: "0 30px 60px -20px rgba(31,26,23,0.35)",
      },
    },
  },
  plugins: [],
};
