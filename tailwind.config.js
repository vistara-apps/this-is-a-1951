/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(225 10% 98%)',
        'accent': 'hsl(160 60% 45%)',
        'primary': 'hsl(220 80% 50%)',
        'surface': 'hsl(0 0% 100%)',
        'text-primary': 'hsl(220 15% 20%)',
        'text-secondary': 'hsl(220 15% 40%)',
      },
      borderRadius: {
        'lg': '18px',
        'md': '12px',
        'sm': '6px',
      },
      boxShadow: {
        'card': '0 6px 18px hsla(220, 15%, 30%, 0.1)',
      },
      spacing: {
        'lg': '24px',
        'md': '16px',
        'sm': '8px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}