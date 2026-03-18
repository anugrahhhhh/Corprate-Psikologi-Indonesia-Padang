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
          'blue': '#1E40AF',
          'soft-blue': '#DBEAFE',
          'cream': '#FDF8F1',
          'soft-cream': '#FEF9C3',
          'green': '#059669',
          'soft-green': '#D1FAE5',
          'red': '#DC2626',
          'soft-red': '#FEE2E2',
          'pure-white': '#FFFFFF',
          'off-white': '#F8FAFC',
        },
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
      }
    },
  },
  plugins: [],
}
