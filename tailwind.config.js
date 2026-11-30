/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#131313',
        surface: '#1F1F1F',
        deep: '#070707',
        primary: '#C9F31D',
        secondary: '#1F1F1F',
        accent: '#C9F31D',
        muted: 'rgba(255, 255, 255, 0.65)',
        border: 'rgba(255, 255, 255, 0.1)',
      },
      fontFamily: {
        heading: ['DM Sans', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
