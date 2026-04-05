/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF6B2B',
          50: '#FFF5F0',
          100: '#FFE8D9',
          200: '#FFD0B3',
          300: '#FFB38C',
          400: '#FF8F5C',
          500: '#FF6B2B',
          600: '#E85218',
          700: '#C43E0E',
          800: '#9A2E09',
          900: '#701F05',
        },
        accent: {
          DEFAULT: '#1B4332',
          50: '#E8F5EE',
          100: '#C5E8D5',
          200: '#8FD0B3',
          300: '#52AF83',
          400: '#2D7A57',
          500: '#1B4332',
          600: '#163826',
          700: '#112C1C',
          800: '#0C2013',
          900: '#07130A',
        },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'bounce-subtle': 'bounceSubtle 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
}
