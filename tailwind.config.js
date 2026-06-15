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
        ivory: {
          light: '#FAF9F6',   // Softest warm white
          DEFAULT: '#F5F2EB', // Ivory white base
          dark: '#EAE5D9',    // Slightly darker warm white for depth
        },
        gold: {
          light: '#F3E5C8',   // Super light gold accent
          DEFAULT: '#C5A880', // Classic muted gold
          dark: '#9A7B56',    // Deep luxury gold
          accent: '#D4AF37',  // Metallic gold highlight
        },
        luxury: {
          charcoal: '#1E1B18', // Elegant warm charcoal
          slate: '#2B2724',    // Dark card background
          accent: '#D4AF37',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Montserrat"', 'sans-serif'],
      },
      animation: {
        'fade-in-slow': 'fadeIn 1.5s ease-out forwards',
        'fade-in-up-slow': 'fadeInUp 1.5s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
