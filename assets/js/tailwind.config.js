tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#30e87a",
        "background-light": "#f6f8f7",
        "background-dark": "#112117",
        "surface-dark": "#1a2c23",
        "surface-light": "#ffffff",
      },
      fontFamily: {
        display: ["Spline Sans", "sans-serif"],
        body: ["Noto Sans", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "1rem",
        lg: "2rem",
        xl: "3rem",
        full: "9999px",
      },
    },
  },
};
