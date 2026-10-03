/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0B0D12",
        surface: "#12151C",
        "surface-hover": "#181C26",
        border: "#232833",
        ink: "#E8EAED",
        muted: "#8B93A1",
        accent: {
          DEFAULT: "#6C5CE7",
          hover: "#7F71EF",
          soft: "#6C5CE71A",
        },
        add: "#3FB950",
        remove: "#F85149",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      maxWidth: {
        content: "1120px",
      },
    },
  },
  plugins: [],
};
