/** @type {import('tailwindcss').Config} */

const colors = require("tailwindcss/colors");
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    fontFamily: {
      General: ["General Sans", "sans-serif"],
    },
    colors: {
      ...colors,
      transparent: "transparent",
      Mblack: "#171717",
      Mpurple: "#6A5BC1",
      MsoftPurple: "#6b5cc11f",
      Mgray: "#525252",
      Mbg: "#F8F8F8",
    },
    extend: {},
  },
  plugins: [],
};
