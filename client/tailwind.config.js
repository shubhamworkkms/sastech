/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          cyan: '#08A9D5',
          cyanDark: '#068CB2',
          navy: '#203B60',
          navyDark: '#162A45',
          lightBlue: '#EAF4FC',
          softGrey: '#F5F8FC',
          yellow: '#FFB800',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 10px 35px -8px rgba(32, 59, 96, 0.12)',
        card: '0 8px 28px -6px rgba(32, 59, 96, 0.08)',
        cyanGlow: '0 10px 25px -5px rgba(8, 169, 213, 0.35)',
      },
    },
  },
  plugins: [],
};

