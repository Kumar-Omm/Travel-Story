/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // important for React/Vite
  ],
  theme: {
    fontFamily: {
        display: ['Ovo', 'serif'],
        body: ['"Open Sans"', 'sans-serif'],
    },
    extend: {
      colors: {
        primary: '#1E40AF',
        secondary: '#F59E0B',
        accent: '#10B981',
        background: '#F3F4F6',
        text: '#111827',
      },
    },
  },
  plugins: [],
}
