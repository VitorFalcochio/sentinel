/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
    './src/app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#080B0D',
        surface: '#11161A',
        'surface-elevated': '#161C21',
        primary: '#00F073',
        'primary-light': '#33FF99',
        text: {
          primary: '#F8FAFC',
          secondary: '#94A3B8',
        },
        border: '#263139',
        critical: '#FF4D3D',
        high: '#F97316',
        warning: '#FACC15',
        info: '#3B82F6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
