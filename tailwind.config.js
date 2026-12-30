/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: {
          50: '#fcf8f8',
          100: '#f8e8e8',
          200: '#f0d0d3',
          300: '#e5acb1',
          400: '#d68089',
          500: '#c55a67',
          600: '#b13d4d',
          700: '#92303e',
          800: '#7f1d1d', // Primary burgundy color
          900: '#641e1e',
          950: '#470c0c',
        },
        amber: {
          500: '#f59e0b',
          600: '#d97706', // Secondary amber color
        },
        sage: {
          400: '#a3e635',
          500: '#84cc16', // Accent sage color
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      screens: {
        'xs': '475px',
      },
      spacing: {
        'safe-bottom': 'env(safe-area-inset-bottom)',
        'safe-top': 'env(safe-area-inset-top)',
      },
    },
  },
  plugins: [],
};