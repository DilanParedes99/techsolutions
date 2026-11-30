/** @type {import('tailwindcss').Config} */
// Los colores salen de variables CSS (src/app/globals.css, bloque "Paletas"),
// así se puede cambiar la paleta completa sin tocar componentes.
// Roles 60-30-10:
//   60 %  bg / surface / ink       el fondo general y su texto
//   30 %  dark / on-dark           hero, banda oscura, paquete destacado y pie
//   10 %  accent / on-accent       botón principal y detalles
const v = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

module.exports = {
  content: ["./src/app/**/*.{js,jsx}", "./src/components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: v("bg"),
        surface: v("surface"),
        line: v("line"),
        ink: v("ink"),
        muted: v("muted"),
        dark: v("dark"),
        "inv-muted": v("on-dark-muted"),
        glow: v("glow"),
        "on-accent": v("on-accent"),
        accent: {
          DEFAULT: v("accent"),
          hover: v("accent-hover"),
          deep: v("accent-text"),
          soft: v("accent-soft"),
        },
        danger: "#B3261E",
        success: "#1E7A46",
      },
      fontFamily: {
        sans: ["var(--font-geist)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        wrap: "1280px",
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "20px",
      },
      letterSpacing: {
        display: "-0.035em",
        "display-xl": "-0.045em",
      },
    },
  },
  plugins: [],
};
