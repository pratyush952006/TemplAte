/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#f2f7f2',
        card: '#0f172a',
        'card-border': '#1e293b',
        primary: {
          50: '#faf8f2',
          100: '#f2f7f2',
          200: '#e6dfbe',
          300: '#d6cca0',
          400: '#c8be88',
          500: '#c2b97f',
          600: '#a3985d',
          700: '#807647',
          800: '#605835',
          900: '#453f26'
        },
        olive: {
          50: '#faf8f2',
          100: '#f2f7f2',
          200: '#e6dfbe',
          300: '#d6cca0',
          400: '#c8be88',
          500: '#c2b97f',
          600: '#a3985d',
          700: '#807647',
          800: '#605835',
          900: '#453f26'
        },
        lilac: {
          100: '#f5eef5',
          300: '#dcbcdc',
          500: '#c8a2c8',
          700: '#996f99'
        },
        accent: {
          500: '#c2b97f',
          600: '#a3985d'
        }
      },
      fontFamily: {
        heading: ['"Agency FB"', 'Space Grotesk', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace']
      }
    },
  },
  plugins: [],
}
