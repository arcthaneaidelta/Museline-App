/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        porcelain: '#F7F6F1',
        ivory: '#F0EFE8',
        forest: {
          DEFAULT: '#344D3B',
          hover: '#293D2F',
          dark: '#1F2E23',
          light: '#42624B'
        },
        sage: {
          DEFAULT: '#718574',
          light: '#E7EDE5',
          dark: '#586A5B'
        },
        sand: '#E9E2D5',
        clay: '#B77F67',
        stone: {
          light: '#E8E6DF',
          DEFAULT: '#D5D2C8',
          dark: '#8C8980'
        },
        charcoal: {
          DEFAULT: '#282B28',
          secondary: '#72766F',
          muted: '#969991'
        },
        status: {
          success: '#557A5D',
          warning: '#B58A50',
          error: '#B45F58',
          info: '#647A83'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
        sans: ['Manrope', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 2px 8px -2px rgba(40, 43, 40, 0.05), 0 1px 4px -1px rgba(40, 43, 40, 0.03)',
        'card': '0 4px 20px -4px rgba(40, 43, 40, 0.07)',
        'elevated': '0 12px 32px -8px rgba(40, 43, 40, 0.12)',
        'modal': '0 24px 48px -12px rgba(40, 43, 40, 0.2)'
      },
      borderRadius: {
        'brand': '10px',
        'brand-lg': '16px',
        'brand-xl': '24px',
      }
    },
  },
  plugins: [],
}
