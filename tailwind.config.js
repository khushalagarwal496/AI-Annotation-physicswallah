/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#5A4BDA',
          purpleHover: '#4838C7',
          yellow: '#FBDE47',
          teal: '#024148',
          bg: '#F8F9FA',
          lavender: '#F3F1FF',
          textPrimary: '#1B2124',
          textSecondary: '#5A626A',
          border: '#E4E7EC',
        }
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'pw': '14px',
        'pw-lg': '16px',
        'pw-sm': '12px',
      },
      boxShadow: {
        'soft-purple': '0 8px 30px -4px rgba(90, 75, 218, 0.12), 0 4px 12px -2px rgba(90, 75, 218, 0.08)',
        'purple-glow': '0 0 25px rgba(90, 75, 218, 0.25)',
        'card': '0 2px 10px rgba(0, 0, 0, 0.04)',
      }
    },
  },
  plugins: [],
}
