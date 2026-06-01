/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#F8F7FF',
        primary: '#0D0D2B',
        'on-primary': '#ffffff',
        secondary: '#674bb5',
        'on-surface': '#191931',
        'on-surface-variant': '#47464d',
        'surface-container': '#efecff',
        surface: '#F8F7FF',
        coral: '#FF6B8A',
        peach: '#FFAB91',
        lavender: '#C4B5FD',
        'secondary-container': '#ab8ffe',
        'surface-container-high': '#e8e6ff',
      },
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '1rem',
        lg: '2rem',
        xl: '3rem',
        full: '9999px',
      },
      spacing: {
        'margin-mobile': '20px',
        'margin-desktop': '64px',
        gutter: '24px',
      },
      maxWidth: {
        'container-max': '1200px',
      },
    },
  },
  plugins: [],
}
