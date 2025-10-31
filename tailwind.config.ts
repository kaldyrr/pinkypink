import type { Config } from 'tailwindcss'

export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
        xl: '3rem'
      }
    },
    extend: {
      colors: {
        gray: {
          50: '#f5f5f7',
          100: '#e8e8ea',
          200: '#d3d3d7',
          300: '#a9a9b2',
          400: '#808096',
          500: '#5b5b73',
          600: '#3b3b4d',
          700: '#272732',
          800: '#17171d',
          900: '#0f0f12'
        },
        pink: {
          50: '#ffe5f0',
          100: '#ffcfe3',
          200: '#ffb0d0',
          300: '#ff8cbb',
          400: '#ff6aa7',
          500: '#ff4fad',
          600: '#ff2d83',
          700: '#e32073',
          800: '#bf165d',
          900: '#990e49'
        },
        fuchsia: {
          500: '#ff4ff0'
        }
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '24px'
      },
      boxShadow: {
        glow: '0 10px 40px -10px rgba(255, 79, 173, 0.45)',
        soft: '0 8px 24px rgba(0,0,0,0.25)',
        glass: 'inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 24px rgba(0,0,0,0.35)'
      },
      backgroundImage: {
        'pink-fog': 'radial-gradient(80% 60% at 50% -10%, rgba(255,79,173,0.35) 0%, rgba(255,79,173,0.0) 60%), radial-gradient(40% 40% at 80% 0%, rgba(255,47,131,0.25) 0%, rgba(255,47,131,0.0) 60%)',
        'glass': 'linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.03))'
      },
      transitionDuration: {
        DEFAULT: '250ms'
      }
    }
  },
  plugins: [],
} satisfies Config

