/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class", 
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui"],
      },
      colors: {
        primary: {
          DEFAULT: "#1A2CBD", // Warna utama
          dark: "#263259",   // Warna gelap utama
        },
        secondary: {
          DEFAULT: "#000000", // Hitam
          dark: "#1976D2",   // Biru tua
        },
        tertiary: {
          DEFAULT: "#FFFFFF", // Putih
          dark: "#6A1B9A",   // Ungu tua
        },
        
      },
    },
  },
  plugins: [],
};