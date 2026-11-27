/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFCF7',
          100: '#FAF7F2', // Primary warm ivory background
          200: '#F4ECE1',
          300: '#E8DCB8',
          400: '#D5C4A1',
        },
        charcoal: {
          900: '#151311', // Deepest charcoal
          800: '#1F1C1A', // Main dark surface
          700: '#2C2825', // Borders and cards dark
          600: '#443E3B', // Muted body text
          500: '#69615C',
          400: '#948B85',
        },
        terracotta: {
          50: '#FBF3F0',
          100: '#F6E4DE',
          200: '#ECC4B7',
          300: '#DE9C87',
          400: '#D07054',
          500: '#C85A32', // Core terracotta accent
          600: '#B04B26',
          700: '#913B1B',
          800: '#753017',
          900: '#5F2714',
        },
        saffron: {
          50: '#FFF9EB',
          100: '#FEF1CE',
          200: '#FCE097',
          300: '#FAC85A',
          400: '#F6B028',
          500: '#E58E26', // Warm saffron highlight
          600: '#C86E14',
          700: '#9F4F10',
          800: '#7F3D12',
          900: '#673312',
        },
        gold: {
          500: '#D4AF37',
          600: '#B89628',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
      },
      boxShadow: {
        'soft-sm': '0 2px 8px -2px rgba(21, 19, 17, 0.05)',
        'soft-md': '0 6px 20px -4px rgba(21, 19, 17, 0.08)',
        'soft-lg': '0 12px 32px -6px rgba(21, 19, 17, 0.12)',
        'soft-xl': '0 20px 48px -8px rgba(21, 19, 17, 0.16)',
        'terracotta': '0 8px 24px -4px rgba(200, 90, 50, 0.25)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      },
      animation: {
        'float-slow': 'float 5s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
