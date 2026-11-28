/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#F7F5F0',
        surface: '#EAE5DB',
        'surface-elevated': '#FFFFFF',
        forest: {
          DEFAULT: '#263A35',
          dark: '#1C2B27',
          light: '#354E48',
          subtle: '#3C5851',
        },
        sage: {
          DEFAULT: '#B7C4B4',
          light: '#D5DFD3',
          dark: '#93A490',
          subtle: '#EAF0E9',
        },
        clay: {
          DEFAULT: '#B77C68',
          light: '#CE9A89',
          dark: '#9C614E',
          subtle: '#F6EBE7',
        },
        charcoal: {
          DEFAULT: '#252923',
          muted: '#52594E',
          subtle: '#788174',
        },
        champagne: {
          DEFAULT: '#C9AD84',
          light: '#E6D7BD',
          dark: '#A6885C',
          subtle: '#F9F4EB',
        },
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        editorial: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'card': '18px',
        'btn': '11px',
        'input': '10px',
        'modal': '20px',
      },
      boxShadow: {
        'subtle': '0 2px 10px rgba(37, 41, 35, 0.04)',
        'elevated': '0 8px 30px rgba(37, 41, 35, 0.07)',
        'modal': '0 20px 60px rgba(37, 41, 35, 0.12)',
        'glow-champagne': '0 0 25px rgba(201, 173, 132, 0.25)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.4s ease-out forwards',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite linear',
      },
    },
  },
  plugins: [],
}
