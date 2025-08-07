/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-blue': {
          50: '#cfe1ff',
          100: '#9fb4ff',
          200: '#a7b7d9',
          300: '#94a3b8',
          400: '#3b82f6',
          500: '#0c2a5e',
          600: '#081b3a',
          700: '#0b234a',
          800: '#1e3a8a',
          900: '#93c5fd',
        }
      },
      backgroundImage: {
        'radial-blue': 'radial-gradient(ellipse at center, #081b3a 0%, #0c2a5e 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.8s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}