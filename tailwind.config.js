/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: 'rgb(var(--canvas-rgb) / <alpha-value>)',
          muted: 'rgb(var(--canvas-muted-rgb) / <alpha-value>)',
          elevated: 'rgb(var(--canvas-elevated-rgb) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgb(var(--ink-rgb) / <alpha-value>)',
          secondary: 'rgb(var(--ink-secondary-rgb) / <alpha-value>)',
          muted: 'rgb(var(--ink-muted-rgb) / <alpha-value>)',
        },
        forest: {
          50: '#EEF6F2',
          100: '#D6EBE2',
          200: '#AED6C6',
          500: '#1D7458',
          700: '#0F4C3A',
          800: '#0C3B2D',
          900: '#0A2C22',
          950: '#0D1915',
        },
        brass: {
          100: '#F6EBD4',
          300: '#E5CA8C',
          400: '#D9AE5F',
          500: '#C8963E',
          600: '#A67827',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'editorial': '0 1px 2px rgba(17, 24, 22, 0.04), 0 8px 24px -12px rgba(17, 24, 22, 0.08)',
        'editorial-lg': '0 4px 12px rgba(17, 24, 22, 0.04), 0 24px 48px -18px rgba(17, 24, 22, 0.14)',
        'pill': '0 8px 32px -8px rgba(17, 24, 22, 0.12), 0 1px 3px rgba(17, 24, 22, 0.06)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
